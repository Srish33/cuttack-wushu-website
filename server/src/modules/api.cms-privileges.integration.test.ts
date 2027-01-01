import bcrypt from 'bcryptjs';
import { MongoMemoryServer } from 'mongodb-memory-server';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createApp } from '../app.js';
import { connectDB, disconnectDB } from '../database/connection/connectDB.js';
import { upsertAdminByEmail } from '../database/repositories/adminAuthRepository.js';
import { seedDatabase } from '../database/seed/seed.js';
import { PERMISSIONS } from '../shared/permissions/permissions.js';

const app = createApp({ clientOrigin: 'http://localhost:5173' });

const ADMIN_EMAIL = 'cms.admin@cdwa-test.org';
const ADMIN_PASSWORD = 'CmsAdminPassword!2027';
const LIMITED_EMAIL = 'limited.cms@cdwa-test.org';
const LIMITED_PASSWORD = 'LimitedCmsPassword!2027';
const EDIT_ONLY_EMAIL = 'edit-only.cms@cdwa-test.org';
const EDIT_ONLY_PASSWORD = 'EditOnlyPassword!2027';
const CREATE_ONLY_EMAIL = 'create-only.cms@cdwa-test.org';
const CREATE_ONLY_PASSWORD = 'CreateOnlyPassword!2027';

function extractCookie(setCookieHeader: string[] | string | undefined): string {
  const headers = Array.isArray(setCookieHeader)
    ? setCookieHeader
    : setCookieHeader
      ? [setCookieHeader]
      : [];
  const match = headers.find((header) => header.startsWith('cdwa_admin_session='));
  return match ? (match.split(';')[0] ?? '') : '';
}

async function login(email: string, password: string): Promise<string> {
  const response = await request(app).post('/api/v1/auth/login').send({ email, password });
  expect(response.status).toBe(200);
  return extractCookie(response.headers['set-cookie']);
}

