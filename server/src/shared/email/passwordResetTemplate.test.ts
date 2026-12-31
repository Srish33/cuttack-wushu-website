import { describe, expect, it } from 'vitest';
import { buildPasswordResetEmailTemplate } from './passwordResetTemplate.js';

describe('buildPasswordResetEmailTemplate', () => {
  it('renders CDWA branding, reset button, fallback link, expiry, and safety note', () => {
    const resetUrl = 'https://cdwa.example.org/admin/reset-password?token=abc123';
    const result = buildPasswordResetEmailTemplate({
      recipientName: 'Priya <Admin>',
      resetUrl,
      expiresInMinutes: 15,
    });

    expect(result.subject).toContain('CDWA');
    expect(result.html).toContain('Cuttack District Wushu Association');
    expect(result.html).toContain('Priya &lt;Admin&gt;');
    expect(result.html).not.toContain('Priya <Admin>');
    expect(result.html).toContain(resetUrl);
    expect(result.html).toContain('15 minutes');
    expect(result.html).toContain('If you did not request a password reset');
    expect(result.text).toContain(resetUrl);
    expect(result.text).toContain('15 minutes');
  });
});
