import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import routes from './routes/index.js';
import { errorHandler } from './utils/errors.js';

const app = express();
app.use(helmet());
app.use(cors({ origin: process.env.FRONTEND_ORIGIN || 'http://localhost:5173' }));
app.use(express.json({ limit: '100kb' }));
app.use('/api', routes);
app.use('/api', (req, res) => res.status(404).json({ status: 'error', message: 'Endpoint not found' }));
app.use(errorHandler);
export default app;
