import bcrypt from 'bcryptjs';
import { MongoMemoryServer } from 'mongodb-memory-server';
import request from 'supertest';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { createApp } from '../../app.js';
import { connectDB, disconnectDB } from '../../database/connection/connectDB.js';
import { AdminUserModel } from '../../database/models/AdminUser.js';
import { RoleModel } from '../../database/models/Role.js';
import { ActivityLogModel } from '../../database/models/ActivityLog.js';
import {
  upsertAdminByEmail,
  createAdmin,
} from '../../database/repositories/adminAuthRepository.js';
import { PERMISSIONS } from '../../shared/permissions/permissions.js';

const app = createApp({ clientOrigin: 'http://localhost:5173' });

const PLATFORM_EMAIL = 'platform@cdwa-test.org';
const MEDIA_EMAIL = 'media@cdwa-test.org';
const PASSWORD = 'StrongTestPassword!2026';
const GALLERY_PERMISSIONS = [
  PERMISSIONS.GALLERY_ALBUMS_VIEW,
  PERMISSIONS.GALLERY_ALBUMS_CREATE,
  PERMISSIONS.GALLERY_ALBUMS_EDIT,
  PERMISSIONS.GALLERY_ALBUMS_HIDE,
  PERMISSIONS.GALLERY_ALBUMS_DELETE,
  PERMISSIONS.GALLERY_VIDEOS_VIEW,
  PERMISSIONS.GALLERY_VIDEOS_CREATE,
  PERMISSIONS.GALLERY_VIDEOS_EDIT,
  PERMISSIONS.GALLERY_VIDEOS_HIDE,
  PERMISSIONS.GALLERY_VIDEOS_DELETE,
];

async function login(email: string): Promise<string> {
  const res = await request(app).post('/api/v1/auth/login').send({ email, password: PASSWORD });
  expect(res.status).toBe(200);
  const cookie = res.headers['set-cookie'] as string | string[];
  const raw = Array.isArray(cookie) ? cookie[0] : cookie;
  return (raw?.split(';')[0] ?? '') as string;
}

describe('Role-based admin management (integration)', () => {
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
    await AdminUserModel.deleteMany({});
    await RoleModel.deleteMany({});
    await ActivityLogModel.deleteMany({});

    const passwordHash = await bcrypt.hash(PASSWORD, 10);
    await upsertAdminByEmail({
      fullName: 'Platform Admin',
      email: PLATFORM_EMAIL,
      passwordHash,
      permissions: Object.values(PERMISSIONS),
      isActive: true,
    });

    const role = await RoleModel.create({
      name: 'Media Manager',
      description: 'Gallery-only access',
      status: 'active',
      isSystem: false,
      permissions: GALLERY_PERMISSIONS,
    });
    await createAdmin({
      fullName: 'Media Manager Admin',
      email: MEDIA_EMAIL,
      passwordHash,
      permissions: GALLERY_PERMISSIONS,
      isActive: true,
    });
    // assign the role directly via a lightweight update to keep the test focused
    await AdminUserModel.updateOne(
      { email: MEDIA_EMAIL },
      { $set: { roleId: role._id, roleName: 'Media Manager' } },
    );
  });

  it('enforces 403 on management routes and exposes only gallery permissions', async () => {
    const mediaCookie = await login(MEDIA_EMAIL);
    const me = await request(app).get('/api/v1/auth/me').set('Cookie', mediaCookie);
    expect(me.status).toBe(200);
    expect(me.body.user.roleName).toBe('Media Manager');
    expect(me.body.user.permissions).toContain(PERMISSIONS.GALLERY_ALBUMS_VIEW);
    expect(me.body.user.permissions).not.toContain(PERMISSIONS.NEWS_ARTICLES_VIEW);

    expect((await request(app).get('/api/v1/admin/users').set('Cookie', mediaCookie)).status).toBe(
      403,
    );
    expect((await request(app).get('/api/v1/admin/roles').set('Cookie', mediaCookie)).status).toBe(
      403,
    );
    expect(
      (
        await request(app).post('/api/v1/admin/users').set('Cookie', mediaCookie).send({
          fullName: 'X',
          email: 'x@cdwa-test.org',
          password: 'AnotherStrongPassword!2027',
          roleId: null,
        })
      ).status,
    ).toBe(403);

    const dashboard = await request(app).get('/api/v1/admin/dashboard').set('Cookie', mediaCookie);
    expect(dashboard.status).toBe(200);
    expect(dashboard.body.kpis).toBeDefined();
  });

  it('lets a platform administrator list roles and users', async () => {
    const platformCookie = await login(PLATFORM_EMAIL);
    const roles = await request(app).get('/api/v1/admin/roles').set('Cookie', platformCookie);
    expect(roles.status).toBe(200);
    expect(roles.body.roles.some((r: { name: string }) => r.name === 'Media Manager')).toBe(true);

    const users = await request(app).get('/api/v1/admin/users').set('Cookie', platformCookie);
    expect(users.status).toBe(200);
    expect(users.body.total).toBe(2);
    expect(users.body.items.some((u: { email: string }) => u.email === MEDIA_EMAIL)).toBe(true);
  });

  it('creates a role and administrator through the API and records audit entries', async () => {
    const platformCookie = await login(PLATFORM_EMAIL);
    const roleRes = await request(app)
      .post('/api/v1/admin/roles')
      .set('Cookie', platformCookie)
      .send({
        name: 'Content Manager',
        description: 'News only',
        status: 'active',
        permissions: [PERMISSIONS.NEWS_ARTICLES_VIEW],
      });
    expect(roleRes.status).toBe(201);
    const roleId = roleRes.body._id ?? roleRes.body.id;

    const createRes = await request(app)
      .post('/api/v1/admin/users')
      .set('Cookie', platformCookie)
      .send({
        fullName: 'Content Manager',
        email: 'content@cdwa-test.org',
        password: PASSWORD,
        roleId,
        isActive: true,
      });
    expect(createRes.status).toBe(201);

    const logs = await request(app).get('/api/v1/admin/audit-logs').set('Cookie', platformCookie);
    expect(logs.status).toBe(200);
    expect(logs.body.items.some((i: { action: string }) => i.action === 'ROLE_CREATED')).toBe(true);
    expect(logs.body.items.some((i: { action: string }) => i.action === 'ADMIN_CREATED')).toBe(
      true,
    );
  });
});
