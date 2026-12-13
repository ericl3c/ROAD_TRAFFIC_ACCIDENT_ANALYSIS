import { execute, withConnection, oracledb, owner } from '../config/db.js';
import { HttpError } from '../utils/errors.js';

const norm = (n) => String(n).toLowerCase().replace(/^p_/, '');
const NUM = ['NUMBER', 'FLOAT', 'BINARY_INTEGER', 'PLS_INTEGER', 'INTEGER'];
const DATE = ['DATE', 'TIMESTAMP'];

// Read the REAL signature from the Oracle data dictionary (no guessed parameters).
export async function signature(proc) {
  const r = await execute(
    `SELECT argument_name, in_out, data_type, defaulted FROM all_arguments
     WHERE owner = :o AND object_name = :p AND package_name IS NULL
       AND data_level = 0 AND argument_name IS NOT NULL ORDER BY position`, { o: owner(), p: proc });
  if (!r.rows.length) throw new HttpError(404, `Procedure ${proc} not found or has no parameters`);
  return r.rows.map((a) => ({
    name: a.ARGUMENT_NAME, key: norm(a.ARGUMENT_NAME), inOut: a.IN_OUT, dataType: a.DATA_TYPE,
    required: a.DEFAULTED !== 'Y',
  }));
}

function convert(arg, v) {
  if (NUM.includes(arg.dataType)) {
    const n = Number(v);
    if (Number.isNaN(n)) throw new HttpError(400, `${arg.key} must be a number`);
    return n;
  }
  if (DATE.includes(arg.dataType)) {
    const d = new Date(v);
    if (Number.isNaN(d.getTime())) throw new HttpError(400, `${arg.key} must be a valid date`);
    return d;
  }
  return String(v);
}
const typeOf = (a) => (NUM.includes(a.dataType) ? oracledb.NUMBER : DATE.includes(a.dataType) ? oracledb.DATE : oracledb.STRING);

export function checkBody(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) throw new HttpError(400, 'JSON object expected');
  const keys = Object.keys(body);
  if (keys.length > 60) throw new HttpError(400, 'Too many fields');
  for (const k of keys) {
    const v = body[k];
    if (v !== null && !['string', 'number'].includes(typeof v)) throw new HttpError(400, `Invalid value for ${k}`);
    if (typeof v === 'string' && v.length > 500) throw new HttpError(400, `${k} is too long`);
  }
}

// Calls an existing procedure with named parameters. Business rules stay in Oracle.
export async function callProc(proc, body, forced = {}) {
  checkBody(body);
  const sig = await signature(proc);
  const input = Object.fromEntries(Object.entries(body).map(([k, v]) => [norm(k), v]));
  Object.assign(input, forced);
  const known = new Set(sig.map((a) => a.key));
  for (const k of Object.keys(input)) if (!known.has(k)) throw new HttpError(400, `Unknown field: ${k}`);

  const binds = {}; const parts = [];
  sig.forEach((a, i) => {
    const b = `a${i}`; const v = input[a.key];
    if (a.inOut === 'OUT') { binds[b] = { dir: oracledb.BIND_OUT, type: typeOf(a), maxSize: 4000 }; parts.push(`${a.name} => :${b}`); return; }
    const empty = v === undefined || v === null || v === '';
    if (empty && !a.required) return; // let Oracle use the DEFAULT
    if (empty && a.required && a.inOut === 'IN') throw new HttpError(400, `Missing required field: ${a.key}`);
    binds[b] = a.inOut === 'IN/OUT'
      ? { dir: oracledb.BIND_INOUT, type: typeOf(a), val: empty ? null : convert(a, v), maxSize: 4000 }
      : { dir: oracledb.BIND_IN, type: typeOf(a), val: empty ? null : convert(a, v) };
    parts.push(`${a.name} => :${b}`);
  });

  return withConnection(async (conn) => {
    await conn.execute('BEGIN DBMS_OUTPUT.ENABLE(NULL); END;');
    await conn.execute(`BEGIN ${proc}(${parts.join(', ')}); END;`, binds, { autoCommit: true });
    const output = [];
    for (let i = 0; i < 500; i++) { // collect DBMS_OUTPUT.PUT_LINE text (used by reports)
      const r = await conn.execute('BEGIN DBMS_OUTPUT.GET_LINE(:l, :s); END;',
        { l: { dir: oracledb.BIND_OUT, type: oracledb.STRING, maxSize: 32767 }, s: { dir: oracledb.BIND_OUT, type: oracledb.NUMBER } });
      if (r.outBinds.s !== 0) break;
      output.push(r.outBinds.l);
    }
    return { ok: true, procedure: proc, output };
  });
}
