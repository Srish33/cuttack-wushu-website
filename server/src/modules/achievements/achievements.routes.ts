import { Router, type Response } from 'express';
import { requireAuth } from '../../shared/middleware/requireAuth.js';
import { requirePermission } from '../../shared/middleware/requirePermission.js';
import { PERMISSIONS } from '../../shared/permissions/permissions.js';
import {
  createAchievement,
  deleteAchievement,
  getAchievementBySlug,
  hideAchievement,
  listAchievements,
  updateAchievement,
  getMedalStats,
} from '../../database/repositories/achievementRepository.js';
import { parsePagination } from '../../database/repositories/pagination.js';
import { NotFoundError, AppError } from '../../shared/errors/AppError.js';
import { z } from 'zod';
import { cmsRecordSchema } from '../content/cms.schemas.js';

const router = Router();

function setCacheHeader(res: Response): void {
  res.setHeader('Cache-Control', 'public, max-age=60');
}

function parseContentBody(body: unknown): { slug: string; content: Record<string, unknown> } {
  const parsed = z
    .object({ slug: z.string().optional(), content: cmsRecordSchema })
    .passthrough()
    .parse(body);
  const content = parsed.content && typeof parsed.content === 'object' ? parsed.content : {};
  if (!parsed.slug) throw new AppError('A slug is required.', 400, 'SLUG_REQUIRED');
  return { slug: parsed.slug, content: content as Record<string, unknown> };
}

router.get('/', async (req, res) => {
  setCacheHeader(res);
  res.json(await listAchievements(parsePagination(req.query)));
});

router.get('/stats', async (_req, res) => {
  setCacheHeader(res);
  res.json(await getMedalStats());
});

router.get('/:slug', async (req, res) => {
  const achievement = await getAchievementBySlug(req.params.slug ?? '');
  if (!achievement) throw new NotFoundError(`Achievement not found: ${req.params.slug}`);
  setCacheHeader(res);
  res.json(achievement);
});

router.post(
  '/',
  requireAuth,
  requirePermission(PERMISSIONS.ACHIEVEMENTS_RECORDS_CREATE),
  async (req, res) => {
    const { slug, content } = parseContentBody(req.body);
    const created = await createAchievement({ slug, ...content });
    if (!created)
      throw new AppError('An achievement with this slug already exists.', 409, 'SLUG_TAKEN');
    res.status(201).json({ ok: true });
  },
);

router.put(
  '/:slug',
  requireAuth,
  requirePermission(PERMISSIONS.ACHIEVEMENTS_RECORDS_EDIT),
  async (req, res) => {
    const { slug, content } = parseContentBody(req.body);
    if (slug !== req.params.slug) {
      throw new AppError('The request slug does not match the route slug.', 400, 'SLUG_MISMATCH');
    }
    const updated = await updateAchievement({ slug, ...content });
    if (!updated) throw new NotFoundError(`Achievement not found: ${slug}`);
    res.json({ ok: true });
  },
);

router.patch(
  '/:slug',
  requireAuth,
  requirePermission(PERMISSIONS.ACHIEVEMENTS_RECORDS_HIDE),
  async (req, res) => {
    const hidden = await hideAchievement(req.params.slug ?? '');
    if (!hidden) throw new NotFoundError(`Achievement not found: ${req.params.slug}`);
    res.json({ ok: true, hidden: true });
  },
);

router.delete(
  '/:slug',
  requireAuth,
  requirePermission(PERMISSIONS.ACHIEVEMENTS_RECORDS_DELETE),
  async (req, res) => {
    await deleteAchievement(req.params.slug ?? '');
    res.json({ ok: true });
  },
);

export default router;
