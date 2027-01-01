import bcrypt from 'bcryptjs';
import { env } from '../../config/env.js';
import { connectDB, disconnectDB } from '../connection/connectDB.js';
import { upsertAdminByEmail } from '../repositories/adminAuthRepository.js';
import {
  countPlatformAdmins,
  findPlatformAdminByEmail,
} from '../repositories/registrationRepository.js';
import { PERMISSIONS } from '../../shared/permissions/permissions.js';
import { BCRYPT_SALT_ROUNDS } from '../../modules/authentication/auth.service.js';

/**
 * CLI helper for bootstrapping the initial Platform Administrator without
 * committing credentials. Usage:
 *   ADMIN_NAME="..." ADMIN_EMAIL="..." ADMIN_PASSWORD="..." npm run seed:admin
 *
 * A second Platform Administrator is refused unless
 * SEED_FORCE_PLATFORM_ADMIN=true and the target email already belongs to a
 * Platform Administrator (this resets the seeded account, it does not create a
 * new one).
 */
async function run(): Promise<void> {
  const fullName = process.env.ADMIN_NAME?.trim();
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;

  if (!fullName || !email || !password) {
    throw new Error('Set ADMIN_NAME, ADMIN_EMAIL, and ADMIN_PASSWORD before running seed:admin.');
  }
  if (password.length < 12) {
    throw new Error('ADMIN_PASSWORD must be at least 12 characters long.');
  }

  const passwordHash = await bcrypt.hash(password, BCRYPT_SALT_ROUNDS);
  await connectDB(env.MONGODB_URI, env.DNS_SERVERS);
  try {
    const existingPlatformAdmins = await countPlatformAdmins();
    const force = process.env.SEED_FORCE_PLATFORM_ADMIN === 'true';

    if (existingPlatformAdmins > 0) {
      if (!force) {
        throw new Error(
          'A Platform Administrator already exists. Refusing to create another. Use SEED_FORCE_PLATFORM_ADMIN=true only to reset the seeded account.',
        );
      }
      const existing = await findPlatformAdminByEmail(email);
      if (!existing) {
        throw new Error(
          'SEED_FORCE_PLATFORM_ADMIN=true requires the target email to already belong to a Platform Administrator.',
        );
      }
      const admin = await upsertAdminByEmail({
        fullName,
        email,
        passwordHash,
        permissions: Object.values(PERMISSIONS),
        isActive: true,
      });
      console.log(
        `Platform Administrator reset: ${admin.email} (${admin.permissions.length} permissions)`,
      );
      return;
    }

    const admin = await upsertAdminByEmail({
      fullName,
      email,
      passwordHash,
      permissions: Object.values(PERMISSIONS),
      isActive: true,
    });
    console.log(
      `Platform Administrator ready: ${admin.email} (${admin.permissions.length} permissions)`,
    );
  } finally {
    await disconnectDB();
  }
}

run().catch((err: unknown) => {
  console.error('Admin seed failed:', err instanceof Error ? err.message : err);
  process.exit(1);
});
