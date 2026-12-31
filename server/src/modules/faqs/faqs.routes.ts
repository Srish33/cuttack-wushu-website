import { Router, type Response } from 'express';
import { requireAuth } from '../../shared/middleware/requireAuth.js';
import { requirePermission } from '../../shared/middleware/requirePermission.js';
import { PERMISSIONS } from '../../shared/permissions/permissions.js';
import {
  listFaqs,
  listFaqsAdmin,
  listVisitorQuestions,
  createVisitorQuestion,
  upsertFaq,
  deleteFaq,
  deleteVisitorQuestion,
} from '../../database/repositories/faqRepository.js';
import { parsePagination } from '../../database/repositories/pagination.js';
import { parseBody } from '../../shared/validation/parseBody.js';
import { visitorQuestionSchema } from './faqs.schemas.js';
import { z } from 'zod';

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

router.get(
  '/admin',
  requireAuth,
  requirePermission(PERMISSIONS.FAQS_QUESTIONS_VIEW),
  async (req, res) => {
    setCacheHeader(res);
    res.json(await listFaqsAdmin(parsePagination(req.query)));
  },
);

router.get(
  '/admin/questions',
  requireAuth,
  requirePermission(PERMISSIONS.FAQS_VISITOR_QUESTIONS_VIEW),
  async (req, res) => {
    setCacheHeader(res);
    res.json(await listVisitorQuestions(parsePagination(req.query)));
  },
);

router.put(
  '/admin',
  requireAuth,
  requirePermission(PERMISSIONS.FAQS_QUESTIONS_EDIT),
  async (req, res) => {
    const bodySchema = z.object({ content: z.any() });
    const { content } = bodySchema.parse(req.body);
    const record = content as { topic: string; question: string } & Record<string, unknown>;
    await upsertFaq(record);
    res.json({ ok: true });
  },
);

router.delete(
  '/admin',
  requireAuth,
  requirePermission(PERMISSIONS.FAQS_QUESTIONS_DELETE),
  async (req, res) => {
    const bodySchema = z.object({ topic: z.string(), question: z.string() });
    const { topic, question } = bodySchema.parse(req.body);
    await deleteFaq(topic, question);
    res.json({ ok: true });
  },
);

router.delete(
  '/admin/questions/:id',
  requireAuth,
  requirePermission(PERMISSIONS.FAQS_VISITOR_QUESTIONS_DELETE),
  async (req, res) => {
    await deleteVisitorQuestion(req.params.id ?? '');
    res.json({ ok: true });
  },
);

export default router;
