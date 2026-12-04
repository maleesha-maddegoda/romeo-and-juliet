import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import routes from './routes';
import { errorHandler } from './middleware/errorHandler';
import { config } from './config';

export const createApp = () => {
  const app = express();

  app.use(helmet());

  app.use(
    cors({
      origin: (origin, callback) => {
        if (!origin) return callback(null, true);

        const defaultLocalOrigins = ['http://localhost:5173', 'http://127.0.0.1:5173'];
        const allowed = [...config.allowedOrigins, ...defaultLocalOrigins];

        if (allowed.includes(origin) || origin.endsWith('.vercel.app')) {
          return callback(null, true);
        }

        return callback(new Error(`CORS policy blocked origin: ${origin}`));
      },
      credentials: true,
    })
  );

  app.use(express.json({ limit: '5mb' }));
  app.use(express.urlencoded({ extended: true, limit: '5mb' }));

  app.get('/', (_req, res) => {
    res.json({
      service: 'Romeo & Juliet Luxury E-Commerce API',
      health: '/api/health',
    });
  });

  app.use('/api', routes);

  app.use(errorHandler);

  return app;
};
