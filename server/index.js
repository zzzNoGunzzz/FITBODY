import app from './app.js';
import { pool } from './db.js';

const port = Number(process.env.PORT) || 3000;

if (!process.env.VERCEL) {
  const server = app.listen(port, () => {
    console.info(`FITBODY API listening on port ${port}.`);
  });

  async function closeServer() {
    server.close(async () => {
      await pool.end();
      process.exit(0);
    });
  }

  process.on('SIGINT', closeServer);
  process.on('SIGTERM', closeServer);
}

export default app;
