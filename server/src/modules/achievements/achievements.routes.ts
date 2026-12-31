import { Router, type Response } from 'express';
import { requireAuth } from '../../shared/middleware/requireAuth.js';
import { requirePermission } from '../../shared/middleware/requirePermission.js';
import { PERMISSIONS } from '../../shared/permissions/permissions.js';
import {
  getAchievementBySlug,
  getMedalStats,
  listAchievements,
  upsertAchievement,
  deleteAchievement,
} from '../../database/repositories/achievementRepository.js';
import { parsePagination } from '../../database/repositories/pagination.js';
import { NotFoundError } from '../../shared/errors/AppError.js';
import { z } from 'zod';

const router = Router();

function setCacheHeader(res: Response): void {
  res.setHeader('Cache-Control', 'public, max-age=60');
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

router.put(
  '/:slug',
  requireAuth,
  requirePermission(PERMISSIONS.ACHIEVEMENTS_RECORDS_EDIT),
  async (req, res) => {
    const bodySchema = z.object({ slug: z.string(), content: z.any() });
    const { slug, content } = bodySchema.parse(req.body);
    await upsertAchievement({ slug, ...content });
    res.json({ ok: true });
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