describe('CMS CRUD separation and privilege boundaries (integration)', () => {
  let mongod: MongoMemoryServer;
  let adminCookie: string;
  let editOnlyCookie: string;
  let createOnlyCookie: string;

  beforeAll(async () => {
    mongod = await MongoMemoryServer.create();
    await connectDB(mongod.getUri());
    await seedDatabase();

    const adminHash = await bcrypt.hash(ADMIN_PASSWORD, 10);
    await upsertAdminByEmail({
      fullName: 'CMS Admin',
      email: ADMIN_EMAIL,
      passwordHash: adminHash,
      permissions: Object.values(PERMISSIONS),
      isActive: true,
    });

    const limitedHash = await bcrypt.hash(LIMITED_PASSWORD, 10);
    await upsertAdminByEmail({
      fullName: 'Limited CMS Admin',
      email: LIMITED_EMAIL,
      passwordHash: limitedHash,
      permissions: [
        PERMISSIONS.NEWS_ARTICLES_VIEW,
        PERMISSIONS.ACHIEVEMENTS_RECORDS_VIEW,
        PERMISSIONS.EVENTS_RECORDS_VIEW,
        PERMISSIONS.GALLERY_ALBUMS_VIEW,
        PERMISSIONS.FAQS_QUESTIONS_VIEW,
      ],
      isActive: true,
    });

    const editOnlyHash = await bcrypt.hash(EDIT_ONLY_PASSWORD, 10);
    await upsertAdminByEmail({
      fullName: 'News Edit Only',
      email: EDIT_ONLY_EMAIL,
      passwordHash: editOnlyHash,
      permissions: [PERMISSIONS.NEWS_ARTICLES_VIEW, PERMISSIONS.NEWS_ARTICLES_EDIT],
      isActive: true,
    });

    const createOnlyHash = await bcrypt.hash(CREATE_ONLY_PASSWORD, 10);
    await upsertAdminByEmail({
      fullName: 'News Create Only',
      email: CREATE_ONLY_EMAIL,
      passwordHash: createOnlyHash,
      permissions: [PERMISSIONS.NEWS_ARTICLES_CREATE],
      isActive: true,
    });

    adminCookie = await login(ADMIN_EMAIL, ADMIN_PASSWORD);
    editOnlyCookie = await login(EDIT_ONLY_EMAIL, EDIT_ONLY_PASSWORD);
    createOnlyCookie = await login(CREATE_ONLY_EMAIL, CREATE_ONLY_PASSWORD);
  }, 120000);

  afterAll(async () => {
    await disconnectDB();
    await mongod.stop();
  });

  describe('FAQs', () => {
    it('creates, updates, hides, and deletes FAQs visible on public GET endpoint', async () => {
      const createRes = await request(app)
        .post('/api/v1/faqs/admin')
        .set('Cookie', adminCookie)
        .send({ content: { topic: 'CMS Test', question: 'CMS question?', answer: 'CMS answer.' } });
      expect(createRes.status).toBe(201);

      const publicRes = await request(app).get('/api/v1/faqs');
      expect(publicRes.status).toBe(200);
      const found = publicRes.body.find(
        (f: { topic: string; question: string }) =>
          f.topic === 'CMS Test' && f.question === 'CMS question?',
      );
      expect(found).toBeDefined();

      const updateRes = await request(app)
        .put('/api/v1/faqs/admin')
        .set('Cookie', adminCookie)
        .send({
          content: { topic: 'CMS Test', question: 'CMS question?', answer: 'Updated answer.' },
        });
      expect(updateRes.status).toBe(200);

      const hidden = await request(app)
        .patch('/api/v1/faqs/admin')
        .set('Cookie', adminCookie)
        .send({ content: { topic: 'CMS Test', question: 'CMS question?' } });
      expect(hidden.status).toBe(200);

      const hiddenRes = await request(app).get('/api/v1/faqs');
      expect(
        hiddenRes.body.find(
          (f: { topic: string; question: string }) =>
            f.topic === 'CMS Test' && f.question === 'CMS question?',
        ),
      ).toBeUndefined();

      const deleted = await request(app)
        .delete('/api/v1/faqs/admin')
        .set('Cookie', adminCookie)
        .send({ topic: 'CMS Test', question: 'CMS question?' });
      expect(deleted.status).toBe(200);

      const goneRes = await request(app).get('/api/v1/faqs');
      expect(goneRes.status).toBe(200);
      const stillThere = goneRes.body.find(
        (f: { topic: string; question: string }) =>
          f.topic === 'CMS Test' && f.question === 'CMS question?',
      );
      expect(stillThere).toBeUndefined();
    });

    it('rejects updating a missing FAQ with 404 and creating a duplicate with 409', async () => {
      const missing = await request(app)
        .put('/api/v1/faqs/admin')
        .set('Cookie', adminCookie)
        .send({ content: { topic: 'Missing', question: 'Missing question?', answer: 'Answer.' } });
      expect(missing.status).toBe(404);
      expect(missing.body.error.code).toBe('FAQ_NOT_FOUND');

      const create = await request(app)
        .post('/api/v1/faqs/admin')
        .set('Cookie', adminCookie)
        .send({
          content: { topic: 'Duplicate', question: 'Duplicate question?', answer: 'Answer.' },
        });
      expect(create.status).toBe(201);

      const duplicate = await request(app)
        .post('/api/v1/faqs/admin')
        .set('Cookie', adminCookie)
        .send({
          content: { topic: 'Duplicate', question: 'Duplicate question?', answer: 'Answer.' },
        });
      expect(duplicate.status).toBe(409);
      expect(duplicate.body.error.code).toBe('FAQ_TAKEN');

      await request(app)
        .delete('/api/v1/faqs/admin')
        .set('Cookie', adminCookie)
        .send({ topic: 'Duplicate', question: 'Duplicate question?' });
    });
  });

  describe('CRUD separation and privilege boundaries', () => {
    it('allows edit-only to update but not create, hide, or delete', async () => {
      const slug = 'edit-only-target';
      const created = await request(app)
        .post('/api/v1/news')
        .set('Cookie', adminCookie)
        .send({ slug, content: { title: 'Edit Only Target' } });
      expect(created.status).toBe(201);

      const update = await request(app)
        .put(`/api/v1/news/${slug}`)
        .set('Cookie', editOnlyCookie)
        .send({ slug, content: { title: 'Edit Only Update' } });
      expect(update.status).toBe(200);

      const create = await request(app)
        .post('/api/v1/news')
        .set('Cookie', editOnlyCookie)
        .send({ slug: 'edit-only-new', content: { title: 'New' } });
      expect(create.status).toBe(403);

      const hide = await request(app).patch(`/api/v1/news/${slug}`).set('Cookie', editOnlyCookie);
      expect(hide.status).toBe(403);

      const del = await request(app).delete(`/api/v1/news/${slug}`).set('Cookie', editOnlyCookie);
      expect(del.status).toBe(403);

      await request(app).delete(`/api/v1/news/${slug}`).set('Cookie', adminCookie);
    });

    it('allows create-only to create but not update, hide, or delete', async () => {
      const create = await request(app)
        .post('/api/v1/news')
        .set('Cookie', createOnlyCookie)
        .send({ slug: 'create-only-new', content: { title: 'New' } });
      expect(create.status).toBe(201);

      const update = await request(app)
        .put('/api/v1/news/create-only-new')
        .set('Cookie', createOnlyCookie)
        .send({ slug: 'create-only-new', content: { title: 'Forbidden' } });
      expect(update.status).toBe(403);

      const hide = await request(app)
        .patch('/api/v1/news/create-only-new')
        .set('Cookie', createOnlyCookie);
      expect(hide.status).toBe(403);

      const del = await request(app)
        .delete('/api/v1/news/create-only-new')
        .set('Cookie', createOnlyCookie);
      expect(del.status).toBe(403);

      await request(app).delete('/api/v1/news/create-only-new').set('Cookie', adminCookie);
    });
  });
});
