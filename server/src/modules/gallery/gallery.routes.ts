import { Router, type Response } from 'express';
import { requireAuth } from '../../shared/middleware/requireAuth.js';
import { requirePermission } from '../../shared/middleware/requirePermission.js';
import { PERMISSIONS } from '../../shared/permissions/permissions.js';
import {
  createAlbum,
  createVideo,
  deleteAlbum,
  deleteVideo,
  getAlbumBySlug,
  getVideoBySlug,
  hideAlbum,
  hideVideo,
  listAlbums,
  listVideos,
  updateAlbum,
  updateVideo,
} from '../../database/repositories/galleryRepository.js';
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

router.get('/albums', async (req, res) => {
  setCacheHeader(res);
  res.json(await listAlbums(parsePagination(req.query)));
});

router.get('/albums/:slug', async (req, res) => {
  const album = await getAlbumBySlug(req.params.slug ?? '');
  if (!album) throw new NotFoundError(`Album not found: ${req.params.slug}`);
  setCacheHeader(res);
  res.json(album);
});

router.post(
  '/albums',
  requireAuth,
  requirePermission(PERMISSIONS.GALLERY_ALBUMS_CREATE),
  async (req, res) => {
    const { slug, content } = parseContentBody(req.body);
    const created = await createAlbum({ slug, ...content });
    if (!created) throw new AppError('An album with this slug already exists.', 409, 'SLUG_TAKEN');
    res.status(201).json({ ok: true });
  },
);

router.put(
  '/albums/:slug',
  requireAuth,
  requirePermission(PERMISSIONS.GALLERY_ALBUMS_EDIT),
  async (req, res) => {
    const { slug, content } = parseContentBody(req.body);
    if (slug !== req.params.slug) {
      throw new AppError('The request slug does not match the route slug.', 400, 'SLUG_MISMATCH');
    }
    const updated = await updateAlbum({ slug, ...content });
    if (!updated) throw new NotFoundError(`Album not found: ${slug}`);
    res.json({ ok: true });
  },
);

router.patch(
  '/albums/:slug',
  requireAuth,
  requirePermission(PERMISSIONS.GALLERY_ALBUMS_HIDE),
  async (req, res) => {
    const hidden = await hideAlbum(req.params.slug ?? '');
    if (!hidden) throw new NotFoundError(`Album not found: ${req.params.slug}`);
    res.json({ ok: true, hidden: true });
  },
);

router.delete(
  '/albums/:slug',
  requireAuth,
  requirePermission(PERMISSIONS.GALLERY_ALBUMS_DELETE),
  async (req, res) => {
    await deleteAlbum(req.params.slug ?? '');
    res.json({ ok: true });
  },
);

router.get('/videos', async (req, res) => {
  setCacheHeader(res);
  res.json(await listVideos(parsePagination(req.query)));
});

router.get('/videos/:slug', async (req, res) => {
  const video = await getVideoBySlug(req.params.slug ?? '');
  if (!video) throw new NotFoundError(`Video not found: ${req.params.slug}`);
  setCacheHeader(res);
  res.json(video);
});

router.post(
  '/videos',
  requireAuth,
  requirePermission(PERMISSIONS.GALLERY_VIDEOS_CREATE),
  async (req, res) => {
    const { slug, content } = parseContentBody(req.body);
    const created = await createVideo({ slug, ...content });
    if (!created) throw new AppError('A video with this slug already exists.', 409, 'SLUG_TAKEN');
    res.status(201).json({ ok: true });
  },
);

router.put(
  '/videos/:slug',
  requireAuth,
  requirePermission(PERMISSIONS.GALLERY_VIDEOS_EDIT),
  async (req, res) => {
    const { slug, content } = parseContentBody(req.body);
    if (slug !== req.params.slug) {
      throw new AppError('The request slug does not match the route slug.', 400, 'SLUG_MISMATCH');
    }
    const updated = await updateVideo({ slug, ...content });
    if (!updated) throw new NotFoundError(`Video not found: ${slug}`);
    res.json({ ok: true });
  },
);

router.patch(
  '/videos/:slug',
  requireAuth,
  requirePermission(PERMISSIONS.GALLERY_VIDEOS_HIDE),
  async (req, res) => {
    const hidden = await hideVideo(req.params.slug ?? '');
    if (!hidden) throw new NotFoundError(`Video not found: ${req.params.slug}`);
    res.json({ ok: true, hidden: true });
  },
);

router.delete(
  '/videos/:slug',
  requireAuth,
  requirePermission(PERMISSIONS.GALLERY_VIDEOS_DELETE),
  async (req, res) => {
    await deleteVideo(req.params.slug ?? '');
    res.json({ ok: true });
  },
);

export default router;
