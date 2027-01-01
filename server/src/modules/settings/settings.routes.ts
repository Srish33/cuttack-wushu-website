import { Router } from 'express';
import { requireAuth } from '../../shared/middleware/requireAuth.js';
import { requirePermission } from '../../shared/middleware/requirePermission.js';
import { PERMISSIONS } from '../../shared/permissions/permissions.js';
import { parseBody } from '../../shared/validation/parseBody.js';
import { writeActivityLog } from '../../database/repositories/administrationRepository.js';
import {
  isRegistrationAllowed,
  setRegistrationAllowed,
} from '../../services/settings/settingsService.js';
import { registrationSettingSchema } from '../../services/settings/settings.schemas.js';

const router = Router();

router.get('/registration', async (_req, res) => {
  const allowed = await isRegistrationAllowed();
  res.json({ allowed });
});

router.put(
  '/registration',
  requireAuth,
  requirePermission(PERMISSIONS.GLOBAL_ASSOCIATION_IDENTITY_EDIT),
  async (req, res) => {
    const { allowed } = parseBody(registrationSettingSchema, req.body);
    await setRegistrationAllowed(allowed, req.auth?.admin.id);
    await writeActivityLog({
      actorAdminId: req.auth?.admin.id ?? null,
      actorName: req.auth?.admin.fullName ?? 'Unknown admin',
      action: 'SETTING_UPDATED',
      targetType: 'setting',
      targetId: 'registration',
      details: { allowed },
    });
    res.json({ allowed });
  },
);

export default router;
