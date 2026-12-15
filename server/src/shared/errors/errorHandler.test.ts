import type { Response } from 'express';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AppError } from './AppError.js';
import { errorHandler } from './errorHandler.js';

function mockResponse() {
  const json = vi.fn();
  const status = vi.fn(() => ({ json }));
  return { res: { status } as unknown as Response, status, json };
}

describe('errorHandler', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    delete process.env.NODE_ENV;
  });

  it('hides unexpected error details in production and logs the real error', () => {
    process.env.NODE_ENV = 'production';
    const logSpy = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const { res, status, json } = mockResponse();
    const error = new Error('database connection failed at 10.0.0.5');

    errorHandler(error, {} as never, res, vi.fn());

    expect(status).toHaveBeenCalledWith(500);
    expect(json).toHaveBeenCalledWith({
      error: { code: 'INTERNAL_ERROR', message: 'Something went wrong' },
    });
    expect(logSpy).toHaveBeenCalledWith(error);
  });

  it('exposes unexpected error messages outside production', () => {
    process.env.NODE_ENV = 'development';
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const { res, json } = mockResponse();

    errorHandler(new Error('boom'), {} as never, res, vi.fn());

    expect(json).toHaveBeenCalledWith({
      error: { code: 'INTERNAL_ERROR', message: 'boom' },
    });
  });

  it('keeps AppError responses unchanged in production', () => {
    process.env.NODE_ENV = 'production';
    const logSpy = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const { res, status, json } = mockResponse();

    errorHandler(new AppError('Nope', 404, 'NOT_FOUND'), {} as never, res, vi.fn());

    expect(status).toHaveBeenCalledWith(404);
    expect(json).toHaveBeenCalledWith({ error: { code: 'NOT_FOUND', message: 'Nope' } });
    expect(logSpy).not.toHaveBeenCalled();
  });
});
