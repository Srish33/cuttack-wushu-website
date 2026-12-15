import { Router, type Response } from 'express';
import {
  getAchievementBySlug,
  getMedalStats,
  listAchievements,
} from '../../database/repositories/achievementRepository.js';
import { parsePagination } from '../../database/repositories/pagination.js';
import { NotFoundError } from '../../shared/errors/AppError.js';

const router = Router();

function setCacheHeader(res: Response): void {
  res.setHeader('Cache-Control', 'public, max-age=60');
}

router.get('/', async (req, res) => {
  setCacheHeader(res);
  res.json(await listAchievements(parsePagination(req.query)));
});

// Registered before /:slug so "stats" is not treated as a slug.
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

export default router;
