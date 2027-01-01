import { describe, expect, it } from 'vitest';
import { cmsRecordSchema } from './cms.schemas.js';

describe('cmsRecordSchema', () => {
  it('accepts approved CMS fields and normalizes empty optional email', () => {
    const result = cmsRecordSchema.parse({
      title: 'Championship update',
      description: 'A verified CMS description.',
      image: '/assets/images/news/update.webp',
      email: '',
    });

    expect(result.title).toBe('Championship update');
    expect(result.email).toBe('');
  });

  it('rejects values beyond field limits', () => {
    expect(() => cmsRecordSchema.parse({ title: 'x'.repeat(201) })).toThrow();
  });

  it('rejects unsupported discipline enum values', () => {
    expect(() => cmsRecordSchema.parse({ discipline: 'Other' })).toThrow();
  });
});
