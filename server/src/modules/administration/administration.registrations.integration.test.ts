import bcrypt from 'bcryptjs';
import { MongoMemoryServer } from 'mongodb-memory-server';
import request from 'supertest';
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { createApp } from '../../app.js';
import { env } from '../../config/env.js';
import { connectDB, disconnectDB } from '../../database/connection/connectDB.js';
import { AdminUserModel } from '../../database/models/AdminUser.js';
import { RoleModel } from '../../database/models/Role.js';
import { ActivityLogModel } from '../../database/models/ActivityLog.js';
import { AuthAuditLogModel } from '../../database/models/AuthAuditLog.js';
import { upsertAdminByEmail } from '../../database/repositories/adminAuthRepository.js';
import { PERMISSIONS } from '../../shared/permissions/permissions.js';
import { registerRateLimiter } from '../authentication/auth.routes.js';

const app = createApp({ clientOrigin: 'http://localhost:5173' });

const PLATFORM_EMAIL = 'platform.reg@cdwa-test.org';
const MEDIA_EMAIL = 'media.reg@cdwa-test.org';
const PASSWORD = 'StrongTestPassword!2026';
const NEW_PASSWORD = 'NewAdminPassword!2027';
const NEWS_PERMISSIONS = [PERMISSIONS.NEWS_ARTICLES_VIEW, PERMISSIONS.NEWS_ARTICLES_CREATE];

async function login(email: string): Promise<string> {
  const res = await request(app).post('/api/v1/auth/login').send({ email, password: PASSWORD });
  expect(res.status).toBe(200);
  const cookie = res.headers['set-cookie'] as string | string[];
  const raw = Array.isArray(cookie) ? cookie[0] : cookie;
  return (raw?.split(';')[0] ?? '') as string;
}

async function submitRegistration(email: string): Promise<string> {
  const res = await request(app)
    .post('/api/v1/auth/register')
    .send({ fullName: `Pending ${email}`, email, password: NEW_PASSWORD });
  expect(res.status).toBe(201);
  expect(res.body.admin.registrationStatus).toBe('pending');
  expect(res.body.admin.permissions).toEqual([]);
  return res.body.admin.id as string;
}

