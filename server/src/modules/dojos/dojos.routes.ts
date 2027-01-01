import { Router, type Response } from 'express';
import { requireAuth } from '../../shared/middleware/requireAuth.js';
import { requirePermission } from '../../shared/middleware/requirePermission.js';
import { PERMISSIONS } from '../../shared/permissions/permissions.js';
import {
  createDojo,
  deleteDojo,
  getDojoBySlug,
  hideDojo,
  listDojos,
  updateDojo,
} from '../../database/repositories/dojoRepository.js';
import { parsePagination } from '../../database/repositories/pagination.js';
import { NotFoundError, AppError } from '../../shared/errors/AppError.js';
import { parseBody } from '../../shared/validation/parseBody.js';
import { dojoEnquirySchema } from './dojoEnquiry.schemas.js';
import { createDojoEnquiry } from '../../database/repositories/submissionRepository.js';
import { z } from 'zod';
import { cmsRecordSchema } from '../content/cms.schemas.js';

const router = Router();
const dojoEnquiryRouter = Router();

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
  res.json(await listDojos(parsePagination(req.query)));
});

router.get('/:slug', async (req, res) => {
  const dojo = await getDojoBySlug(req.params.slug ?? '');
  if (!dojo) throw new NotFoundError(`Dojo not found: ${req.params.slug}`);
  setCacheHeader(res);
  res.json(dojo);
});

router.post(
  '/',
  requireAuth,
  requirePermission(PERMISSIONS.DOJOS_DIRECTORY_CREATE),
  async (req, res) => {
    const { slug, content } = parseContentBody(req.body);
    const created = await createDojo({ slug, ...content });
    if (!created) throw new AppError('A dojo with this slug already exists.', 409, 'SLUG_TAKEN');
    res.status(201).json({ ok: true });
  },
);

router.put(
  '/:slug',
  requireAuth,
  requirePermission(PERMISSIONS.DOJOS_DIRECTORY_EDIT),
  async (req, res) => {
    const { slug, content } = parseContentBody(req.body);
    if (slug !== req.params.slug) {
      throw new AppError('The request slug does not match the route slug.', 400, 'SLUG_MISMATCH');
    }
    const updated = await updateDojo({ slug, ...content });
    if (!updated) throw new NotFoundError(`Dojo not found: ${slug}`);
    res.json({ ok: true });
  },
);

router.patch(
  '/:slug',
  requireAuth,
  requirePermission(PERMISSIONS.DOJOS_DIRECTORY_HIDE),
  async (req, res) => {
    const hidden = await hideDojo(req.params.slug ?? '');
    if (!hidden) throw new NotFoundError(`Dojo not found: ${req.params.slug}`);
    res.json({ ok: true, hidden: true });
  },
);

router.delete(
  '/:slug',
  requireAuth,
  requirePermission(PERMISSIONS.DOJOS_DIRECTORY_DELETE),
  async (req, res) => {
    await deleteDojo(req.params.slug ?? '');
    res.json({ ok: true });
  },
);

dojoEnquiryRouter.post('/', async (req, res) => {
  const values = parseBody(dojoEnquirySchema, req.body);
  const created = await createDojoEnquiry(values);
  res.status(201).json(created);
});

export { dojoEnquiryRouter };
export default router;
