import { Router } from 'express';
import { requireAuth } from '../../shared/middleware/requireAuth.js';
import { requirePermission } from '../../shared/middleware/requirePermission.js';
import { PERMISSIONS } from '../../shared/permissions/permissions.js';
import { parseBody } from '../../shared/validation/parseBody.js';
import { persistImageUpload } from '../../services/media/mediaService.js';
import { recordMediaConsent } from '../../database/repositories/mediaConsentRepository.js';
import { uploadImageSchema, recordConsentSchema } from '../../services/media/media.schemas.js';

const router = Router();

router.post(
  '/upload',
  requireAuth,
  requirePermission(PERMISSIONS.GALLERY_ALBUM_MEDIA_CREATE),
  async (req, res) => {
    const { image, category } = parseBody(uploadImageSchema, req.body);
    const result = await persistImageUpload({ dataUrl: image, category });
    res.status(200).json({ ok: true, ...result });
  },
);

router.post(
  '/consent',
  requireAuth,
  requirePermission(PERMISSIONS.GALLERY_ALBUM_MEDIA_CREATE),
  async (req, res) => {
    const values = parseBody(recordConsentSchema, req.body);
    const record = await recordMediaConsent({
      fullName: values.fullName,
      email: values.email ?? null,
      purpose: values.purpose,
      imagePath: values.imagePath,
      consentGranted: values.consentGranted,
      ipAddress: req.ip,
      userAgent: req.get('user-agent') ?? undefined,
    });
    res.status(201).json({ ok: true, consentId: record.id });
  },
);

export default router;
