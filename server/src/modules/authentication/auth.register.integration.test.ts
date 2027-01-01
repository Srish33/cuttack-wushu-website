import bcrypt from 'bcryptjs';
import { MongoMemoryServer } from 'mongodb-memory-server';
import request from 'supertest';
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { createApp } from '../../app.js';
import { env } from '../../config/env.js';
import { connectDB, disconnectDB } from '../../database/connection/connectDB.js';
import { AdminUserModel } from '../../database/models/AdminUser.js';
import { AuthAuditLogModel } from '../../database/models/AuthAuditLog.js';
import { upsertAdminByEmail } from '../../database/repositories/adminAuthRepository.js';
import { PERMISSIONS } from '../../shared/permissions/permissions.js';
import { registerRateLimiter } from './auth.routes.js';

const app = createApp({ clientOrigin: 'http://localhost:5173' });

const ADMIN_EMAIL = 'admin@cdwa-test.org';
const ADMIN_PASSWORD = 'StrongTestPassword!2026';

describe('Admin registration (integration)', () => {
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
    registerRateLimiter.reset();
    env.REGISTER_ALLOWED = false;

    await AdminUserModel.deleteMany({});
    await AuthAuditLogModel.deleteMany({});

    const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 10);
    await upsertAdminByEmail({
      fullName: 'CDWA Test Admin',
      email: ADMIN_EMAIL,
      passwordHash,
      permissions: [PERMISSIONS.NEWS_ARTICLES_VIEW, PERMISSIONS.NEWS_ARTICLES_CREATE],
      isActive: true,
    });
  });

  afterEach(() => {
    env.REGISTER_ALLOWED = false;
  });

  it('rejects registration with 403 when REGISTER_ALLOWED is false', async () => {
    env.REGISTER_ALLOWED = false;
    const res = await request(app).post('/api/v1/auth/register').send({
      fullName: 'Blocked Admin',
      email: 'blocked@cdwa-test.org',
      password: 'BlockedPassword!2027',
    });
    expect(res.status).toBe(403);
    expect(res.body.error.code).toBe('REGISTRATION_DISABLED');
    expect(await AdminUserModel.findOne({ email: 'blocked@cdwa-test.org' })).toBeNull();
  });

  it('rejects duplicate registration with 409 and keeps the existing password', async () => {
    env.REGISTER_ALLOWED = true;
    const duplicate = await request(app).post('/api/v1/auth/register').send({
      fullName: 'Impostor',
      email: ADMIN_EMAIL,
      password: 'AttackerPassword!2027',
    });
    expect(duplicate.status).toBe(409);
    expect(duplicate.body.error.code).toBe('EMAIL_TAKEN');

    const oldLogin = await request(app)
      .post('/api/v1/auth/login')
      .send({ email: ADMIN_EMAIL, password: ADMIN_PASSWORD });
    expect(oldLogin.status).toBe(200);

    const newLogin = await request(app)
      .post('/api/v1/auth/login')
      .send({ email: ADMIN_EMAIL, password: 'AttackerPassword!2027' });
    expect(newLogin.status).toBe(401);
  });

  it('registers a new admin as pending without permissions when enabled', async () => {
    env.REGISTER_ALLOWED = true;
    const email = 'new.admin@cdwa-test.org';
    const password = 'NewAdminPassword!2027';
    const res = await request(app)
      .post('/api/v1/auth/register')
      .send({ fullName: 'New Admin', email, password });

    expect(res.status).toBe(201);
    expect(res.body.admin.email).toBe(email);
    expect(res.body.admin.permissions).toEqual([]);
    expect(res.body.admin.roleId).toBeNull();
    expect(res.body.admin.roleName).toBe('');
    expect(res.body.admin.registrationStatus).toBe('pending');

    const login = await request(app).post('/api/v1/auth/login').send({ email, password });
    expect(login.status).toBe(403);
    expect(login.body.error.code).toBe('ACCOUNT_PENDING_APPROVAL');

    expect(
      await AuthAuditLogModel.exists({ event: 'ADMIN_REGISTRATION_SUBMITTED' }),
    ).not.toBeNull();
  });
});
