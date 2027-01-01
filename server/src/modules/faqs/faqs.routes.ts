import { Router, type Response } from 'express';
import { requireAuth } from '../../shared/middleware/requireAuth.js';
import { requirePermission } from '../../shared/middleware/requirePermission.js';
import { PERMISSIONS } from '../../shared/permissions/permissions.js';
import {
  createFaq,
  deleteFaq,
  deleteVisitorQuestion,
  hideFaq,
  listFaqs,
  listFaqsAdmin,
  listVisitorQuestions,
  createVisitorQuestion,
  updateFaq,
} from '../../database/repositories/faqRepository.js';
import { parsePagination } from '../../database/repositories/pagination.js';
import { parseBody } from '../../shared/validation/parseBody.js';
import { visitorQuestionSchema } from './faqs.schemas.js';
import { AppError } from '../../shared/errors/AppError.js';
import { z } from 'zod';

const router = Router();

function setCacheHeader(res: Response): void {
  res.setHeader('Cache-Control', 'public, max-age=60');
}

function parseFaqBody(body: unknown): {
  topic: string;
  question: string;
  record: Record<string, unknown>;
} {
  const parsed = z.object({ content: z.any() }).passthrough().parse(body);
  const content = parsed.content && typeof parsed.content === 'object' ? parsed.content : {};
  const { topic, question, answer, isActive, ...rest } = content as Record<string, unknown>;
  if (typeof topic !== 'string' || typeof question !== 'string') {
    throw new AppError('A FAQ topic and question are required.', 400, 'FAQ_KEY_REQUIRED');
  }
  if (typeof answer !== 'string') {
    throw new AppError('A FAQ answer is required.', 400, 'FAQ_ANSWER_REQUIRED');
  }
  return { topic, question, record: { answer, isActive, ...rest } };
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
    res.json(await listVisitorQuestions(parsePagination(req.query)));
  },
);

router.post(
  '/admin',
  requireAuth,
  requirePermission(PERMISSIONS.FAQS_QUESTIONS_CREATE),
  async (req, res) => {
    const { topic, question, record } = parseFaqBody(req.body);
    const created = await createFaq({ topic, question, ...record });
    if (!created)
      throw new AppError('A FAQ with this topic and question already exists.', 409, 'FAQ_TAKEN');
    res.status(201).json({ ok: true });
  },
);

router.put(
  '/admin',
  requireAuth,
  requirePermission(PERMISSIONS.FAQS_QUESTIONS_EDIT),
  async (req, res) => {
    const { topic, question, record } = parseFaqBody(req.body);
    const updated = await updateFaq({ topic, question, ...record });
    if (!updated) throw new AppError('FAQ not found.', 404, 'FAQ_NOT_FOUND');
    res.json({ ok: true });
  },
);

router.patch(
  '/admin',
  requireAuth,
  requirePermission(PERMISSIONS.FAQS_QUESTIONS_HIDE),
  async (req, res) => {
    const parsed = z.object({ content: z.any() }).passthrough().parse(req.body);
    const content = parsed.content && typeof parsed.content === 'object' ? parsed.content : {};
    const { topic, question } = content as { topic?: string; question?: string };
    if (typeof topic !== 'string' || typeof question !== 'string') {
      throw new AppError('A FAQ topic and question are required.', 400, 'FAQ_KEY_REQUIRED');
    }
    const hidden = await hideFaq({ topic, question });
    if (!hidden) throw new AppError('FAQ not found.', 404, 'FAQ_NOT_FOUND');
    res.json({ ok: true, hidden: true });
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
