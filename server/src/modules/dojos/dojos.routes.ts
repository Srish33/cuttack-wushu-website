import { Router, type Response } from 'express';
import { getDojoBySlug, listDojos } from '../../database/repositories/dojoRepository.js';
import { parsePagination } from '../../database/repositories/pagination.js';
import { createDojoEnquiry } from '../../database/repositories/submissionRepository.js';
import { NotFoundError } from '../../shared/errors/AppError.js';
import { parseBody } from '../../shared/validation/parseBody.js';
import { dojoEnquirySchema } from './dojoEnquiry.schemas.js';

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

dojoEnquiryRouter.post('/', async (req, res) => {
  const values = parseBody(dojoEnquirySchema, req.body);
  const created = await createDojoEnquiry(values);
  res.status(201).json(created);
});

export { dojoEnquiryRouter };
export default router;
