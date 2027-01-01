import { Router, type Response } from 'express';
import { getPageContent } from '../../database/repositories/pageContentRepository.js';
import { NotFoundError } from '../../shared/errors/AppError.js';

export const CONTENT_KEYS = [
  'home',
  'about',
  'contact',
  'gallery',
  'dojosPage',
  'achievementsPage',
  'newsPage',
  'eventsPage',
  'faqsIntro',
  'detailIntros',
  'dojoEnquiry',
  'siteIdentity',
  'footer',
] as const;

export type ContentKey = (typeof CONTENT_KEYS)[number];

const router = Router();

function setCacheHeader(res: Response): void {
  res.setHeader('Cache-Control', 'public, max-age=60');
}

router.get('/:key', async (req, res) => {
  const key = req.params.key;
  if (!(CONTENT_KEYS as readonly string[]).includes(key ?? '')) {
    throw new NotFoundError(`Unknown content key: ${key}`);
  }
  const content = await getPageContent(key as ContentKey);
  if (content === null) {
    throw new NotFoundError(`Content not found: ${key}`);
  }
  setCacheHeader(res);
  res.json(content);
});

export default router;
