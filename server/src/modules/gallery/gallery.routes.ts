import { Router, type Response } from 'express';
import {
  getAlbumBySlug,
  getVideoBySlug,
  listAlbums,
  listVideos,
} from '../../database/repositories/galleryRepository.js';
import { parsePagination } from '../../database/repositories/pagination.js';
import { NotFoundError } from '../../shared/errors/AppError.js';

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

export default router;
