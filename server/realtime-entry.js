// FitWorld realtime server for a long-lived host.
// Set VITE_FITWORLD_WS_URL to this server's /ws endpoint during the web build.
//
// It boots the FitBody Express API (REST + presence fallback still work) and
// attaches the authoritative FitWorld WebSocket realtime server at /ws.
//
// Horizontal scaling: rooms are persisted to Postgres with atomic JSONB merge
// and presence is DB-backed, so multiple REST instances stay consistent. The WebSocket server is
// stateful by design — run ONE realtime instance per deployment (sticky), or
// add a Redis pub/sub layer before scaling it horizontally.

import 'dotenv/config';
import app from './app.js';
import { pool } from './db.js';
import { attachFitWorldRealtime } from './fitworld/realtimeServer.js';

const port = Number(process.env.PORT) || 3000;
const wsPath = process.env.FITWORLD_WS_PATH || '/ws';

const server = app.listen(port, () => {
  console.info(`FITBODY API listening on port ${port}.`);
  console.info(`FITWORLD realtime (authoritative) on ws://0.0.0.0:${port}${wsPath}`);
});

const realtime = attachFitWorldRealtime(server, { path: wsPath });

async function closeServer() {
  realtime.close();
  server.close(async () => {
    if (pool) await pool.end();
    process.exit(0);
  });
  // Force-exit safety net if connections refuse to drain.
  setTimeout(() => process.exit(0), 5000).unref();
}

process.on('SIGINT', closeServer);
process.on('SIGTERM', closeServer);
