import { execute } from '../config/db.js';
import { S } from '../config/schemaMap.js';
import { columnsOf, tableExists, tbl } from '../config/meta.js';
import { HttpError } from '../utils/errors.js';
import { pageParams, normalise } from './sql.js';

function pick(envName, candidates, cols) {
  const forced = process.env[envName]?.toUpperCase();
  if (forced) return cols.includes(forced) ? forced : null;
  return candidates.find((c) => cols.includes(c)) || null;
}

export async function listAudit(query) {
  if (!tableExists('audit')) {
    return { available: false, message: `${S.audit.table} was not found. Phase VI is not implemented in this database yet.` };
  }
  const q = normalise(query); const cols = columnsOf('audit');
  const status = pick('AUDIT_STATUS_COLUMN', S.audit.statusCandidates, cols);
  const date = pick('AUDIT_DATE_COLUMN', S.audit.dateCandidates, cols);
  const { page, pageSize } = pageParams(q);
  const where = []; const binds = {};
  if (q.result) {
    const r = String(q.result).toUpperCase();
    if (!['ALLOWED', 'DENIED'].includes(r)) throw new HttpError(400, 'result must be ALLOWED or DENIED');
    if (!status) throw new HttpError(501, 'No status column detected in AUDIT_LOG (set AUDIT_STATUS_COLUMN)');
    where.push(`UPPER(${status}) = :res`); binds.res = r;
  }
  const w = where.length ? 'WHERE ' + where.join(' AND ') : '';
  const t = tbl('audit');
  const sumSql = status
    ? `SELECT COUNT(*) AS TOTAL, NVL(SUM(CASE WHEN UPPER(${status}) = 'DENIED' THEN 1 ELSE 0 END),0) AS DENIED,
              NVL(SUM(CASE WHEN UPPER(${status}) = 'ALLOWED' THEN 1 ELSE 0 END),0) AS ALLOWED FROM ${t}`
    : `SELECT COUNT(*) AS TOTAL FROM ${t}`;
  const [s, c, r] = await Promise.all([
    execute(sumSql),
    execute(`SELECT COUNT(*) AS TOTAL FROM ${t} ${w}`, binds),
    execute(`SELECT * FROM ${t} ${w} ORDER BY ${date ? date + ' DESC NULLS LAST,' : ''} ROWID DESC
             OFFSET :off ROWS FETCH NEXT :lim ROWS ONLY`, { ...binds, off: (page - 1) * pageSize, lim: pageSize }),
  ]);
  const total = c.rows[0].TOTAL;
  return { available: true, summary: s.rows[0], data: r.rows, detected: { status, date },
    pagination: { page, pageSize, total, totalPages: Math.ceil(total / pageSize) } };
}
