import { MongoMemoryServer } from 'mongodb-memory-server';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createApp } from '../app.js';
import { connectDB, disconnectDB } from '../database/connection/connectDB.js';
import { DojoModel } from '../database/models/Dojo.js';
import { EnquiryModel } from '../database/models/Submission.js';
import { upsertEvent } from '../database/repositories/eventRepository.js';
import { seedDatabase } from '../database/seed/seed.js';

const app = createApp({ clientOrigin: 'http://localhost:5173' });

interface Slugged {
  slug: string;
  subEvents?: { slug: string }[];
}

describe('Public REST API (integration)', () => {
  let mongod: MongoMemoryServer;

  beforeAll(async () => {
    mongod = await MongoMemoryServer.create();
    await connectDB(mongod.getUri());
    await seedDatabase();
  }, 120000);

  afterAll(async () => {
    await disconnectDB();
    await mongod.stop();
  });

  it('serves singleton page content mirroring frontend types', async () => {
    const response = await request(app).get('/api/v1/content/home');
    expect(response.status).toBe(200);
    expect(Array.isArray(response.body.liveUpdateNotices)).toBe(true);
    expect(typeof response.body.hero.title).toBe('string');
    expect(response.headers['cache-control']).toContain('max-age=60');
  });

  it('returns 404 for unknown content keys', async () => {
    const response = await request(app).get('/api/v1/content/nope');
    expect(response.status).toBe(404);
    expect(response.body.error.code).toBe('NOT_FOUND');
  });

  it('lists dojos without internal fields and honours pagination', async () => {
    const page = await request(app).get('/api/v1/dojos?page=1&limit=1');
    expect(page.status).toBe(200);
    expect(page.body).toHaveLength(1);
    expect(page.body[0]).not.toHaveProperty('isActive');
    expect(page.body[0]).not.toHaveProperty('_id');
    expect(page.body[0]).not.toHaveProperty('headCoach');
  });

  it('fetches a dojo by slug and 404s unknown slugs', async () => {
    const list = await request(app).get('/api/v1/dojos');
    const slug = (list.body[0] as Slugged).slug;
    const found = await request(app).get(`/api/v1/dojos/${slug}`);
    expect(found.status).toBe(200);
    expect(found.body.slug).toBe(slug);

    const missing = await request(app).get('/api/v1/dojos/does-not-exist');
    expect(missing.status).toBe(404);
    expect(missing.body.error.code).toBe('NOT_FOUND');
  });

  it('aggregates medal statistics from achievement records', async () => {
    const response = await request(app).get('/api/v1/achievements/stats');
    expect(response.status).toBe(200);
    expect(response.body).toEqual({ gold: 2, silver: 1, bronze: 1, total: 4 });
  });

  it('fetches event sub-events via nested route', async () => {
    // Seeded events carry no sub-events yet; add one through the repository.
    const list = await request(app).get('/api/v1/events');
    const event = list.body[0] as Record<string, unknown> & { slug: string };
    await upsertEvent({
      ...event,
      subEvents: [{ slug: 'test-sub', title: 'Test Sub', description: 'Test sub-event.' }],
    });

    const response = await request(app).get(`/api/v1/events/${event.slug}/sub-events/test-sub`);
    expect(response.status).toBe(200);
    expect(response.body.event.slug).toBe(event.slug);
    expect(response.body.subEvent.slug).toBe('test-sub');

    const missing = await request(app).get(
      `/api/v1/events/${event.slug}/sub-events/does-not-exist`,
    );
    expect(missing.status).toBe(404);
  });

  it('persists a valid contact enquiry', async () => {
    const before = await EnquiryModel.countDocuments();
    const response = await request(app).post('/api/v1/enquiries').send({
      name: 'Test Visitor',
      email: 'visitor@example.com',
      phone: '+91 89085 17326',
      message: 'I would like to know about training schedules.',
      topic: 'general',
    });
    expect(response.status).toBe(201);
    expect(response.body.email).toBe('visitor@example.com');
    expect(await EnquiryModel.countDocuments()).toBe(before + 1);
  });

  it('rejects invalid enquiries with field details', async () => {
    const response = await request(app)
      .post('/api/v1/enquiries')
      .send({ name: 'x', email: 'not-an-email', message: 'short' });
    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe('VALIDATION_ERROR');
    expect(response.body.error.details.email).toBeDefined();
    expect(response.body.error.details.message).toBeDefined();
  });

  it('persists FAQ questions and dojo enquiries, rejecting gibberish contactInfo', async () => {
    const question = await request(app).post('/api/v1/faqs/questions').send({
      name: 'Test Visitor',
      email: 'visitor@example.com',
      question: 'When does training happen in Cuttack?',
    });
    expect(question.status).toBe(201);

    const invalid = await request(app).post('/api/v1/dojo-enquiries').send({
      fullName: 'Test Visitor',
      email: 'visitor@example.com',
      phone: '8908517326',
      subject: 'Dojo listing',
      dojoName: 'Test Dojo',
      location: 'Cuttack',
      website: '',
      contactInfo: 'ssssssssssss',
      description: '',
      message: 'Please feature our dojo on the website.',
    });
    expect(invalid.status).toBe(400);
    expect(invalid.body.error.details.contactInfo).toBe(
      'Enter a valid mobile number or email address.',
    );

    const valid = await request(app).post('/api/v1/dojo-enquiries').send({
      fullName: 'Test Visitor',
      email: 'visitor@example.com',
      phone: '8908517326',
      subject: 'Dojo listing',
      dojoName: 'Test Dojo',
      location: 'Cuttack',
      website: '',
      contactInfo: 'visitor@example.com',
      description: '',
      message: 'Please feature our dojo on the website.',
    });
    expect(valid.status).toBe(201);
  });

  it('seed is idempotent', async () => {
    const before = await DojoModel.countDocuments();
    await seedDatabase();
    expect(await DojoModel.countDocuments()).toBe(before);
  });
});
