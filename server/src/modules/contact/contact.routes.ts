import { Router, type Response } from 'express';
import { requireAuth } from '../../shared/middleware/requireAuth.js';
import { requirePermission } from '../../shared/middleware/requirePermission.js';
import { PERMISSIONS } from '../../shared/permissions/permissions.js';
import {
  listEnquiries,
  deleteEnquiry,
  createEnquiry,
} from '../../database/repositories/submissionRepository.js';
import { parsePagination } from '../../database/repositories/pagination.js';
import { parseBody } from '../../shared/validation/parseBody.js';
import { enquirySchema } from './contact.schemas.js';

const router = Router();

function setCacheHeader(res: Response): void {
  res.setHeader('Cache-Control', 'public, max-age=60');
}

router.post('/', async (req, res) => {
  const values = parseBody(enquirySchema, req.body);
  const created = await createEnquiry(values);
  res.status(201).json(created);
});

router.get(
  '/admin',
  requireAuth,
  requirePermission(PERMISSIONS.CONTACT_ENQUIRIES_VIEW),
  async (req, res) => {
    setCacheHeader(res);
    res.json(await listEnquiries(parsePagination(req.query)));
  },
);

router.delete(
  '/admin/:id',
  requireAuth,
  requirePermission(PERMISSIONS.CONTACT_ENQUIRIES_DELETE),
  async (req, res) => {
    await deleteEnquiry(req.params.id ?? '');
    res.json({ ok: true });
  },
);

export default router;
