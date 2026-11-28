import crypto from 'node:crypto';
import {
  clearSessionCookie,
  createSessionCookie,
  jsonResponse,
  verifyAdminCookie,
} from './_auth.js';

export async function GET(request: Request): Promise<Response> {
  const check = verifyAdminCookie(request);
  if (!check.ok) return jsonResponse({ authenticated: false }, 401);
  return jsonResponse({ authenticated: true, email: check.email }, 200);
}

export async function DELETE(): Promise<Response> {
  return jsonResponse({ ok: true }, 200, { 'Set-Cookie': clearSessionCookie() });
}

export async function POST(request: Request): Promise<Response> {
  const configuredEmail = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  const configuredHash = (process.env.ADMIN_PASSWORD_HASH || '').trim().toLowerCase();
  const sessionSecret = process.env.ADMIN_SESSION_SECRET || '';

  if (!configuredEmail || !configuredHash || !sessionSecret) {
    return jsonResponse({ error: 'Authentication not configured' }, 503);
  }

  let body: { email?: unknown; password?: unknown };
  try {
    body = (await request.json()) as { email?: unknown; password?: unknown };
  } catch {
    return jsonResponse({ error: 'Invalid request payload' }, 400);
  }

  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const password = typeof body.password === 'string' ? body.password : '';

  if (!email || !password || email.length > 160 || password.length > 256) {
    return jsonResponse({ error: 'Invalid credentials' }, 401);
  }

  const inputHash = crypto.createHash('sha256').update(password, 'utf8').digest('hex');

  const emailBuf = Buffer.from(email, 'utf8');
  const expectedEmailBuf = Buffer.from(configuredEmail, 'utf8');
  const hashBuf = Buffer.from(inputHash, 'utf8');
  const expectedHashBuf = Buffer.from(configuredHash, 'utf8');

  const emailMatches =
    emailBuf.length === expectedEmailBuf.length &&
    crypto.timingSafeEqual(emailBuf, expectedEmailBuf);
  const hashMatches =
    hashBuf.length === expectedHashBuf.length &&
    crypto.timingSafeEqual(hashBuf, expectedHashBuf);

  if (!emailMatches || !hashMatches) {
    return jsonResponse({ error: 'Invalid credentials' }, 401);
  }

  return jsonResponse({ ok: true, email }, 200, {
    'Set-Cookie': createSessionCookie(email, sessionSecret),
  });
}
