import { execute } from '../config/db.js';
import { need, tbl } from '../config/meta.js';
import { buildFilters, normalise, whereSql } from './sql.js';

const flt = (q) => buildFilters('collision', normalise(q), 'co');
const run = async (sql, binds) => (await execute(sql, binds)).rows;

export async function collisionsByYear(q) {
  const yr = need('collision', 'year'); const { where, binds } = flt(q);
  return run(`SELECT co.${yr} AS YR, COUNT(*) AS TOTAL FROM ${tbl('collision')} co ${whereSql(where)}
              GROUP BY co.${yr} ORDER BY co.${yr}`, binds);
}
export async function severity(q) {
  const sv = need('collision', 'severity'); const { where, binds } = flt(q);
  return run(`SELECT co.${sv} AS SEVERITY, COUNT(*) AS TOTAL FROM ${tbl('collision')} co ${whereSql(where)}
              GROUP BY co.${sv} ORDER BY co.${sv}`, binds);
}
export async function severityByYear(q) {
  const yr = need('collision', 'year'); const sv = need('collision', 'severity'); const { where, binds } = flt(q);
  return run(`SELECT co.${yr} AS YR, co.${sv} AS SEVERITY, COUNT(*) AS TOTAL FROM ${tbl('collision')} co ${whereSql(where)}
              GROUP BY co.${yr}, co.${sv} ORDER BY co.${yr}, co.${sv}`, binds);
}
const casJoin = () =>
  `${tbl('casualty')} ca JOIN ${tbl('collision')} co ON ca.${need('casualty', 'fk')} = co.${need('collision', 'pk')}`;

export async function casualtiesByYear(q) {
  const yr = need('collision', 'year'); const { where, binds } = flt(q);
  return run(`SELECT co.${yr} AS YR, COUNT(*) AS TOTAL FROM ${casJoin()} ${whereSql(where)}
              GROUP BY co.${yr} ORDER BY co.${yr}`, binds);
}
export async function casualtiesBySeverity(q) {
  const sv = need('casualty', 'severity'); const { where, binds } = flt(q);
  return run(`SELECT ca.${sv} AS SEVERITY, COUNT(*) AS TOTAL FROM ${casJoin()} ${whereSql(where)}
              GROUP BY ca.${sv} ORDER BY ca.${sv}`, binds);
}
export async function avgAgeByYear(q) {
  const yr = need('collision', 'year'); const age = need('casualty', 'age'); const { where, binds } = flt(q);
  where.push(`ca.${age} >= 0`); // STATS19 uses -1 for "unknown"
  return run(`SELECT co.${yr} AS YR, ROUND(AVG(ca.${age}), 1) AS AVG_AGE FROM ${casJoin()} ${whereSql(where)}
              GROUP BY co.${yr} ORDER BY co.${yr}`, binds);
}
export async function vehiclesByType(q) {
  const ty = need('vehicle', 'type'); const { where, binds } = flt(q);
  return run(`SELECT v.${ty} AS LABEL, COUNT(*) AS TOTAL
              FROM ${tbl('vehicle')} v JOIN ${tbl('collision')} co ON v.${need('vehicle', 'fk')} = co.${need('collision', 'pk')}
              ${whereSql(where)} GROUP BY v.${ty} ORDER BY TOTAL DESC FETCH FIRST 12 ROWS ONLY`, binds);
}
