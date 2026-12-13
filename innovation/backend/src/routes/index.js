import { Router } from 'express';
import { execute } from '../config/db.js';
import { S } from '../config/schemaMap.js';
import { has, need, tbl, warnings } from '../config/meta.js';
import { asyncHandler, HttpError } from '../utils/errors.js';
import { listEntity } from '../services/sql.js';
import * as A from '../services/analytics.js';
import { summary } from '../services/dashboard.js';
import { callProc, signature } from '../services/procedures.js';
import { listAudit } from '../services/audit.js';

const r = Router();
const idOk = (id) => { if (!/^[\w-]{1,40}$/.test(id)) throw new HttpError(400, 'Invalid id'); return id; };

r.get('/health', asyncHandler(async (req, res) => {
  const d = await execute(`SELECT SYS_CONTEXT('USERENV','CON_NAME') AS PDB, SYS_CONTEXT('USERENV','SESSION_USER') AS DB_USER FROM dual`);
  res.json({ status: 'ok', database: 'connected', ...d.rows[0], schemaWarnings: warnings() });
}));

r.get('/dashboard/summary', asyncHandler(async (req, res) => res.json(await summary())));

const analytics = { 'collisions-by-year': A.collisionsByYear, severity: A.severity, 'severity-by-year': A.severityByYear,
  'casualties-by-year': A.casualtiesByYear, 'casualties-by-severity': A.casualtiesBySeverity,
  'vehicles-by-type': A.vehiclesByType, 'avg-age-by-year': A.avgAgeByYear };
for (const [path, fn] of Object.entries(analytics)) {
  r.get(`/analytics/${path}`, asyncHandler(async (req, res) => res.json(await fn(req.query))));
}

// distinct values for filter drop-downs (cached 5 min)
const cache = new Map();
r.get('/meta/filters/:entity', asyncHandler(async (req, res) => {
  const e = req.params.entity;
  if (!['collision', 'vehicle', 'casualty'].includes(e)) throw new HttpError(404, 'Unknown entity');
  const hit = cache.get(e);
  if (hit && Date.now() - hit.t < 300000) return res.json(hit.v);
  const out = {};
  for (const c of S[e].filterable.filter((x) => has(e, x))) {
    const d = await execute(`SELECT DISTINCT ${c} AS V FROM ${tbl(e)} WHERE ${c} IS NOT NULL ORDER BY 1 FETCH FIRST 51 ROWS ONLY`);
    if (d.rows.length <= 50) out[c] = d.rows.map((x) => x.V);
  }
  cache.set(e, { t: Date.now(), v: out });
  res.json(out);
}));

// Real parameter list of the PL/SQL procedures (the forms are built from this)
r.get('/procedures/:action', asyncHandler(async (req, res) => {
  const proc = S.procs[req.params.action];
  if (!['register', 'update'].includes(req.params.action)) throw new HttpError(404, 'Unknown procedure');
  res.json({ procedure: proc, arguments: await signature(proc) });
}));
r.post('/reports/collision', asyncHandler(async (req, res) => res.json(await callProc(S.procs.report, req.body || {}))));

// Collisions
r.get('/collisions', asyncHandler(async (req, res) => res.json(await listEntity('collision', req.query))));
r.get('/collisions/:id', asyncHandler(async (req, res) => {
  const id = idOk(req.params.id); const pk = need('collision', 'pk'); const fk = need('vehicle', 'fk');
  const c = await execute(`SELECT * FROM ${tbl('collision')} WHERE ${pk} = :id`, { id });
  if (!c.rows.length) throw new HttpError(404, 'Collision not found');
  const [v, ca] = await Promise.all([
    execute(`SELECT * FROM ${tbl('vehicle')} WHERE ${fk} = :id FETCH FIRST 100 ROWS ONLY`, { id }),
    execute(`SELECT * FROM ${tbl('casualty')} WHERE ${need('casualty', 'fk')} = :id FETCH FIRST 100 ROWS ONLY`, { id }),
  ]);
  res.json({ collision: c.rows[0], vehicles: v.rows, casualties: ca.rows });
}));
r.post('/collisions', asyncHandler(async (req, res) => res.status(201).json(await callProc(S.procs.register, req.body))));
r.put('/collisions/:id', asyncHandler(async (req, res) =>
  res.json(await callProc(S.procs.update, req.body, { collision_index: idOk(req.params.id) }))));
// No DELETE route on purpose: PRC_DELETE_COLLISION must be reviewed first.

r.get('/vehicles', asyncHandler(async (req, res) => res.json(await listEntity('vehicle', req.query))));
r.get('/casualties', asyncHandler(async (req, res) => res.json(await listEntity('casualty', req.query))));
r.get('/audit-logs', asyncHandler(async (req, res) => res.json(await listAudit(req.query))));

export default r;
