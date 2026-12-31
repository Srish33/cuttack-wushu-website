import { Router, type Response } from 'express';
import { requireAuth } from '../../shared/middleware/requireAuth.js';
import { requirePermission } from '../../shared/middleware/requirePermission.js';
import { PERMISSIONS } from '../../shared/permissions/permissions.js';
import {
  getEventBySlug,
  getEventSubEvent,
  listEvents,
  upsertEvent,
  deleteEvent,
} from '../../database/repositories/eventRepository.js';
import { parsePagination } from '../../database/repositories/pagination.js';
import { NotFoundError } from '../../shared/errors/AppError.js';
import { z } from 'zod';

const router = Router();

function setCacheHeader(res: Response): void {
  res.setHeader('Cache-Control', 'public, max-age=60');
}

router.get('/', async (req, res) => {
  setCacheHeader(res);
  res.json(await listEvents(parsePagination(req.query)));
});

router.get('/:slug', async (req, res) => {
  const event = await getEventBySlug(req.params.slug ?? '');
  if (!event) throw new NotFoundError(`Event not found: ${req.params.slug}`);
  setCacheHeader(res);
  res.json(event);
});

router.get('/:slug/sub-events/:subSlug', async (req, res) => {
  const result = await getEventSubEvent(req.params.slug ?? '', req.params.subSlug ?? '');
  if (!result) throw new NotFoundError('Sub-event not found');
  setCacheHeader(res);
  res.json(result);
});

router.put(
  '/:slug',
  requireAuth,
  requirePermission(PERMISSIONS.EVENTS_RECORDS_EDIT),
  async (req, res) => {
    const bodySchema = z.object({ slug: z.string(), content: z.any() });
    const { slug, content } = bodySchema.parse(req.body);
    await upsertEvent({ slug, ...content });
    res.json({ ok: true });
  },
);

router.delete(
  '/:slug',
  requireAuth,
  requirePermission(PERMISSIONS.EVENTS_RECORDS_DELETE),
  async (req, res) => {
    await deleteEvent(req.params.slug ?? '');
    res.json({ ok: true });
  },
);

export default router;
