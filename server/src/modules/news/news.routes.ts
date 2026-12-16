import { Router, type Response } from 'express';
import {
  getNewsArticleBySlug,
  listAnnouncements,
  listNewsArticles,
} from '../../database/repositories/newsRepository.js';
import { parsePagination } from '../../database/repositories/pagination.js';
import { NotFoundError } from '../../shared/errors/AppError.js';

const router = Router();
const announcementsRouter = Router();

function setCacheHeader(res: Response): void {
  res.setHeader('Cache-Control', 'public, max-age=60');
}

router.get('/', async (req, res) => {
  setCacheHeader(res);
  res.json(await listNewsArticles(parsePagination(req.query)));
});

router.get('/:slug', async (req, res) => {
  const article = await getNewsArticleBySlug(req.params.slug ?? '');
  if (!article) throw new NotFoundError(`News article not found: ${req.params.slug}`);
  setCacheHeader(res);
  res.json(article);
});

announcementsRouter.get('/', async (req, res) => {
  setCacheHeader(res);
  res.json(await listAnnouncements(parsePagination(req.query)));
});

export { announcementsRouter };
export default router;
