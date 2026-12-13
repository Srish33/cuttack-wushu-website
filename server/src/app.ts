import compression from 'compression';
import cors from 'cors';
import express, { type Express } from 'express';
import helmet from 'helmet';
import healthRouter from './modules/health/health.routes.js';
import { errorHandler, notFoundHandler } from './shared/errors/errorHandler.js';

export interface AppConfig {
  clientOrigin: string;
}

export function createApp({ clientOrigin }: AppConfig): Express {
  const app = express();

  app.use(helmet());
  app.use(compression());
  app.use(
    cors({
      origin: clientOrigin,
      credentials: true,
    }),
  );
  app.use(express.json({ limit: '1mb' }));

  app.use('/api/health', healthRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
