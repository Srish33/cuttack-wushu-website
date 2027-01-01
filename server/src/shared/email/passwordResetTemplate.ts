export interface PasswordResetTemplateInput {
  recipientName: string;
  resetUrl: string;
  expiresInMinutes: number;
}

export interface RenderedEmailTemplate {
  subject: string;
  html: string;
  text: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function buildPasswordResetEmailTemplate({
  recipientName,
  resetUrl,
  expiresInMinutes,
}: PasswordResetTemplateInput): RenderedEmailTemplate {
  const safeName = escapeHtml(recipientName.trim() || 'Administrator');
  const safeUrl = escapeHtml(resetUrl);
  const expiryLabel = `${expiresInMinutes} minute${expiresInMinutes === 1 ? '' : 's'}`;
  const subject = 'Reset your CDWA Admin password';

  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(subject)}</title>
  </head>
  <body style="margin:0;padding:0;background-color:#f7f3eb;font-family:Inter,Arial,sans-serif;color:#0b1d42;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f7f3eb;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;background-color:#ffffff;border:1px solid #e7dcc8;border-radius:6px;overflow:hidden;">
            <tr>
              <td style="background-color:#0b1d42;padding:24px 28px;border-bottom:3px solid #c69b3c;">
                <p style="margin:0;font-size:11px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;color:#f5d294;">
                  Cuttack District Wushu Association
                </p>
                <h1 style="margin:8px 0 0;font-size:22px;line-height:28px;font-weight:700;color:#ffffff;">
                  Password Reset Request
                </h1>
              </td>
            </tr>
            <tr>
              <td style="padding:28px;">
                <p style="margin:0 0 16px;font-size:15px;line-height:24px;color:#0b1d42;">
                  Hello ${safeName},
                </p>
                <p style="margin:0 0 20px;font-size:15px;line-height:24px;color:#2b2f36;">
                  We received a request to reset the password for your Cuttack District Wushu Association administrator account. Click the button below to choose a new password.
                </p>
                <table role="presentation" cellspacing="0" cellpadding="0" style="margin:24px 0;">
                  <tr>
                    <td style="border-radius:4px;background-color:#8c2b18;">
                      <a
                        href="${safeUrl}"
                        style="display:inline-block;padding:13px 26px;font-size:14px;font-weight:600;color:#ffffff;text-decoration:none;border-radius:4px;"
                      >
                        Reset Password
                      </a>
                    </td>
                  </tr>
                </table>
                <p style="margin:0 0 16px;font-size:13px;line-height:20px;color:#2b2f36;">
                  This secure link will expire in <strong>${expiryLabel}</strong> and can only be used once.
                </p>
                <p style="margin:0 0 8px;font-size:13px;line-height:20px;color:#2b2f36;">
                  If the button above does not work, copy and paste this link into your browser:
                </p>
                <p style="margin:0 0 20px;font-size:12px;line-height:19px;word-break:break-all;color:#6e4a22;background-color:#f7f3eb;border:1px solid #e7dcc8;border-radius:4px;padding:10px 12px;">
                  <a href="${safeUrl}" style="color:#6e4a22;text-decoration:underline;">${safeUrl}</a>
                </p>
                <hr style="border:0;border-top:1px solid #e7dcc8;margin:24px 0;" />
                <p style="margin:0;font-size:13px;line-height:20px;color:#2b2f36;">
                  If you did not request a password reset, you can safely ignore this email. Your existing password will remain unchanged.
                </p>
              </td>
            </tr>
            <tr>
              <td style="background-color:#efe4d2;padding:16px 28px;border-top:1px solid #e7dcc8;">
                <p style="margin:0;font-size:12px;line-height:18px;color:#2b2f36;">
                  Cuttack District Wushu Association (CDWA) · Odisha, India
                </p>
                <p style="margin:4px 0 0;font-size:11px;line-height:16px;color:#6e4a22;">
                  This is an automated security message. Please do not reply to this email.
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  const text = [
    'Cuttack District Wushu Association — Password Reset Request',
    '',
    `Hello ${recipientName.trim() || 'Administrator'},`,
    '',
    'We received a request to reset the password for your CDWA administrator account.',
    'Open the secure link below to choose a new password:',
    resetUrl,
    '',
    `This link expires in ${expiryLabel} and can only be used once.`,
    '',
    'If you did not request a password reset, you can safely ignore this email.',
    'Your existing password will remain unchanged.',
  ].join('\n');

  return { subject, html, text };
}
