import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { createApp } from '../../app.js';

describe('Health API', () => {
  it('GET /api/health returns ok status', async () => {
    const app = createApp({ clientOrigin: 'http://localhost:5173' });
    const response = await request(app).get('/api/health');

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      status: 'ok',
      db: 'disconnected',
    });
  });

  it('returns consistent 404 JSON for unknown routes', async () => {
    const app = createApp({ clientOrigin: 'http://localhost:5173' });
    const response = await request(app).get('/api/does-not-exist');

    expect(response.status).toBe(404);
    expect(response.body).toMatchObject({
      error: {
        code: 'NOT_FOUND',
      },
    });
  });
});
