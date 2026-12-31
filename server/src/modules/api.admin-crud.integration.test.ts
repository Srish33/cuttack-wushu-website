import bcrypt from 'bcryptjs';
import { MongoMemoryServer } from 'mongodb-memory-server';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createApp } from '../app.js';
import { env } from '../config/env.js';
import { connectDB, disconnectDB } from '../database/connection/connectDB.js';
import { upsertAdminByEmail } from '../database/repositories/adminAuthRepository.js';
import { seedDatabase } from '../database/seed/seed.js';
import { PERMISSIONS } from '../shared/permissions/permissions.js';

const app = createApp({ clientOrigin: 'http://localhost:5173' });

const FULL_ADMIN_EMAIL = 'full.admin@cdwa-test.org';
const FULL_ADMIN_PASSWORD = 'FullAdminPassword!2027';
const LIMITED_ADMIN_EMAIL = 'limited.admin@cdwa-test.org';
const LIMITED_ADMIN_PASSWORD = 'LimitedAdminPassword!2027';

function extractCookie(setCookieHeader: string[] | string | undefined): string {
  const headers = Array.isArray(setCookieHeader)
    ? setCookieHeader
    : setCookieHeader
      ? [setCookieHeader]
      : [];
  const match = headers.find((header) => header.startsWith(`${env.SESSION_COOKIE_NAME}=`));
  return match ? (match.split(';')[0] ?? '') : '';
}

async function login(email: string, password: string): Promise<string> {
  const response = await request(app).post('/api/v1/auth/login').send({ email, password });
  expect(response.status).toBe(200);
  return extractCookie(response.headers['set-cookie']);
}

describe('Admin CMS write routes (integration)', () => {
  let mongod: MongoMemoryServer;
  let fullCookie: string;
  let limitedCookie: string;

  beforeAll(async () => {
    mongod = await MongoMemoryServer.create();
    await connectDB(mongod.getUri());
    await seedDatabase();

    const fullPasswordHash = await bcrypt.hash(FULL_ADMIN_PASSWORD, 10);
    await upsertAdminByEmail({
      fullName: 'Full Admin',
      email: FULL_ADMIN_EMAIL,
      passwordHash: fullPasswordHash,
      permissions: Object.values(PERMISSIONS),
      isActive: true,
    });

    const limitedPasswordHash = await bcrypt.hash(LIMITED_ADMIN_PASSWORD, 10);
    await upsertAdminByEmail({
      fullName: 'Limited Admin',
      email: LIMITED_ADMIN_EMAIL,
      passwordHash: limitedPasswordHash,
      permissions: [PERMISSIONS.NEWS_ARTICLES_VIEW],
      isActive: true,
    });

    fullCookie = await login(FULL_ADMIN_EMAIL, FULL_ADMIN_PASSWORD);
    limitedCookie = await login(LIMITED_ADMIN_EMAIL, LIMITED_ADMIN_PASSWORD);
  }, 120000);

  afterAll(async () => {
    await disconnectDB();
    await mongod.stop();
  });

  it('requires authentication to update content', async () => {
    const response = await request(app)
      .put('/api/v1/content/home')
      .send({ content: { hero: { title: 'Unauthorized' } } });

    expect(response.status).toBe(401);
  });

  it('gives the limited admin only its granted permissions', async () => {
    const response = await request(app).get('/api/v1/auth/me').set('Cookie', limitedCookie);

    expect(response.status).toBe(200);
    expect(response.body.user.permissions).toEqual([PERMISSIONS.NEWS_ARTICLES_VIEW]);
  });

  it('forbids content updates without the edit permission', async () => {
    const response = await request(app)
      .put('/api/v1/content/home')
      .set('Cookie', limitedCookie)
      .send({ content: { hero: { title: 'Forbidden' } } });

    expect(response.status).toBe(403);
    expect(response.body.error.code).toBe('FORBIDDEN');
  });

  it('persists content updates that the public API returns', async () => {
    const response = await request(app)
      .put('/api/v1/content/home')
      .set('Cookie', fullCookie)
      .send({
        content: {
          hero: {
            title: 'Updated Hero',
            description: 'Updated description.',
            image: '/assets/images/home.webp',
          },
        },
      });

    expect(response.status).toBe(200);

    const publicResponse = await request(app).get('/api/v1/content/home');
    expect(publicResponse.status).toBe(200);
    expect(publicResponse.body.hero.title).toBe('Updated Hero');
  });

  it('updates and deletes dojos with the right permissions', async () => {
    const list = await request(app).get('/api/v1/dojos');
    const slug = list.body[0].slug as string;

    const forbidden = await request(app)
      .delete(`/api/v1/dojos/${slug}`)
      .set('Cookie', limitedCookie);
    expect(forbidden.status).toBe(403);

    const update = await request(app)
      .put(`/api/v1/dojos/${slug}`)
      .set('Cookie', fullCookie)
      .send({ slug, content: { name: 'Updated Dojo' } });
    expect(update.status).toBe(200);

    const fetched = await request(app).get(`/api/v1/dojos/${slug}`);
    expect(fetched.status).toBe(200);
    expect(fetched.body.name).toBe('Updated Dojo');

    const removed = await request(app).delete(`/api/v1/dojos/${slug}`).set('Cookie', fullCookie);
    expect(removed.status).toBe(200);

    const gone = await request(app).get(`/api/v1/dojos/${slug}`);
    expect(gone.status).toBe(404);
  });
});
