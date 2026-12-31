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

const ADMIN_EMAIL = 'cms.admin@cdwa-test.org';
const ADMIN_PASSWORD = 'CmsAdminPassword!2027';
const LIMITED_EMAIL = 'limited.cms@cdwa-test.org';
const LIMITED_PASSWORD = 'LimitedCmsPassword!2027';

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

async function getSlug(path: string, cookie: string): Promise<string> {
  const list = await request(app).get(path).set('Cookie', cookie);
  expect(list.status).toBe(200);
  return list.body[0].slug as string;
}

describe('CMS-to-public integration flows', () => {
  let mongod: MongoMemoryServer;
  let adminCookie: string;
  let limitedCookie: string;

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

    adminCookie = await login(ADMIN_EMAIL, ADMIN_PASSWORD);
    limitedCookie = await login(LIMITED_EMAIL, LIMITED_PASSWORD);
  }, 120000);

  afterAll(async () => {
    await disconnectDB();
    await mongod.stop();
  });

  describe('Home content', () => {
    it('persists content updates visible on the public GET endpoint', async () => {
      const res = await request(app)
        .put('/api/v1/content/home')
        .set('Cookie', adminCookie)
        .send({
          content: {
            hero: {
              title: 'CMS-to-Public Hero',
              description: 'Updated description.',
              image: '/assets/images/home.webp',
            },
          },
        });
      expect(res.status).toBe(200);

      const publicRes = await request(app).get('/api/v1/content/home');
      expect(publicRes.status).toBe(200);
      expect(publicRes.body.hero.title).toBe('CMS-to-Public Hero');
    });
  });

  describe('Dojos', () => {
    it('updates and deletes dojos visible on public GET endpoints', async () => {
      const slug = await getSlug('/api/v1/dojos', adminCookie);

      const updateRes = await request(app)
        .put(`/api/v1/dojos/${slug}`)
        .set('Cookie', adminCookie)
        .send({ slug, content: { name: 'Updated Dojo' } });
      expect(updateRes.status).toBe(200);

      const fetched = await request(app).get(`/api/v1/dojos/${slug}`);
      expect(fetched.status).toBe(200);
      expect(fetched.body.name).toBe('Updated Dojo');

      const deleted = await request(app).delete(`/api/v1/dojos/${slug}`).set('Cookie', adminCookie);
      expect(deleted.status).toBe(200);

      const gone = await request(app).get(`/api/v1/dojos/${slug}`);
      expect(gone.status).toBe(404);
    });

    it('rejects dojo updates and deletes without edit/delete permission', async () => {
      const slug = await getSlug('/api/v1/dojos', limitedCookie);

      const putRes = await request(app)
        .put(`/api/v1/dojos/${slug}`)
        .set('Cookie', limitedCookie)
        .send({ slug, content: { name: 'Forbidden' } });
      expect(putRes.status).toBe(403);
      expect(putRes.body.error.code).toBe('FORBIDDEN');

      const delRes = await request(app)
        .delete(`/api/v1/dojos/${slug}`)
        .set('Cookie', limitedCookie);
      expect(delRes.status).toBe(403);
      expect(delRes.body.error.code).toBe('FORBIDDEN');
    });
  });

  describe('Achievements', () => {
    it('updates and deletes achievements visible on public GET endpoints', async () => {
      const slug = await getSlug('/api/v1/achievements', adminCookie);

      const updateRes = await request(app)
        .put(`/api/v1/achievements/${slug}`)
        .set('Cookie', adminCookie)
        .send({ slug, content: { title: 'Updated Achievement' } });
      expect(updateRes.status).toBe(200);

      const fetched = await request(app).get(`/api/v1/achievements/${slug}`);
      expect(fetched.status).toBe(200);
      expect(fetched.body.title).toBe('Updated Achievement');

      const deleted = await request(app)
        .delete(`/api/v1/achievements/${slug}`)
        .set('Cookie', adminCookie);
      expect(deleted.status).toBe(200);

      const gone = await request(app).get(`/api/v1/achievements/${slug}`);
      expect(gone.status).toBe(404);
    });

    it('rejects achievement updates and deletes without edit/delete permission', async () => {
      const slug = await getSlug('/api/v1/achievements', limitedCookie);

      const putRes = await request(app)
        .put(`/api/v1/achievements/${slug}`)
        .set('Cookie', limitedCookie)
        .send({ slug, content: { title: 'Forbidden' } });
      expect(putRes.status).toBe(403);
      expect(putRes.body.error.code).toBe('FORBIDDEN');

      const delRes = await request(app)
        .delete(`/api/v1/achievements/${slug}`)
        .set('Cookie', limitedCookie);
      expect(delRes.status).toBe(403);
      expect(delRes.body.error.code).toBe('FORBIDDEN');
    });
  });

  describe('News articles', () => {
    it('updates and deletes news articles visible on public GET endpoints', async () => {
      const slug = await getSlug('/api/v1/news', adminCookie);

      const updateRes = await request(app)
        .put(`/api/v1/news/${slug}`)
        .set('Cookie', adminCookie)
        .send({ slug, content: { title: 'Updated News' } });
      expect(updateRes.status).toBe(200);

      const fetched = await request(app).get(`/api/v1/news/${slug}`);
      expect(fetched.status).toBe(200);
      expect(fetched.body.title).toBe('Updated News');

      const deleted = await request(app).delete(`/api/v1/news/${slug}`).set('Cookie', adminCookie);
      expect(deleted.status).toBe(200);

      const gone = await request(app).get(`/api/v1/news/${slug}`);
      expect(gone.status).toBe(404);
    });
  });

  describe('Announcements', () => {
    it('updates and deletes announcements visible on public GET endpoints', async () => {
      const list = await request(app).get('/api/v1/announcements').set('Cookie', adminCookie);
      expect(list.status).toBe(200);
      const referenceNo = list.body[0].referenceNo as string;

      const updateRes = await request(app)
        .put(`/api/v1/announcements/${encodeURIComponent(referenceNo)}`)
        .set('Cookie', adminCookie)
        .send({ referenceNo, content: { title: 'Updated Announcement' } });
      expect(updateRes.status).toBe(200);

      const publicList = await request(app).get('/api/v1/announcements');
      expect(publicList.status).toBe(200);
      const updated = publicList.body.find(
        (a: { referenceNo: string }) => a.referenceNo === referenceNo,
      );
      expect(updated.title).toBe('Updated Announcement');

      const deleted = await request(app)
        .delete(`/api/v1/announcements/${encodeURIComponent(referenceNo)}`)
        .set('Cookie', adminCookie);
      expect(deleted.status).toBe(200);

      const goneList = await request(app).get('/api/v1/announcements');
      expect(
        goneList.body.find((a: { referenceNo: string }) => a.referenceNo === referenceNo),
      ).toBeUndefined();
    });
  });

  describe('Events', () => {
    it('updates and deletes events visible on public GET endpoints', async () => {
      const slug = await getSlug('/api/v1/events', adminCookie);

      const updateRes = await request(app)
        .put(`/api/v1/events/${slug}`)
        .set('Cookie', adminCookie)
        .send({ slug, content: { title: 'Updated Event' } });
      expect(updateRes.status).toBe(200);

      const fetched = await request(app).get(`/api/v1/events/${slug}`);
      expect(fetched.status).toBe(200);
      expect(fetched.body.title).toBe('Updated Event');

      const deleted = await request(app)
        .delete(`/api/v1/events/${slug}`)
        .set('Cookie', adminCookie);
      expect(deleted.status).toBe(200);

      const gone = await request(app).get(`/api/v1/events/${slug}`);
      expect(gone.status).toBe(404);
    });
  });

  describe('Gallery albums', () => {
    it('updates and deletes gallery albums visible on public GET endpoints', async () => {
      const slug = await getSlug('/api/v1/gallery/albums', adminCookie);

      const updateRes = await request(app)
        .put(`/api/v1/gallery/albums/${slug}`)
        .set('Cookie', adminCookie)
        .send({ slug, content: { title: 'Updated Album' } });
      expect(updateRes.status).toBe(200);

      const fetched = await request(app).get(`/api/v1/gallery/albums/${slug}`);
      expect(fetched.status).toBe(200);
      expect(fetched.body.title).toBe('Updated Album');

      const deleted = await request(app)
        .delete(`/api/v1/gallery/albums/${slug}`)
        .set('Cookie', adminCookie);
      expect(deleted.status).toBe(200);

      const gone = await request(app).get(`/api/v1/gallery/albums/${slug}`);
      expect(gone.status).toBe(404);
    });

    it('rejects gallery album updates and deletes without edit/delete permission', async () => {
      // Create an album via full admin so one exists for the limited admin to attempt.
      const createRes = await request(app)
        .put('/api/v1/gallery/albums/limited-test-album')
        .set('Cookie', adminCookie)
        .send({ slug: 'limited-test-album', content: { title: 'Limited Test Album' } });
      expect(createRes.status).toBe(200);

      const putRes = await request(app)
        .put('/api/v1/gallery/albums/limited-test-album')
        .set('Cookie', limitedCookie)
        .send({ slug: 'limited-test-album', content: { title: 'Forbidden' } });
      expect(putRes.status).toBe(403);
      expect(putRes.body.error.code).toBe('FORBIDDEN');

      const delRes = await request(app)
        .delete('/api/v1/gallery/albums/limited-test-album')
        .set('Cookie', limitedCookie);
      expect(delRes.status).toBe(403);
      expect(delRes.body.error.code).toBe('FORBIDDEN');
    });
  });

  describe('Gallery videos', () => {
    it('updates and deletes gallery videos visible on public GET endpoints', async () => {
      const slug = await getSlug('/api/v1/gallery/videos', adminCookie);

      const updateRes = await request(app)
        .put(`/api/v1/gallery/videos/${slug}`)
        .set('Cookie', adminCookie)
        .send({ slug, content: { title: 'Updated Video' } });
      expect(updateRes.status).toBe(200);

      const fetched = await request(app).get(`/api/v1/gallery/videos/${slug}`);
      expect(fetched.status).toBe(200);
      expect(fetched.body.title).toBe('Updated Video');

      const deleted = await request(app)
        .delete(`/api/v1/gallery/videos/${slug}`)
        .set('Cookie', adminCookie);
      expect(deleted.status).toBe(200);

      const gone = await request(app).get(`/api/v1/gallery/videos/${slug}`);
      expect(gone.status).toBe(404);
    });
  });

  describe('FAQs', () => {
    it('upserts and deletes FAQs visible on public GET endpoint', async () => {
      const upsertRes = await request(app)
        .put('/api/v1/faqs/admin')
        .set('Cookie', adminCookie)
        .send({ content: { topic: 'CMS Test', question: 'CMS question?', answer: 'CMS answer.' } });
      expect(upsertRes.status).toBe(200);

      const publicRes = await request(app).get('/api/v1/faqs');
      expect(publicRes.status).toBe(200);
      const found = publicRes.body.find(
        (f: { topic: string; question: string }) =>
          f.topic === 'CMS Test' && f.question === 'CMS question?',
      );
      expect(found).toBeDefined();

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
  });
});
