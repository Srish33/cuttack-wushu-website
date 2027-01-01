import { Router, type Response } from 'express';
import { requireAuth } from '../../shared/middleware/requireAuth.js';
import { requirePermission } from '../../shared/middleware/requirePermission.js';
import { PERMISSIONS } from '../../shared/permissions/permissions.js';
import {
  createEvent,
  deleteEvent,
  getEventBySlug,
  getEventSubEvent,
  hideEvent,
  listEvents,
  updateEvent,
} from '../../database/repositories/eventRepository.js';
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

router.post(
  '/',
  requireAuth,
  requirePermission(PERMISSIONS.EVENTS_RECORDS_CREATE),
  async (req, res) => {
    const { slug, content } = parseContentBody(req.body);
    const created = await createEvent({ slug, ...content });
    if (!created) throw new AppError('An event with this slug already exists.', 409, 'SLUG_TAKEN');
    res.status(201).json({ ok: true });
  },
);

router.put(
  '/:slug',
  requireAuth,
  requirePermission(PERMISSIONS.EVENTS_RECORDS_EDIT),
  async (req, res) => {
    const { slug, content } = parseContentBody(req.body);
    if (slug !== req.params.slug) {
      throw new AppError('The request slug does not match the route slug.', 400, 'SLUG_MISMATCH');
    }
    const updated = await updateEvent({ slug, ...content });
    if (!updated) throw new NotFoundError(`Event not found: ${slug}`);
    res.json({ ok: true });
  },
);

router.patch(
  '/:slug',
  requireAuth,
  requirePermission(PERMISSIONS.EVENTS_RECORDS_HIDE),
  async (req, res) => {
    const hidden = await hideEvent(req.params.slug ?? '');
    if (!hidden) throw new NotFoundError(`Event not found: ${req.params.slug}`);
    res.json({ ok: true, hidden: true });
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
