import { Router, type Response } from 'express';
import { requireAuth } from '../../shared/middleware/requireAuth.js';
import { requirePermission } from '../../shared/middleware/requirePermission.js';
import { PERMISSIONS } from '../../shared/permissions/permissions.js';
import { getPageContent, upsertPageContent } from '../../database/repositories/pageContentRepository.js';
import { NotFoundError } from '../../shared/errors/AppError.js';
import { z } from 'zod';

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

router.put('/:key', requireAuth, requirePermission(PERMISSIONS.HOME_HERO_EDIT), async (req, res) => {
  const key = req.params.key;
  if (!(CONTENT_KEYS as readonly string[]).includes(key ?? '')) {
    throw new NotFoundError(`Unknown content key: ${key}`);
  }
  const bodySchema = z.object({ content: z.unknown() });
  const { content } = bodySchema.parse(req.body);
  await upsertPageContent(key as ContentKey, content);
  res.json({ ok: true });
});

export default router;
