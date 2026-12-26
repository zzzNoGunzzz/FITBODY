import app from './app.js';
import { pool } from './db.js';
import { attachFitWorldRealtime } from './fitworld/realtimeServer.js';

const port = Number(process.env.PORT) || 3000;

if (!process.env.VERCEL) {
  const server = app.listen(port, () => {
    console.info(`FITBODY API listening on port ${port}.`);
  });

  const realtime = attachFitWorldRealtime(server, { path: '/ws' });
  console.info('FITWORLD WebSocket realtime server attached at /ws.');

  async function closeServer() {
    realtime.close();
    server.close(async () => {
      if (pool) await pool.end();
      process.exit(0);
    });
  }

  process.on('SIGINT', closeServer);
  process.on('SIGTERM', closeServer);
}

export default app;
