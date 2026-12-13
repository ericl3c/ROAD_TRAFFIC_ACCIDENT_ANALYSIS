import 'dotenv/config';
import oracledb from 'oracledb';

oracledb.outFormat = oracledb.OUT_FORMAT_OBJECT;
let pool;

export function owner() {
  const o = (process.env.ORACLE_SCHEMA || process.env.ORACLE_USER || '').toUpperCase();
  if (!/^[A-Z][A-Z0-9_$#]*$/.test(o)) throw new Error('Invalid ORACLE_SCHEMA / ORACLE_USER in .env');
  return o;
}

export async function initPool() {
  const { ORACLE_USER, ORACLE_PASSWORD, ORACLE_HOST, ORACLE_PORT, ORACLE_SERVICE } = process.env;
  if (!ORACLE_USER || !ORACLE_PASSWORD) throw new Error('ORACLE_USER / ORACLE_PASSWORD missing in .env');
  pool = await oracledb.createPool({
    user: ORACLE_USER,
    password: ORACLE_PASSWORD,
    connectString: `${ORACLE_HOST || 'localhost'}:${ORACLE_PORT || 1522}/${ORACLE_SERVICE}`,
    poolMin: 1, poolMax: 5, poolTimeout: 60,
  });
}

// Always releases the connection, even when the query fails.
export async function withConnection(fn) {
  const conn = await pool.getConnection();
  try { return await fn(conn); } finally { await conn.close(); }
}
export const execute = (sql, binds = {}, options = {}) =>
  withConnection((c) => c.execute(sql, binds, options));

export async function closePool() { if (pool) await pool.close(5); }
export { oracledb };
