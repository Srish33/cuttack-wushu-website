import bcrypt from 'bcryptjs';
import { mkdir, rm, access } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { MongoMemoryServer } from 'mongodb-memory-server';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createApp } from '../../app.js';
import { connectDB, disconnectDB } from '../../database/connection/connectDB.js';
import { upsertAdminByEmail } from '../../database/repositories/adminAuthRepository.js';
import { PERMISSIONS } from '../../shared/permissions/permissions.js';
import { MAX_PHOTO_BYTES } from '../../services/media/mediaService.js';

const UPLOAD_DIRECTORY = join(tmpdir(), 'cdwa-media-uploads');

const app = createApp({ clientOrigin: 'http://localhost:5173' });

const UPLOADER_EMAIL = 'uploader@cdwa-test.org';
const UPLOADER_PASSWORD = 'UploaderPassword!2027';
const LIMITED_EMAIL = 'limited@cdwa-test.org';
const LIMITED_PASSWORD = 'LimitedPassword!2027';

function makeWebPBuffer(sizeBytes: number): Buffer {
  const buf = Buffer.alloc(Math.max(sizeBytes, 12));
  buf.write('RIFF', 0, 'ascii');
  buf.writeUInt32LE(buf.length - 8, 4);
  buf.write('WEBP', 8, 'ascii');
  return buf;
}

function dataUrlFromBuffer(buffer: Buffer): string {
  return `data:image/webp;base64,${buffer.toString('base64')}`;
}

async function login(email: string, password: string): Promise<string> {
  const response = await request(app).post('/api/v1/auth/login').send({ email, password });
  expect(response.status).toBe(200);
  const headers = Array.isArray(response.headers['set-cookie'])
    ? response.headers['set-cookie']
    : response.headers['set-cookie']
      ? [response.headers['set-cookie']]
      : [];
  const match = headers.find((header) => header.startsWith('cdwa_admin_session='));
  return match ? (match.split(';')[0] ?? '') : '';
}

describe('Media upload pipeline & consent (integration)', () => {
  let mongod: MongoMemoryServer;
  let uploaderCookie: string;
  let limitedCookie: string;

  beforeAll(async () => {
    process.env.MEDIA_UPLOAD_DIR = UPLOAD_DIRECTORY;
    await mkdir(UPLOAD_DIRECTORY, { recursive: true });
    mongod = await MongoMemoryServer.create();
    await connectDB(mongod.getUri());

    const uploaderHash = await bcrypt.hash(UPLOADER_PASSWORD, 10);
    await upsertAdminByEmail({
      fullName: 'Media Uploader',
      email: UPLOADER_EMAIL,
      passwordHash: uploaderHash,
      permissions: [PERMISSIONS.GALLERY_ALBUM_MEDIA_CREATE],
      isActive: true,
    });

    const limitedHash = await bcrypt.hash(LIMITED_PASSWORD, 10);
    await upsertAdminByEmail({
      fullName: 'Limited Admin',
      email: LIMITED_EMAIL,
      passwordHash: limitedHash,
      permissions: [PERMISSIONS.GALLERY_ALBUMS_VIEW],
      isActive: true,
    });

    uploaderCookie = await login(UPLOADER_EMAIL, UPLOADER_PASSWORD);
    limitedCookie = await login(LIMITED_EMAIL, LIMITED_PASSWORD);
  }, 120000);

  afterAll(async () => {
    await rm(UPLOAD_DIRECTORY, { recursive: true, force: true });
    delete process.env.MEDIA_UPLOAD_DIR;
    await disconnectDB();
    await mongod.stop();
  });

  it('rejects unauthenticated image upload', async () => {
    const response = await request(app)
      .post('/api/v1/media/upload')
      .send({ image: dataUrlFromBuffer(makeWebPBuffer(100)) });
    expect(response.status).toBe(401);
  });

  it('rejects upload without media create permission', async () => {
    const response = await request(app)
      .post('/api/v1/media/upload')
      .set('Cookie', limitedCookie)
      .send({ image: dataUrlFromBuffer(makeWebPBuffer(100)) });
    expect(response.status).toBe(403);
    expect(response.body.error.code).toBe('FORBIDDEN');
  });

  it('rejects non-WebP images', async () => {
    const response = await request(app)
      .post('/api/v1/media/upload')
      .set('Cookie', uploaderCookie)
      .send({ image: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJ' });
    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe('INVALID_IMAGE_FORMAT');
  });

  it('rejects invalid WebP magic bytes', async () => {
    const buf = Buffer.alloc(20);
    buf.write('RIFF....XXXX', 0, 'ascii');
    const response = await request(app)
      .post('/api/v1/media/upload')
      .set('Cookie', uploaderCookie)
      .send({ image: dataUrlFromBuffer(buf) });
    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe('INVALID_IMAGE_FORMAT');
  });

  it('rejects images exceeding the photo size limit', async () => {
    const oversized = makeWebPBuffer(MAX_PHOTO_BYTES + 1);
    const response = await request(app)
      .post('/api/v1/media/upload')
      .set('Cookie', uploaderCookie)
      .send({ image: dataUrlFromBuffer(oversized), category: 'photo' });
    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe('IMAGE_TOO_LARGE');
  });

  it('accepts a valid WebP image under the photo limit', async () => {
    const small = makeWebPBuffer(1000);
    const response = await request(app)
      .post('/api/v1/media/upload')
      .set('Cookie', uploaderCookie)
      .send({ image: dataUrlFromBuffer(small), category: 'photo' });
    expect(response.status).toBe(200);
    expect(response.body.ok).toBe(true);
    expect(response.body.mimeType).toBe('image/webp');
    expect(response.body.sizeBytes).toBe(small.length);
    expect(response.body.imagePath).toMatch(/^\/assets\/images\/uploads\/.+\.webp$/);
    const filename = response.body.imagePath.split('/').pop() as string;
    await access(join(UPLOAD_DIRECTORY, filename));
  });

  it('accepts a hero image under the hero limit', async () => {
    const hero = makeWebPBuffer(200 * 1024);
    const response = await request(app)
      .post('/api/v1/media/upload')
      .set('Cookie', uploaderCookie)
      .send({ image: dataUrlFromBuffer(hero), category: 'hero' });
    expect(response.status).toBe(200);
    expect(response.body.ok).toBe(true);
  });

  it('rejects consent when consentGranted is false', async () => {
    const response = await request(app)
      .post('/api/v1/media/consent')
      .set('Cookie', uploaderCookie)
      .send({
        fullName: 'Visitor',
        purpose: 'gallery',
        imagePath: '/assets/images/uploads/hero.webp',
        consentGranted: false,
      });
    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe('VALIDATION_ERROR');
  });

  it('records media consent successfully', async () => {
    const response = await request(app)
      .post('/api/v1/media/consent')
      .set('Cookie', uploaderCookie)
      .send({
        fullName: 'Cuttack Visitor',
        email: 'visitor@example.com',
        purpose: 'gallery',
        imagePath: '/assets/images/uploads/hero.webp',
        consentGranted: true,
      });
    expect(response.status).toBe(201);
    expect(response.body.ok).toBe(true);
    expect(typeof response.body.consentId).toBe('string');
  });

  it('rejects consent without media create permission', async () => {
    const response = await request(app)
      .post('/api/v1/media/consent')
      .set('Cookie', limitedCookie)
      .send({
        fullName: 'Visitor',
        purpose: 'gallery',
        imagePath: '/assets/images/uploads/hero.webp',
        consentGranted: true,
      });
    expect(response.status).toBe(403);
    expect(response.body.error.code).toBe('FORBIDDEN');
  });
});
