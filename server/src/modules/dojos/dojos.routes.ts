import { Router, type Response } from 'express';
import { requireAuth } from '../../shared/middleware/requireAuth.js';
import { requirePermission } from '../../shared/middleware/requirePermission.js';
import { PERMISSIONS } from '../../shared/permissions/permissions.js';
import {
  getDojoBySlug,
  listDojos,
  upsertDojo,
  deleteDojo,
} from '../../database/repositories/dojoRepository.js';
import { parsePagination } from '../../database/repositories/pagination.js';
import { createDojoEnquiry } from '../../database/repositories/submissionRepository.js';
import { NotFoundError } from '../../shared/errors/AppError.js';
import { parseBody } from '../../shared/validation/parseBody.js';
import { dojoEnquirySchema } from './dojoEnquiry.schemas.js';
import { z } from 'zod';

const router = Router();
const dojoEnquiryRouter = Router();

function setCacheHeader(res: Response): void {
  res.setHeader('Cache-Control', 'public, max-age=60');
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

router.put(
  '/:slug',
  requireAuth,
  requirePermission(PERMISSIONS.DOJOS_DIRECTORY_EDIT),
  async (req, res) => {
    const bodySchema = z.object({ slug: z.string(), content: z.any() });
    const { slug, content } = bodySchema.parse(req.body);
    await upsertDojo({ slug, ...content });
    res.json({ ok: true });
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
