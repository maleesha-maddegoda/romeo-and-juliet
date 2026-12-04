import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import routes from './routes';
import { errorHandler } from './middleware/errorHandler';
import { config } from './config';

export const createApp = () => {
  const app = express();

  app.set('trust proxy', 1);

  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: 'cross-origin' },
    })
  );

  app.use(
    cors({
      origin: (origin, callback) => {
        if (!origin) return callback(null, true);

        const devOrigins =
          config.nodeEnv !== 'production' ? ['http://localhost:5173', 'http://127.0.0.1:5173'] : [];
        const allowed = [...config.allowedOrigins, ...devOrigins];

        if (
          allowed.includes(origin) ||
          (config.allowVercelPreviews && /^https:\/\/[a-z0-9-]+\.vercel\.app$/i.test(origin))
        ) {
          return callback(null, true);
        }

        return callback(new Error(`CORS policy blocked origin: ${origin}`));
      },
      credentials: true,
    })
  );

  const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 300,
    standardHeaders: true,
    legacyHeaders: false,
    message: { success: false, message: 'Too many requests. Please try again later.' },
  });

  app.use(express.json({ limit: '5mb' }));
  app.use(express.urlencoded({ extended: true, limit: '5mb' }));

  app.get('/', (_req, res) => {
    res.json({
      service: 'Romeo & Juliet Luxury E-Commerce API',
      health: '/api/health',
    });
  });

  app.use('/api', apiLimiter, routes);

  app.use(errorHandler);

  return app;
};
