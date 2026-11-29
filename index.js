import express from 'express';
import api from './server/app.js';

const app = express();
app.use(api);

export default app;
