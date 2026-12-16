import { Router } from 'express';
import { createEnquiry } from '../../database/repositories/submissionRepository.js';
import { parseBody } from '../../shared/validation/parseBody.js';
import { enquirySchema } from './contact.schemas.js';

const router = Router();

router.post('/', async (req, res) => {
  const values = parseBody(enquirySchema, req.body);
  const created = await createEnquiry(values);
  res.status(201).json(created);
});

export default router;