describe('Administrator registration approval (integration)', () => {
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
    env.REGISTER_ALLOWED = true;
    registerRateLimiter.reset();
    await AdminUserModel.deleteMany({});
    await RoleModel.deleteMany({});
    await ActivityLogModel.deleteMany({});
    await AuthAuditLogModel.deleteMany({});

    const passwordHash = await bcrypt.hash(PASSWORD, 10);
    await upsertAdminByEmail({
      fullName: 'Platform Admin',
      email: PLATFORM_EMAIL,
      passwordHash,
      permissions: Object.values(PERMISSIONS),
      isActive: true,
    });
    await upsertAdminByEmail({
      fullName: 'Media Manager',
      email: MEDIA_EMAIL,
      passwordHash,
      permissions: NEWS_PERMISSIONS,
      isActive: true,
    });
  });

  afterEach(() => {
    env.REGISTER_ALLOWED = false;
  });

  it('approves a pending registration, activates the account, and grants the role permissions', async () => {
    const id = await submitRegistration('pending.ok@cdwa-test.org');

    const pendingLogin = await request(app)
      .post('/api/v1/auth/login')
      .send({ email: 'pending.ok@cdwa-test.org', password: NEW_PASSWORD });
    expect(pendingLogin.status).toBe(403);
    expect(pendingLogin.body.error.code).toBe('ACCOUNT_PENDING_APPROVAL');

    const platformCookie = await login(PLATFORM_EMAIL);
    const list = await request(app)
      .post('/api/v1/admin/registrations')
      .set('Cookie', platformCookie);
    expect(list.status).toBe(200);
    expect(list.body.registrations).toEqual(
      expect.arrayContaining([expect.objectContaining({ id, email: 'pending.ok@cdwa-test.org' })]),
    );

    const role = await RoleModel.create({
      name: 'News Editor',
      description: 'Can create and edit news articles',
      status: 'active',
      isSystem: false,
      permissions: NEWS_PERMISSIONS,
    });

    const approve = await request(app)
      .post(`/api/v1/admin/registrations/${id}/approve`)
      .set('Cookie', platformCookie)
      .send({ roleId: String(role._id) });
    expect(approve.status).toBe(200);
    expect(approve.body.ok).toBe(true);

    const approvedLogin = await request(app)
      .post('/api/v1/auth/login')
      .send({ email: 'pending.ok@cdwa-test.org', password: NEW_PASSWORD });
    expect(approvedLogin.status).toBe(200);

    const cookie = approvedLogin.headers['set-cookie'] as string | string[];
    const raw = Array.isArray(cookie) ? cookie[0] : cookie;
    const me = await request(app)
      .get('/api/v1/auth/me')
      .set('Cookie', raw?.split(';')[0] ?? '');
    expect(me.status).toBe(200);
    expect(me.body.user.registrationStatus).toBe('approved');
    expect(me.body.user.roleName).toBe('News Editor');
    expect(me.body.user.permissions).toEqual(expect.arrayContaining(NEWS_PERMISSIONS));
  });

  it('rejects a pending registration and blocks login', async () => {
    const id = await submitRegistration('pending.reject@cdwa-test.org');
    const platformCookie = await login(PLATFORM_EMAIL);

    const reject = await request(app)
      .post(`/api/v1/admin/registrations/${id}/reject`)
      .set('Cookie', platformCookie)
      .send({ reason: 'Duplicate application' });
    expect(reject.status).toBe(200);

    const rejectedLogin = await request(app)
      .post('/api/v1/auth/login')
      .send({ email: 'pending.reject@cdwa-test.org', password: NEW_PASSWORD });
    expect(rejectedLogin.status).toBe(403);
    expect(rejectedLogin.body.error.code).toBe('ACCOUNT_REJECTED');

    const list = await request(app)
      .post('/api/v1/admin/registrations')
      .set('Cookie', platformCookie);
    expect(list.body.registrations).not.toEqual(
      expect.arrayContaining([expect.objectContaining({ id })]),
    );
  });

  it('blocks non-platform administrators from approving or rejecting', async () => {
    const id = await submitRegistration('pending.media@cdwa-test.org');
    const mediaCookie = await login(MEDIA_EMAIL);

    expect(
      (await request(app).post('/api/v1/admin/registrations').set('Cookie', mediaCookie)).status,
    ).toBe(403);
    expect(
      (
        await request(app)
          .post(`/api/v1/admin/registrations/${id}/approve`)
          .set('Cookie', mediaCookie)
          .send({ roleId: '000000000000000000000000' })
      ).status,
    ).toBe(403);
    expect(
      (
        await request(app)
          .post(`/api/v1/admin/registrations/${id}/reject`)
          .set('Cookie', mediaCookie)
          .send({ reason: 'nope' })
      ).status,
    ).toBe(403);
  });

  it('rejects approval with an inactive role with 400', async () => {
    const id = await submitRegistration('pending.inactive-role@cdwa-test.org');
    const platformCookie = await login(PLATFORM_EMAIL);
    const role = await RoleModel.create({
      name: 'Inactive Role',
      description: 'Disabled',
      status: 'hidden',
      isSystem: false,
      permissions: NEWS_PERMISSIONS,
    });

    const res = await request(app)
      .post(`/api/v1/admin/registrations/${id}/approve`)
      .set('Cookie', platformCookie)
      .send({ roleId: String(role._id) });
    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('ROLE_NOT_ACTIVE');
  });

  it('rejects duplicate approval with 409', async () => {
    const id = await submitRegistration('pending.duplicate@cdwa-test.org');
    const platformCookie = await login(PLATFORM_EMAIL);
    const role = await RoleModel.create({
      name: 'Duplicate Role',
      description: 'Duplicate',
      status: 'active',
      isSystem: false,
      permissions: NEWS_PERMISSIONS,
    });

    const first = await request(app)
      .post(`/api/v1/admin/registrations/${id}/approve`)
      .set('Cookie', platformCookie)
      .send({ roleId: String(role._id) });
    expect(first.status).toBe(200);

    const second = await request(app)
      .post(`/api/v1/admin/registrations/${id}/approve`)
      .set('Cookie', platformCookie)
      .send({ roleId: String(role._id) });
    expect(second.status).toBe(409);
    expect(second.body.error.code).toBe('REGISTRATION_ALREADY_PROCESSED');
  });
});
