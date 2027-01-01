import { Router, type Response } from 'express';
import { requireAuth } from '../../shared/middleware/requireAuth.js';
import { requirePermission } from '../../shared/middleware/requirePermission.js';
import { PERMISSIONS } from '../../shared/permissions/permissions.js';
import {
  createAnnouncement,
  createNewsArticle,
  deleteAnnouncement,
  deleteNewsArticle,
  getNewsArticleBySlug,
  hideAnnouncement,
  hideNewsArticle,
  listAnnouncements,
  listNewsArticles,
  updateAnnouncement,
  updateNewsArticle,
} from '../../database/repositories/newsRepository.js';
import { parsePagination } from '../../database/repositories/pagination.js';
import { NotFoundError, AppError } from '../../shared/errors/AppError.js';
import { z } from 'zod';
import { cmsRecordSchema } from '../content/cms.schemas.js';

const router = Router();
const announcementsRouter = Router();

function setCacheHeader(res: Response): void {
  res.setHeader('Cache-Control', 'public, max-age=60');
}

function parseContentBody(body: unknown): {
  slug: string | undefined;
  referenceNo: string | undefined;
  content: Record<string, unknown>;
} {
  const parsed = z
    .object({
      slug: z.string().optional(),
      referenceNo: z.string().optional(),
      content: cmsRecordSchema,
    })
    .passthrough()
    .parse(body);
  const content = parsed.content && typeof parsed.content === 'object' ? parsed.content : {};
  return {
    slug: parsed.slug,
    referenceNo: parsed.referenceNo,
    content: content as Record<string, unknown>,
  };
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

router.post(
  '/',
  requireAuth,
  requirePermission(PERMISSIONS.NEWS_ARTICLES_CREATE),
  async (req, res) => {
    const { slug, content } = parseContentBody(req.body);
    if (!slug) throw new AppError('A slug is required.', 400, 'SLUG_REQUIRED');
    const created = await createNewsArticle({ slug, ...content });
    if (!created)
      throw new AppError('A news article with this slug already exists.', 409, 'SLUG_TAKEN');
    res.status(201).json({ ok: true });
  },
);

router.put(
  '/:slug',
  requireAuth,
  requirePermission(PERMISSIONS.NEWS_ARTICLES_EDIT),
  async (req, res) => {
    const { slug, content } = parseContentBody(req.body);
    if (!slug || slug !== req.params.slug) {
      throw new AppError('The request slug does not match the route slug.', 400, 'SLUG_MISMATCH');
    }
    const updated = await updateNewsArticle({ slug, ...content });
    if (!updated) throw new NotFoundError(`News article not found: ${slug}`);
    res.json({ ok: true });
  },
);

router.patch(
  '/:slug',
  requireAuth,
  requirePermission(PERMISSIONS.NEWS_ARTICLES_HIDE),
  async (req, res) => {
    const hidden = await hideNewsArticle(req.params.slug ?? '');
    if (!hidden) throw new NotFoundError(`News article not found: ${req.params.slug}`);
    res.json({ ok: true, hidden: true });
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

announcementsRouter.post(
  '/',
  requireAuth,
  requirePermission(PERMISSIONS.NEWS_ANNOUNCEMENTS_CREATE),
  async (req, res) => {
    const { referenceNo, content } = parseContentBody(req.body);
    if (!referenceNo)
      throw new AppError('A reference number is required.', 400, 'REFERENCE_NO_REQUIRED');
    const created = await createAnnouncement({ referenceNo, ...content });
    if (!created) {
      throw new AppError(
        'An announcement with this reference number already exists.',
        409,
        'REFERENCE_NO_TAKEN',
      );
    }
    res.status(201).json({ ok: true });
  },
);

announcementsRouter.put(
  '/:referenceNo',
  requireAuth,
  requirePermission(PERMISSIONS.NEWS_ANNOUNCEMENTS_EDIT),
  async (req, res) => {
    const { referenceNo, content } = parseContentBody(req.body);
    if (!referenceNo || referenceNo !== req.params.referenceNo) {
      throw new AppError(
        'The request reference number does not match the route.',
        400,
        'REFERENCE_NO_MISMATCH',
      );
    }
    const updated = await updateAnnouncement({ referenceNo, ...content });
    if (!updated) throw new NotFoundError(`Announcement not found: ${referenceNo}`);
    res.json({ ok: true });
  },
);

announcementsRouter.patch(
  '/:referenceNo',
  requireAuth,
  requirePermission(PERMISSIONS.NEWS_ANNOUNCEMENTS_HIDE),
  async (req, res) => {
    const hidden = await hideAnnouncement(req.params.referenceNo ?? '');
    if (!hidden) throw new NotFoundError(`Announcement not found: ${req.params.referenceNo}`);
    res.json({ ok: true, hidden: true });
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
