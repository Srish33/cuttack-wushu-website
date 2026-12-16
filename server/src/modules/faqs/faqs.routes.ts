import { Router, type Response } from 'express';
import { createVisitorQuestion, listFaqs } from '../../database/repositories/faqRepository.js';
import { parsePagination } from '../../database/repositories/pagination.js';
import { parseBody } from '../../shared/validation/parseBody.js';
import { visitorQuestionSchema } from './faqs.schemas.js';

const router = Router();

function setCacheHeader(res: Response): void {
  res.setHeader('Cache-Control', 'public, max-age=60');
}

router.get('/', async (req, res) => {
  setCacheHeader(res);
  res.json(await listFaqs(parsePagination(req.query)));
});

router.post('/questions', async (req, res) => {
  const values = parseBody(visitorQuestionSchema, req.body);
  const created = await createVisitorQuestion(values);
  res.status(201).json(created);
});

export default router;
