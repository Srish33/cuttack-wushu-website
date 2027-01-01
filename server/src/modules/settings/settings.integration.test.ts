import bcrypt from 'bcryptjs';
import { MongoMemoryServer } from 'mongodb-memory-server';
import request from 'supertest';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { createApp } from '../../app.js';
import { env } from '../../config/env.js';
import { connectDB, disconnectDB } from '../../database/connection/connectDB.js';
import { AdminUserModel } from '../../database/models/AdminUser.js';
import { upsertAdminByEmail } from '../../database/repositories/adminAuthRepository.js';
import { PERMISSIONS } from '../../shared/permissions/permissions.js';

const app = createApp({ clientOrigin: 'http://localhost:5173' });

const ADMIN_EMAIL = 'settings.admin@cdwa-test.org';
const LIMITED_EMAIL = 'settings.limited@cdwa-test.org';
const CONTENT_ONLY_EMAIL = 'settings.content-only@cdwa-test.org';
const ADMIN_PASSWORD = 'StrongTestPassword!2026';

async function login(email: string): Promise<string> {
  const res = await request(app)
    .post('/api/v1/auth/login')
    .send({ email, password: ADMIN_PASSWORD });
  expect(res.status).toBe(200);
  const cookie = res.headers['set-cookie'] as string | string[];
  const raw = Array.isArray(cookie) ? cookie[0] : cookie;
  return (raw?.split(';')[0] ?? '') as string;
}

describe('Registration setting (integration)', () => {
  let mongod: MongoMemoryServer;

  beforeAll(async () => {
    mongod = await MongoMemoryServer.create();
    await connectDB(mongod.getUri());
  }, 120000);

  afterAll(async () => {
    await disconnectDB();
    await mongod.stop();
  });

  beforeEach(async () => {
    env.REGISTER_ALLOWED = false;
    await AdminUserModel.deleteMany({});

    const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 10);
    await upsertAdminByEmail({
      fullName: 'Settings Admin',
      email: ADMIN_EMAIL,
      passwordHash,
      permissions: Object.values(PERMISSIONS),
      isActive: true,
    });
    await upsertAdminByEmail({
      fullName: 'Limited Admin',
      email: LIMITED_EMAIL,
      passwordHash,
      permissions: [PERMISSIONS.NEWS_ARTICLES_VIEW],
      isActive: true,
    });
    await upsertAdminByEmail({
      fullName: 'Content Only Admin',
      email: CONTENT_ONLY_EMAIL,
      passwordHash,
      permissions: Object.values(PERMISSIONS).filter(
        (permission) => permission !== PERMISSIONS.GLOBAL_DROPDOWNS_DELETE,
      ),
      isActive: true,
    });
    await upsertAdminByEmail({
      fullName: 'Limited Admin',
      email: LIMITED_EMAIL,
      passwordHash,
      permissions: [PERMISSIONS.NEWS_ARTICLES_VIEW],
      isActive: true,
    });
  });

  it('returns the effective registration flag publicly', async () => {
    const res = await request(app).get('/api/v1/settings/registration');
    expect(res.status).toBe(200);
    expect(res.body.allowed).toBe(false);
  });

  it('rejects unauthenticated PUT with 401', async () => {
    const res = await request(app).put('/api/v1/settings/registration').send({ allowed: true });
    expect(res.status).toBe(401);
  });

  it('rejects PUT from a non-platform administrator with 403', async () => {
    const cookie = await login(LIMITED_EMAIL);
    const res = await request(app)
      .put('/api/v1/settings/registration')
      .set('Cookie', cookie)
      .send({ allowed: true });
    expect(res.status).toBe(403);
    expect(res.body.error.code).toBe('FORBIDDEN');
  });

  it('rejects a content-only administrator without every permission with 403', async () => {
    const cookie = await login(CONTENT_ONLY_EMAIL);
    const res = await request(app)
      .put('/api/v1/settings/registration')
      .set('Cookie', cookie)
      .send({ allowed: true });
    expect(res.status).toBe(403);
    expect(res.body.error.code).toBe('FORBIDDEN');
  });

  it('allows a platform administrator to enable registration, which then opens /auth/register', async () => {
    const cookie = await login(ADMIN_EMAIL);
    const put = await request(app)
      .put('/api/v1/settings/registration')
      .set('Cookie', cookie)
      .send({ allowed: true });
    expect(put.status).toBe(200);
    expect(put.body.allowed).toBe(true);

    const publicRes = await request(app).get('/api/v1/settings/registration');
    expect(publicRes.body.allowed).toBe(true);

    const register = await request(app).post('/api/v1/auth/register').send({
      fullName: 'New Admin',
      email: 'new@cdwa-test.org',
      password: 'NewAdminPassword!2027',
    });
    expect(register.status).toBe(201);
  });

  it('persists the setting and lets it override the environment flag', async () => {
    const cookie = await login(ADMIN_EMAIL);

    const disable = await request(app)
      .put('/api/v1/settings/registration')
      .set('Cookie', cookie)
      .send({ allowed: false });
    expect(disable.status).toBe(200);
    expect(disable.body.allowed).toBe(false);

    env.REGISTER_ALLOWED = true;
    const blocked = await request(app).post('/api/v1/auth/register').send({
      fullName: 'Blocked Admin',
      email: 'blocked@cdwa-test.org',
      password: 'BlockedPassword!2027',
    });
    expect(blocked.status).toBe(403);
    expect(blocked.body.error.code).toBe('REGISTRATION_DISABLED');
  });
});
