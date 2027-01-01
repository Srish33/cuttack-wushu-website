import { Router, type Request, type Response } from 'express';
import { requireAuth } from '../../shared/middleware/requireAuth.js';
import {
  PERMISSIONS,
  type PermissionIdentifier,
  hasPermission,
} from '../../shared/permissions/permissions.js';
import {
  getPageContent,
  upsertPageContent,
} from '../../database/repositories/pageContentRepository.js';
import { NotFoundError, ForbiddenError } from '../../shared/errors/AppError.js';
import { writeActivityLog } from '../../database/repositories/administrationRepository.js';
import { z } from 'zod';

export const CONTENT_KEYS = [
  'home',
  'about',
  'contact',
  'gallery',
  'dojosPage',
  'achievementsPage',
  'newsPage',
  'eventsPage',
  'faqsIntro',
  'detailIntros',
  'dojoEnquiry',
  'siteIdentity',
  'footer',
] as const;

export type ContentKey = (typeof CONTENT_KEYS)[number];

const router = Router();

function setCacheHeader(res: Response): void {
  res.setHeader('Cache-Control', 'public, max-age=60');
}

router.get('/:key', async (req, res) => {
  const key = req.params.key;
  if (!(CONTENT_KEYS as readonly string[]).includes(key ?? '')) {
    throw new NotFoundError(`Unknown content key: ${key}`);
  }
  const content = await getPageContent(key as ContentKey);
  if (content === null) {
    throw new NotFoundError(`Content not found: ${key}`);
  }
  setCacheHeader(res);
  res.json(content);
});

router.put('/:key', requireAuth, async (req, res, next) => {
  const key = req.params.key;
  if (!(CONTENT_KEYS as readonly string[]).includes(key ?? '')) {
    throw new NotFoundError(`Unknown content key: ${key}`);
  }
  const permission = permissionForKey(key as ContentKey);
  if (!hasPermission(req.auth!.admin.permissions, permission)) {
    return next(new ForbiddenError('Insufficient permissions to update this content.'));
  }
  try {
    await handleContentUpdate(req, res, key as ContentKey);
  } catch (error) {
    next(error);
  }
});

function permissionForKey(key: ContentKey): PermissionIdentifier {
  switch (key) {
    case 'about':
      return PERMISSIONS.ABOUT_ASSOCIATION_EDIT;
    case 'contact':
      return PERMISSIONS.CONTACT_INFORMATION_EDIT;
    case 'gallery':
      return PERMISSIONS.GALLERY_ALBUMS_EDIT;
    case 'dojosPage':
      return PERMISSIONS.DOJOS_DIRECTORY_VIEW;
    case 'achievementsPage':
      return PERMISSIONS.ACHIEVEMENTS_RECORDS_VIEW;
    case 'newsPage':
      return PERMISSIONS.NEWS_ARTICLES_VIEW;
    case 'eventsPage':
      return PERMISSIONS.EVENTS_RECORDS_VIEW;
    case 'faqsIntro':
      return PERMISSIONS.FAQS_QUESTIONS_VIEW;
    case 'detailIntros':
      return PERMISSIONS.GLOBAL_ASSOCIATION_IDENTITY_EDIT;
    case 'dojoEnquiry':
      return PERMISSIONS.CONTACT_ENQUIRIES_VIEW;
    default:
      return PERMISSIONS.HOME_HERO_EDIT;
  }
}

async function handleContentUpdate(req: Request, res: Response, key: ContentKey): Promise<void> {
  const bodySchema = z.object({ content: z.unknown() });
  const { content } = bodySchema.parse(req.body);
  await upsertPageContent(key, content);
  await writeActivityLog({
    actorAdminId: req.auth?.admin.id ?? null,
    actorName: req.auth?.admin.fullName ?? 'Unknown admin',
    action: 'CONTENT_UPDATED',
    targetType: 'page_content',
    targetId: key,
  });
  res.json({ ok: true });
}

export default router;
