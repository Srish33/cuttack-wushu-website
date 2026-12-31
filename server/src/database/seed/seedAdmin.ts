import bcrypt from 'bcryptjs';
import { env } from '../../config/env.js';
import { connectDB, disconnectDB } from '../connection/connectDB.js';
import { upsertAdminByEmail } from '../repositories/adminAuthRepository.js';
import { PERMISSIONS } from '../../shared/permissions/permissions.js';
import { BCRYPT_SALT_ROUNDS } from '../../modules/authentication/auth.service.js';

/**
 * CLI helper for bootstrapping a local Association Admin account without
 * committing credentials. Usage:
 *   ADMIN_NAME="..." ADMIN_EMAIL="..." ADMIN_PASSWORD="..." npm run seed:admin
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
    const admin = await upsertAdminByEmail({
      fullName,
      email,
      passwordHash,
      permissions: Object.values(PERMISSIONS),
      isActive: true,
    });
    console.log(
      `Association Admin ready: ${admin.email} (${admin.permissions.length} permissions)`,
    );
  } finally {
    await disconnectDB();
  }
}

run().catch((err: unknown) => {
  console.error('Admin seed failed:', err instanceof Error ? err.message : err);
  process.exit(1);
});
