import { Router, type Response } from 'express';
import { requireAuth } from '../../shared/middleware/requireAuth.js';
import { requirePermission } from '../../shared/middleware/requirePermission.js';
import { PERMISSIONS } from '../../shared/permissions/permissions.js';
import {
  getAlbumBySlug,
  getVideoBySlug,
  listAlbums,
  listVideos,
  upsertAlbum,
  upsertVideo,
  deleteAlbum,
  deleteVideo,
} from '../../database/repositories/galleryRepository.js';
import { parsePagination } from '../../database/repositories/pagination.js';
import { NotFoundError } from '../../shared/errors/AppError.js';
import { z } from 'zod';

const router = Router();

function setCacheHeader(res: Response): void {
  res.setHeader('Cache-Control', 'public, max-age=60');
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

router.put(
  '/albums/:slug',
  requireAuth,
  requirePermission(PERMISSIONS.GALLERY_ALBUMS_EDIT),
  async (req, res) => {
    const bodySchema = z.object({ slug: z.string(), content: z.any() });
    const { slug, content } = bodySchema.parse(req.body);
    await upsertAlbum({ slug, ...content });
    res.json({ ok: true });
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

router.put(
  '/videos/:slug',
  requireAuth,
  requirePermission(PERMISSIONS.GALLERY_VIDEOS_EDIT),
  async (req, res) => {
    const bodySchema = z.object({ slug: z.string(), content: z.any() });
    const { slug, content } = bodySchema.parse(req.body);
    await upsertVideo({ slug, ...content });
    res.json({ ok: true });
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
