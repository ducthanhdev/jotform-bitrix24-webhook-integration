import express from 'express';
import cors from 'cors';
import healthRouter from './routes/health.route';
import integrationRouter from './routes/integration.route';
import { errorHandler } from './middlewares/error.middleware';

const app = express();

// middlewares cơ bản
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// routes
app.use('/api', healthRouter);
app.use('/api/integration', integrationRouter);

// error handler đặt cuối cùng
app.use(errorHandler);

export default app;
