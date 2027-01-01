import compression from 'compression';
import cors from 'cors';
import express, { type Express } from 'express';
import helmet from 'helmet';
import administrationRouter from './modules/administration/administration.routes.js';
import achievementsRouter from './modules/achievements/achievements.routes.js';
import authRouter from './modules/authentication/auth.routes.js';
import contactRouter from './modules/contact/contact.routes.js';
import contentRouter from './modules/content/content.routes.js';
import dojosRouter, { dojoEnquiryRouter } from './modules/dojos/dojos.routes.js';
import eventsRouter from './modules/events/events.routes.js';
import faqsRouter from './modules/faqs/faqs.routes.js';
import galleryRouter from './modules/gallery/gallery.routes.js';
import healthRouter from './modules/health/health.routes.js';
import mediaRouter from './modules/media/media.routes.js';
import newsRouter, { announcementsRouter } from './modules/news/news.routes.js';
import settingsRouter from './modules/settings/settings.routes.js';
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
  app.use('/api/v1/auth', authRouter);
  app.use('/api/v1/content', contentRouter);
  app.use('/api/v1/dojos', dojosRouter);
  app.use('/api/v1/dojo-enquiries', dojoEnquiryRouter);
  app.use('/api/v1/admin', administrationRouter);
  app.use('/api/v1/achievements', achievementsRouter);
  app.use('/api/v1/news', newsRouter);
  app.use('/api/v1/announcements', announcementsRouter);
  app.use('/api/v1/events', eventsRouter);
  app.use('/api/v1/gallery', galleryRouter);
  app.use('/api/v1/media', mediaRouter);
  app.use('/api/v1/settings', settingsRouter);
  app.use('/api/v1/faqs', faqsRouter);
  app.use('/api/v1/enquiries', contactRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
