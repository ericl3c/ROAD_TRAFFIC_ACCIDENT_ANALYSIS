// Run: npm run check-schema   -> compares schemaMap.js with the real Oracle database
import 'dotenv/config';
import { initPool, closePool, execute, owner } from '../src/config/db.js';
import { loadMeta, has, tableExists } from '../src/config/meta.js';
import { S } from '../src/config/schemaMap.js';

await initPool(); await loadMeta();
for (const e of ['collision', 'vehicle', 'casualty', 'audit']) {
  console.log(`\n${S[e].table}: ${tableExists(e) ? 'found' : 'MISSING'}`);
  for (const [k, v] of Object.entries(S[e])) {
    if (typeof v === 'string' && k !== 'table') console.log(`  ${k.padEnd(9)} ${v.padEnd(24)} ${has(e, v) ? 'OK' : 'MISSING'}`);
    if (Array.isArray(v) && k === 'filterable') console.log(`  filterable ok: ${v.filter((c) => has(e, c)).join(', ') || '-'}\n  filterable missing: ${v.filter((c) => !has(e, c)).join(', ') || '-'}`);
  }
}
console.log('\nPL/SQL objects:');
for (const p of Object.values(S.procs)) {
  const r = await execute(`SELECT object_type, status FROM all_objects WHERE owner = :o AND object_name = :n`, { o: owner(), n: p });
  const a = await execute(`SELECT argument_name, in_out, data_type FROM all_arguments WHERE owner = :o AND object_name = :n AND package_name IS NULL AND data_level = 0 ORDER BY position`, { o: owner(), n: p });
  console.log(`  ${p}: ${r.rows[0] ? r.rows[0].OBJECT_TYPE + ' / ' + r.rows[0].STATUS : 'MISSING'}`);
  a.rows.forEach((x) => console.log(`     ${x.IN_OUT.padEnd(6)} ${x.ARGUMENT_NAME ?? '(return)'} ${x.DATA_TYPE}`));
}
const t = await execute(`SELECT trigger_name, table_name, status FROM all_triggers WHERE owner = :o ORDER BY table_name`, { o: owner() });
console.log('\nTriggers:'); t.rows.forEach((x) => console.log(`  ${x.TRIGGER_NAME} on ${x.TABLE_NAME} (${x.STATUS})`));
await closePool();
