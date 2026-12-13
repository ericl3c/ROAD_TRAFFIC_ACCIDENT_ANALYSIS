export class HttpError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}
export const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

const cleanOra = (msg) =>
  msg.split('\n').filter((l) => !/ORA-06512|ORA-04088/.test(l))
    .map((l) => l.replace(/^ORA-\d{5}:\s*/, '')).join(' ').trim();

// Centralised error handler: details stay in the server log, the browser gets a safe message.
export function errorHandler(err, req, res, next) { // eslint-disable-line
  let status = err.status || 500;
  let message = err.status ? err.message : 'Server error';
  if (!err.status && typeof err.errorNum === 'number') {
    const n = err.errorNum;
    if (n >= 20000 && n <= 20999) { // RAISE_APPLICATION_ERROR from procedures/triggers
      message = cleanOra(err.message);
      status = /denied|not allowed|not permitted|restricted|forbidden|unauthori[sz]ed/i.test(message) ? 403 : 422;
    } else if (n === 1) { status = 409; message = 'Duplicate record'; }
    else if ([2290, 2291, 2292, 1400, 1438, 12899].includes(n)) {
      status = 409; message = `Database constraint violated (ORA-${String(n).padStart(5, '0')})`;
    } else if ([1017, 12514, 12541, 12154].includes(n)) { status = 503; message = 'Database unavailable'; }
  }
  if (status >= 500) console.error(err);
  res.status(status).json({ status: 'error', message });
}
