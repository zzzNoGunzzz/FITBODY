import 'dotenv/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import helmet from 'helmet';
import { randomBytes } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { pool, isLocalDb } from './db.js';
import accountDataRouter from './account-data.js';
import authRouter from './auth.js';
import fitworldRouter from './fitworld/router.js';
import { allowedOrigins } from './security.js';

const app = express();
const currentDirectory = path.dirname(fileURLToPath(import.meta.url));
const projectDirectory = path.resolve(currentDirectory, '..');
const buildDirectory = path.join(projectDirectory, 'public');

if (isLocalDb && !process.env.AUTH_ENCRYPTION_KEY) {
  const keyDir = path.join(projectDirectory, '.fitbody-data');
  const keyFile = path.join(keyDir, 'dev-auth.key');
  mkdirSync(keyDir, { recursive: true });
  if (existsSync(keyFile)) {
    process.env.AUTH_ENCRYPTION_KEY = readFileSync(keyFile, 'utf8').trim();
  } else {
    const generated = randomBytes(32).toString('base64');
    writeFileSync(keyFile, generated, 'utf8');
    process.env.AUTH_ENCRYPTION_KEY = generated;
  }
}

const apiConfigured = Boolean(pool && (process.env.DATABASE_URL || isLocalDb));

app.disable('x-powered-by');
app.set('trust proxy', process.env.TRUST_PROXY === 'true' ? 1 : false);
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      ...helmet.contentSecurityPolicy.getDefaultDirectives(),
      // MediaPipe runtime is served from the same origin (public/mediapipe-wasm).
      // 'wasm-unsafe-eval' is required to instantiate its WASM module.
      'script-src': ["'self'", "'wasm-unsafe-eval'"],
      // Pose model is downloaded from MediaPipe's public model host; allow WS for FitWorld realtime.
      'connect-src': ["'self'", 'https://storage.googleapis.com', 'ws:', 'wss:'],
    },
  },
  crossOriginEmbedderPolicy: false,
}));
// Camera is used only locally for on-device pose detection; microphone is not needed.
app.use((request, response, next) => {
  response.setHeader('Permissions-Policy', 'camera=(self), microphone=()');
  next();
});
app.use((request, response, next) => {
  const origin = request.get('origin');
  if (!origin || !allowedOrigins.has(origin)) return next();
  response.setHeader('Access-Control-Allow-Origin', origin);
  response.setHeader('Access-Control-Allow-Credentials', 'true');
  response.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  response.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
  response.vary('Origin');
  if (request.method === 'OPTIONS') return response.sendStatus(204);
  return next();
});
app.use(express.json({ limit: '1mb' }));
app.use((request, response, next) => {
  if (request.body == null) request.body = {};
  next();
});

app.get('/api/health', async (request, response, next) => {
  if (process.env.FITBODY_AUTH_DIAGNOSTICS === 'true') {
    response.once('finish', () => {
      console.info('[auth-diagnostic]', JSON.stringify({ method: request.method, route: '/api/health', status: response.statusCode }));
    });
  }
  if (!apiConfigured) {
    return response.status(503).json({ status: 'unavailable', error: 'API chưa được cấu hình.' });
  }
  try {
    await pool.query('SELECT 1');
    response.json({ status: 'ok' });
  } catch (error) {
    next(error);
  }
});
app.use('/api', (request, response, next) => {
  if (!apiConfigured) {
    return response.status(503).json({ error: 'Dịch vụ tài khoản chưa được cấu hình.' });
  }
  next();
});
if (process.env.FITBODY_AUTH_DIAGNOSTICS === 'true') {
  app.use('/api/auth/me', (request, response, next) => {
    response.once('finish', () => {
      console.info('[auth-diagnostic]', JSON.stringify({ method: request.method, route: '/api/auth/me', status: response.statusCode }));
    });
    next();
  });
}
app.use('/api/auth', authRouter);
app.use('/api/account-data', accountDataRouter);
app.use('/api/fitworld', fitworldRouter);
app.use('/api', (request, response) => response.status(404).json({ error: 'API route not found.' }));

app.use(express.static(buildDirectory, {
  index: false,
  maxAge: process.env.NODE_ENV === 'production' ? '1h' : 0,
}));
app.get('*', (request, response, next) => {
  if (request.path.startsWith('/api/')) return next();
  if (request.path.startsWith('/assets/')) {
    return response.set('Cache-Control', 'no-store').status(404).end();
  }
  response.set('Cache-Control', 'no-store');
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
