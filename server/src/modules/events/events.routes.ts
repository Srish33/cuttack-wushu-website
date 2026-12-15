import { Router, type Response } from 'express';
import {
  getEventBySlug,
  getEventSubEvent,
  listEvents,
} from '../../database/repositories/eventRepository.js';
import { parsePagination } from '../../database/repositories/pagination.js';
import { NotFoundError } from '../../shared/errors/AppError.js';

const router = Router();

function setCacheHeader(res: Response): void {
  res.setHeader('Cache-Control', 'public, max-age=60');
}

router.get('/', async (req, res) => {
  setCacheHeader(res);
  res.json(await listEvents(parsePagination(req.query)));
});

router.get('/:slug/sub-events/:subSlug', async (req, res) => {
  const result = await getEventSubEvent(req.params.slug ?? '', req.params.subSlug ?? '');
  if (!result) {
    throw new NotFoundError(`Sub-event not found: ${req.params.slug}/${req.params.subSlug}`);
  }
  setCacheHeader(res);
  res.json(result);
});

router.get('/:slug', async (req, res) => {
  const event = await getEventBySlug(req.params.slug ?? '');
  if (!event) throw new NotFoundError(`Event not found: ${req.params.slug}`);
  setCacheHeader(res);
  res.json(event);
});

export default router;
