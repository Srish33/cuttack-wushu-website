import { AppError } from '../errors/AppError.js';
import { buildPasswordResetEmailTemplate } from './passwordResetTemplate.js';
import { getResendClient, isResendConfigured } from './resendClient.js';

export interface SendPasswordResetEmailInput {
  to: string;
  recipientName: string;
  resetUrl: string;
  expiresInMinutes: number;
}

export function assertEmailServiceConfigured(): void {
  if (!isResendConfigured()) {
    throw new AppError(
      'Password reset email delivery is not configured yet. Please contact the system administrator.',
      503,
      'EMAIL_SERVICE_UNAVAILABLE',
    );
  }
}

export async function sendPasswordResetEmail(input: SendPasswordResetEmailInput): Promise<void> {
  const resend = getResendClient();
  if (!resend) {
    throw new AppError(
      'Password reset email delivery is not configured yet. Please contact the system administrator.',
      503,
      'EMAIL_SERVICE_UNAVAILABLE',
    );
  }

  const template = buildPasswordResetEmailTemplate({
    recipientName: input.recipientName,
    resetUrl: input.resetUrl,
    expiresInMinutes: input.expiresInMinutes,
  });

  try {
    const { error } = await resend.client.emails.send({
      from: resend.fromEmail,
      to: input.to,
      subject: template.subject,
      html: template.html,
      text: template.text,
    });

    if (error) {
      // Log only non-sensitive metadata; never log API keys or reset URLs/tokens.
      console.error('Resend rejected password reset email:', {
        name: error.name,
        statusCode: error.statusCode,
      });
      throw new AppError(
        'Unable to send password reset email right now. Please try again later.',
        502,
        'EMAIL_DELIVERY_FAILED',
      );
    }
  } catch (err) {
    if (err instanceof AppError) throw err;
    console.error('Unexpected email delivery error:', {
      name: err instanceof Error ? err.name : 'UnknownError',
    });
    throw new AppError(
      'Unable to send password reset email right now. Please try again later.',
      502,
      'EMAIL_DELIVERY_FAILED',
    );
  }
}
