import { execute, owner } from './db.js';
import { S } from './schemaMap.js';
import { HttpError } from '../utils/errors.js';

const cols = new Map(); // entity -> Map(COLUMN_NAME -> DATA_TYPE)
const ENTITIES = ['collision', 'vehicle', 'casualty', 'audit'];

export async function loadMeta() {
  cols.clear();
  for (const e of ENTITIES) {
    const r = await execute(
      `SELECT column_name, data_type FROM all_tab_columns
       WHERE owner = :o AND table_name = :t ORDER BY column_id`,
      { o: owner(), t: S[e].table });
    cols.set(e, new Map(r.rows.map((x) => [x.COLUMN_NAME, x.DATA_TYPE])));
  }
}
export const tableExists = (e) => (cols.get(e)?.size ?? 0) > 0;
export const has = (e, c) => !!c && !!cols.get(e)?.has(c);
export const isNumeric = (e, c) => ['NUMBER', 'FLOAT', 'BINARY_DOUBLE'].includes(cols.get(e)?.get(c));
export const columnsOf = (e) => [...(cols.get(e)?.keys() || [])];
export const tbl = (e) => `${owner()}.${S[e].table}`; // identifiers come from config only, never from users

// Return the configured column or fail with a clear message (instead of inventing one).
export function need(e, key) {
  const c = S[e][key];
  if (!has(e, c)) {
    throw new HttpError(501, `Column ${c} not found in ${S[e].table}. Update src/config/schemaMap.js to match your schema.`);
  }
  return c;
}

export function warnings() {
  const w = [];
  for (const e of ['collision', 'vehicle', 'casualty']) {
    if (!tableExists(e)) { w.push(`Table ${S[e].table} not found`); continue; }
    for (const k of ['pk', 'fk', 'year', 'severity', 'type', 'age']) {
      if (S[e][k] && !has(e, S[e][k])) w.push(`${S[e].table}.${S[e][k]} (${k}) not found`);
    }
  }
  if (!tableExists('audit')) w.push(`${S.audit.table} not found (Phase VI audit page disabled)`);
  return w;
}
