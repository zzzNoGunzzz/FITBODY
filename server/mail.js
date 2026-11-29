import nodemailer from 'nodemailer';

function getTransport() {
  const { SMTP_HOST, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !process.env.SMTP_FROM) {
    throw new Error('Email delivery is not configured. Set SMTP_HOST, SMTP_USER, SMTP_PASS, and SMTP_FROM.');
  }
  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: process.env.SMTP_SECURE === 'true',
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    disableFileAccess: true,
    disableUrlAccess: true,
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character]);
}

export async function sendAccountEmail({ to, name, subject, link, action }) {
  const transport = getTransport();
  const safeName = escapeHtml(name || 'bạn');
  const safeLink = escapeHtml(link);
  await transport.sendMail({
    from: process.env.SMTP_FROM,
    to,
    subject,
    text: `Xin chào ${name || 'bạn'},\n\n${action}: ${link}\n\nNếu bạn không yêu cầu thao tác này, hãy bỏ qua email.`,
    html: `<div style="font-family:Arial,sans-serif;line-height:1.6;color:#242424"><h2>FITBODY</h2><p>Xin chào ${safeName},</p><p>${action}</p><p><a href="${safeLink}" style="display:inline-block;padding:12px 18px;background:#e8bc36;color:#171717;text-decoration:none;border-radius:8px">${subject}</a></p><p>Nếu bạn không yêu cầu thao tác này, hãy bỏ qua email.</p></div>`,
  });
}
