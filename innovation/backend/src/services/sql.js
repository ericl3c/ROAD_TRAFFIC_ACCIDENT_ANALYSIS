import { S } from '../config/schemaMap.js';
import { execute } from '../config/db.js';
import { has, isNumeric, need, tbl } from '../config/meta.js';
import { HttpError } from '../utils/errors.js';

// lower-case the query keys and map friendly names (year, severity) to real columns
export function normalise(q = {}) {
  const o = {};
  for (const [k, v] of Object.entries(q)) o[k.toLowerCase()] = Array.isArray(v) ? v[0] : v;
  if (o.year !== undefined) o[S.collision.year.toLowerCase()] ??= o.year;
  if (o.severity !== undefined) o[S.collision.severity.toLowerCase()] ??= o.severity;
  return o;
}

// Whitelisted columns only; values always travel as bind variables.
export function buildFilters(entity, q, alias = '') {
  const where = []; const binds = {}; let i = 0;
  for (const c of S[entity].filterable) {
    if (!has(entity, c)) continue;
    const v = q[c.toLowerCase()];
    if (v === undefined || v === '') continue;
    const b = `f${i++}`;
    if (isNumeric(entity, c)) {
      if (Number.isNaN(Number(v))) throw new HttpError(400, `Invalid value for ${c}: a number is required`);
      binds[b] = Number(v);
    } else binds[b] = String(v).slice(0, 100);
    where.push(`${alias ? alias + '.' : ''}${c} = :${b}`);
  }
  return { where, binds };
}

export function pageParams(q) {
  const page = q.page === undefined ? 1 : Number(q.page);
  const pageSize = q.pagesize === undefined ? 20 : Number(q.pagesize);
  if (!Number.isInteger(page) || page < 1) throw new HttpError(400, 'page must be a positive integer');
  if (!Number.isInteger(pageSize) || pageSize < 1 || pageSize > 100) throw new HttpError(400, 'pageSize must be 1-100');
  return { page, pageSize };
}
export const whereSql = (w) => (w.length ? 'WHERE ' + w.join(' AND ') : '');

export async function listEntity(entity, query) {
  const q = normalise(query);
  const key = need(entity, entity === 'collision' ? 'pk' : 'fk');
  const { where, binds } = buildFilters(entity, q);
  if (q.collision_index) {
    if (!/^[\w-]{1,40}$/.test(q.collision_index)) throw new HttpError(400, 'Invalid collision_index');
    where.push(`${key} = :ci`); binds.ci = q.collision_index;
  }
  if (q.q) { where.push(`UPPER(TO_CHAR(${key})) LIKE :search`); binds.search = `%${String(q.q).toUpperCase().slice(0, 60)}%`; }
  const { page, pageSize } = pageParams(q);
  const t = tbl(entity); const w = whereSql(where);
  const [c, r] = await Promise.all([
    execute(`SELECT COUNT(*) AS TOTAL FROM ${t} ${w}`, binds),
    execute(`SELECT * FROM ${t} ${w} ORDER BY ${key}, ROWID OFFSET :off ROWS FETCH NEXT :lim ROWS ONLY`,
      { ...binds, off: (page - 1) * pageSize, lim: pageSize }),
  ]);
  const total = c.rows[0].TOTAL;
  return { data: r.rows, pagination: { page, pageSize, total, totalPages: Math.ceil(total / pageSize) }, meta: { keyColumn: key } };
}
