import { Router, type Response } from 'express';
import { requireAuth } from '../../shared/middleware/requireAuth.js';
import { requirePermission } from '../../shared/middleware/requirePermission.js';
import { PERMISSIONS } from '../../shared/permissions/permissions.js';
import {
  getNewsArticleBySlug,
  listAnnouncements,
  listNewsArticles,
  upsertNewsArticle,
  upsertAnnouncement,
  deleteNewsArticle,
  deleteAnnouncement,
} from '../../database/repositories/newsRepository.js';
import { parsePagination } from '../../database/repositories/pagination.js';
import { NotFoundError } from '../../shared/errors/AppError.js';
import { z } from 'zod';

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

router.put(
  '/:slug',
  requireAuth,
  requirePermission(PERMISSIONS.NEWS_ARTICLES_EDIT),
  async (req, res) => {
    const bodySchema = z.object({ slug: z.string(), content: z.any() });
    const { slug, content } = bodySchema.parse(req.body);
    await upsertNewsArticle({ slug, ...content });
    res.json({ ok: true });
  },
);

router.delete(
  '/:slug',
  requireAuth,
  requirePermission(PERMISSIONS.NEWS_ARTICLES_DELETE),
  async (req, res) => {
    await deleteNewsArticle(req.params.slug ?? '');
    res.json({ ok: true });
  },
);

announcementsRouter.get('/', async (req, res) => {
  setCacheHeader(res);
  res.json(await listAnnouncements(parsePagination(req.query)));
});

announcementsRouter.put(
  '/:referenceNo',
  requireAuth,
  requirePermission(PERMISSIONS.NEWS_ANNOUNCEMENTS_EDIT),
  async (req, res) => {
    const bodySchema = z.object({ referenceNo: z.string(), content: z.any() });
    const { referenceNo, content } = bodySchema.parse(req.body);
    await upsertAnnouncement({ referenceNo, ...content });
    res.json({ ok: true });
  },
);

announcementsRouter.delete(
  '/:referenceNo',
  requireAuth,
  requirePermission(PERMISSIONS.NEWS_ANNOUNCEMENTS_DELETE),
  async (req, res) => {
    await deleteAnnouncement(req.params.referenceNo ?? '');
    res.json({ ok: true });
  },
);

export { announcementsRouter };
export default router;
