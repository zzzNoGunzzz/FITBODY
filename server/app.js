import 'dotenv/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import helmet from 'helmet';
import { pool } from './db.js';
import accountDataRouter from './account-data.js';
import authRouter from './auth.js';
import { isProductionDeployment } from './config.js';

const app = express();
const currentDirectory = path.dirname(fileURLToPath(import.meta.url));
const projectDirectory = path.resolve(currentDirectory, '..');
const buildDirectory = path.join(projectDirectory, 'public');

if (process.env.NODE_ENV === 'production') {
  const required = ['AUTH_ENCRYPTION_KEY', 'DATABASE_URL'];
  if (isProductionDeployment()) required.push('APP_ORIGIN', 'SMTP_HOST', 'SMTP_USER', 'SMTP_PASS', 'SMTP_FROM');
  if (process.env.VERCEL_ENV === 'preview' && !process.env.VERCEL_URL) required.push('VERCEL_URL');
  const missing = required.filter((name) => !process.env[name]);
  if (missing.length) {
    throw new Error(`Missing production environment variables: ${missing.join(', ')}`);
  }
  if (isProductionDeployment()) {
    if (!process.env.APP_ORIGIN.startsWith('https://')) {
      throw new Error('APP_ORIGIN must use HTTPS in production.');
    }
    if (new URL(process.env.APP_ORIGIN).origin !== process.env.APP_ORIGIN) {
      throw new Error('APP_ORIGIN must be an origin without a trailing slash or path.');
    }
  }
}

app.disable('x-powered-by');
app.set('trust proxy', process.env.TRUST_PROXY === 'true' || process.env.VERCEL ? 1 : false);
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      ...helmet.contentSecurityPolicy.getDefaultDirectives(),
      'script-src': ["'self'", "'wasm-unsafe-eval'"],
      'connect-src': ["'self'"],
    },
  },
  crossOriginEmbedderPolicy: false,
}));
app.use(express.json({ limit: '1mb' }));
app.use((request, response, next) => {
  if (request.body == null) request.body = {};
  next();
});

app.get('/api/health', async (request, response, next) => {
  try {
    await pool.query('SELECT 1');
    response.json({ status: 'ok' });
  } catch (error) {
    next(error);
  }
});
app.use('/api/auth', authRouter);
app.use('/api/account-data', accountDataRouter);
app.use('/api', (request, response) => response.status(404).json({ error: 'API route not found.' }));

app.use(express.static(buildDirectory, {
  index: false,
  maxAge: process.env.NODE_ENV === 'production' ? '1h' : 0,
}));
app.get('*', (request, response, next) => {
  if (request.path.startsWith('/api/')) return next();
  response.sendFile(path.join(buildDirectory, 'index.html'), (error) => {
    if (error) next(error);
  });
});

app.use((error, request, response, next) => {
  if (response.headersSent) return next(error);
  console.error('Unhandled API error.', error);
  response.status(500).json({ error: 'Máy chủ gặp sự cố. Hãy thử lại sau.' });
});

export default app;
