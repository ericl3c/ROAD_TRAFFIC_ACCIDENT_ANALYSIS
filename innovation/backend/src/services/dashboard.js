import { execute, oracledb } from '../config/db.js';
import { S } from '../config/schemaMap.js';
import { has, tbl } from '../config/meta.js';
import * as A from './analytics.js';

async function avgAge() {
  try { // preferred: the existing Phase V function
    const r = await execute(`BEGIN :r := ${S.procs.avgAge}; END;`,
      { r: { dir: oracledb.BIND_OUT, type: oracledb.NUMBER } });
    return { value: r.outBinds.r, source: `${S.procs.avgAge}()` };
  } catch (e) { // function needs parameters or is missing: fall back to plain SQL
    if (!has('casualty', S.casualty.age)) return { value: null, source: 'not available' };
    const r = await execute(`SELECT ROUND(AVG(${S.casualty.age}), 1) AS V FROM ${tbl('casualty')} WHERE ${S.casualty.age} >= 0`);
    return { value: r.rows[0].V, source: `SQL AVG (${S.procs.avgAge} could not be called without arguments)` };
  }
}

export async function summary() {
  const warnings = [];
  const sec = async (name, fn) => { try { return await fn(); } catch (e) { warnings.push(`${name}: ${e.message}`); return null; } };
  const [totals, age, sev, yearly, casSev, vehTypes] = await Promise.all([
    execute(`SELECT (SELECT COUNT(*) FROM ${tbl('collision')}) AS COLLISIONS,
                    (SELECT COUNT(*) FROM ${tbl('vehicle')}) AS VEHICLES,
                    (SELECT COUNT(*) FROM ${tbl('casualty')}) AS CASUALTIES FROM dual`).then((r) => r.rows[0]),
    sec('avgCasualtyAge', avgAge), sec('severity', () => A.severity({})),
    sec('yearly', () => A.collisionsByYear({})), sec('casualtiesBySeverity', () => A.casualtiesBySeverity({})),
    sec('vehiclesByType', () => A.vehiclesByType({})),
  ]);
  return { totals, avgCasualtyAge: age, severity: sev, yearly, casualtiesBySeverity: casSev, vehiclesByType: vehTypes, warnings };
}
