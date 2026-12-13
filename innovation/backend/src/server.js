import 'dotenv/config';
import app from './app.js';
import { initPool, closePool } from './config/db.js';
import { loadMeta, warnings } from './config/meta.js';

const port = process.env.PORT || 5000;
try {
  await initPool();
  await loadMeta();
  const w = warnings();
  if (w.length) console.warn('Schema warnings:\n - ' + w.join('\n - '));
  app.listen(port, () => console.log(`API running on http://localhost:${port}/api/health`));
} catch (err) {
  console.error('Startup failed:', err.message);
  process.exit(1);
}
for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, async () => { await closePool(); process.exit(0); });
