import crypto from 'node:crypto';
import { del, get, list, put } from '@vercel/blob';
import { jsonResponse, verifyAdminCookie } from './_auth.js';

const INQUIRY_PREFIX = 'inquiries/';
const ALLOWED_STATUSES = new Set(['New', 'In Review', 'Contacted', 'Archived']);
const ALLOWED_CURRENCIES = new Set(['USD', 'INR', 'AED', 'GBP']);

function sanitizeUrl(raw: unknown): string {
  if (typeof raw !== 'string') return '';
  const trimmed = raw.trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString().slice(0, 300);
    }
    return '';
  } catch {
    return '';
  }
}

function cleanStr(val: unknown, maxLen: number): string {
  return typeof val === 'string' ? val.trim().slice(0, maxLen) : '';
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

interface InquiryPayload {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  website: string;
  service: string;
  currency: string;
  budget: string;
  goals: string;
  createdAt: string;
}

/**
 * Sends two automated transactional emails via Resend API when RESEND_API_KEY is configured:
 * 1. Client Auto-Reply: confirms inquiry receipt and lets them know our team will call shortly.
 * 2. Team Lead Alert: notifies your advisory team immediately with full lead details.
 */
async function sendInquiryEmails(record: InquiryPayload, origin: string): Promise<{
  clientEmailSent: boolean;
  teamEmailSent: boolean;
}> {
  const apiKey = (process.env.RESEND_API_KEY || '').trim();
  if (!apiKey) {
    return { clientEmailSent: false, teamEmailSent: false };
  }

  const fromAddress =
    (process.env.EMAIL_FROM || '').trim() || 'Veralica Advisory <onboarding@resend.dev>';
  const teamNotifyTo =
    (process.env.NOTIFY_EMAIL || process.env.ADMIN_EMAIL || '').trim();

  const safeName = escapeHtml(record.name);
  const safeCompany = escapeHtml(record.company);
  const safeEmail = escapeHtml(record.email);
  const safePhone = escapeHtml(record.phone || 'Not provided');
  const safeWebsite = escapeHtml(record.website || 'Not provided');
  const safeService = escapeHtml(record.service || 'Growth Advisory');
  const safeBudget = escapeHtml(record.budget || 'Not specified');
  const safeGoals = escapeHtml(record.goals).replace(/\n/g, '<br/>');
  const refCode = escapeHtml(record.id.toUpperCase());

  const clientHtml = `
    <div style="font-family: Inter, Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 14px; overflow: hidden;">
      <div style="background: #011F4B; padding: 28px 32px; color: #ffffff;">
        <p style="margin: 0; font-size: 11px; letter-spacing: 3px; text-transform: uppercase; color: #06C1A6; font-weight: 700;">VERALICA · DRIVEN BY VISION</p>
        <h1 style="margin: 10px 0 0; font-size: 22px; font-weight: 700; color: #ffffff;">We Received Your Inquiry</h1>
      </div>
      <div style="padding: 28px 32px; color: #0f172a; line-height: 1.65; font-size: 14px;">
        <p style="margin-top: 0;">Hi <strong>${safeName}</strong>,</p>
        <p>Thank you for reaching out to <strong>Veralica</strong> regarding <strong>${safeService}</strong> for <strong>${safeCompany}</strong>.</p>
        <p>Your inquiry has been logged with our strategy desk. <strong>A senior partner from our team will call or email you within 24 hours</strong> to discuss your goals and next steps.</p>
        <div style="margin: 22px 0; padding: 16px 20px; background: #F7F8FA; border-left: 4px solid #06C1A6; border-radius: 8px; font-size: 13px;">
          <p style="margin: 0 0 6px;"><strong>Reference ID:</strong> ${refCode}</p>
          <p style="margin: 0 0 6px;"><strong>Service:</strong> ${safeService}</p>
          <p style="margin: 0;"><strong>Estimated Budget:</strong> ${safeBudget}</p>
        </div>
        <p style="font-size: 13px; color: #475569;">If your request is urgent, simply reply directly to this email and our advisory team will prioritize your call.</p>
        <p style="margin-bottom: 0;">Warm regards,<br/><strong>Veralica Strategy Team</strong><br/><a href="${escapeHtml(origin)}" style="color: #025682; text-decoration: none;">${escapeHtml(origin)}</a></p>
      </div>
    </div>
  `;

  const teamHtml = `
    <div style="font-family: Inter, Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 14px; overflow: hidden;">
      <div style="background: #011F4B; padding: 22px 28px; color: #ffffff;">
        <p style="margin: 0; font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: #06C1A6; font-weight: 700;">NEW WEBSITE LEAD ALERT</p>
        <h1 style="margin: 8px 0 0; font-size: 20px; font-weight: 700;">${safeName} — ${safeCompany}</h1>
      </div>
      <div style="padding: 24px 28px; color: #0f172a; font-size: 14px; line-height: 1.6;">
        <table style="width: 100%; border-collapse: collapse; font-size: 13px;">
          <tr><td style="padding: 6px 0; color: #64748b; width: 130px;"><strong>Email:</strong></td><td><a href="mailto:${safeEmail}">${safeEmail}</a></td></tr>
          <tr><td style="padding: 6px 0; color: #64748b;"><strong>Phone:</strong></td><td>${safePhone}</td></tr>
          <tr><td style="padding: 6px 0; color: #64748b;"><strong>Website:</strong></td><td>${safeWebsite}</td></tr>
          <tr><td style="padding: 6px 0; color: #64748b;"><strong>Service:</strong></td><td><strong>${safeService}</strong></td></tr>
          <tr><td style="padding: 6px 0; color: #64748b;"><strong>Budget:</strong></td><td>${safeBudget} (${escapeHtml(record.currency)})</td></tr>
        </table>
        <div style="margin: 18px 0; padding: 14px 16px; background: #F7F8FA; border-radius: 8px; font-size: 13px;">
          <p style="margin: 0 0 6px; font-weight: 700; color: #011F4B;">Client Goals:</p>
          <p style="margin: 0;">${safeGoals}</p>
        </div>
        <a href="${escapeHtml(origin)}/admin" style="display: inline-block; background: #011F4B; color: #ffffff; padding: 10px 18px; border-radius: 8px; text-decoration: none; font-size: 12px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase;">Open Inquiries CRM →</a>
      </div>
    </div>
  `;

  const sendViaResend = async (payload: Record<string, unknown>): Promise<boolean> => {
    try {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });
      return res.ok;
    } catch {
      return false;
    }
  };

  const [clientEmailSent, teamEmailSent] = await Promise.all([
    sendViaResend({
      from: fromAddress,
      to: [record.email],
      reply_to: teamNotifyTo || undefined,
      subject: `We received your inquiry — Veralica (${record.service || 'Advisory'})`,
      html: clientHtml,
    }),
    teamNotifyTo
      ? sendViaResend({
          from: fromAddress,
          to: [teamNotifyTo],
          reply_to: record.email,
          subject: `New Lead: ${record.name} (${record.company}) — ${record.budget}`,
          html: teamHtml,
        })
      : Promise.resolve(false),
  ]);

  return { clientEmailSent, teamEmailSent };
}

/**
 * Optionally forwards every new website inquiry to Veralica CRM (or any webhook)
 * when CRM_WEBHOOK_URL is configured in Vercel Environment Variables.
 */
async function forwardLeadToCrm(record: InquiryPayload): Promise<boolean> {
  const webhookUrl = sanitizeUrl(process.env.CRM_WEBHOOK_URL || '');
  if (!webhookUrl) return false;

  const bodyStr = JSON.stringify({
    event: 'inquiry.created',
    source: 'veralica-website',
    lead: record,
  });

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'User-Agent': 'Veralica-Website-Webhook/1.0',
  };

  const secret = (process.env.CRM_WEBHOOK_SECRET || '').trim();
  if (secret) {
    headers['X-Veralica-Signature'] = crypto
      .createHmac('sha256', secret)
      .update(bodyStr)
      .digest('hex');
  }

  try {
    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers,
      body: bodyStr,
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function POST(request: Request): Promise<Response> {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return jsonResponse({ error: 'Invalid JSON payload' }, 400);
  }

  const name = cleanStr(body.name, 120);
  const company = cleanStr(body.company, 140);
  const email = cleanStr(body.email, 160);
  const phone = cleanStr(body.phone, 40);
  const website = sanitizeUrl(body.website);
  const service = cleanStr(body.service, 120);
  const currency =
    typeof body.currency === 'string' && ALLOWED_CURRENCIES.has(body.currency)
      ? body.currency
      : 'USD';
  const budget = cleanStr(body.budget, 80);
  const goals = cleanStr(body.goals, 2000);

  if (!name || !company || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !goals) {
    return jsonResponse({ error: 'Missing or invalid required inquiry fields' }, 400);
  }

  const id = `inq-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const record = {
    id,
    name,
    company,
    email,
    phone,
    website,
    service,
    currency,
    budget,
    goals,
    status: 'New',
    notes: '',
    createdAt: new Date().toISOString(),
  };

  await put(`${INQUIRY_PREFIX}${id}.json`, JSON.stringify(record), {
    access: 'private',
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: 'application/json',
  });

  const origin = new URL(request.url).origin;
  const [emailStatus, crmSynced] = await Promise.all([
    sendInquiryEmails(record, origin),
    forwardLeadToCrm(record),
  ]);

  return jsonResponse({ ok: true, inquiry: record, emailStatus, crmSynced }, 201);
}

export async function GET(request: Request): Promise<Response> {
  const auth = verifyAdminCookie(request);
  if (!auth.ok) return jsonResponse({ error: 'Unauthorized' }, 401);

  const { blobs } = await list({ prefix: INQUIRY_PREFIX });
  const records = await Promise.all(
    blobs.map(async (b) => {
      try {
        const res = await get(b.pathname, { access: 'private', useCache: false });
        if (!res || res.statusCode !== 200 || !res.stream) return null;
        return (await new Response(res.stream).json()) as Record<string, unknown>;
      } catch {
        return null;
      }
    }),
  );

  const valid = records
    .filter((r): r is Record<string, unknown> => r !== null && typeof r === 'object')
    .sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));

  return jsonResponse({ inquiries: valid }, 200);
}

export async function PATCH(request: Request): Promise<Response> {
  const auth = verifyAdminCookie(request);
  if (!auth.ok) return jsonResponse({ error: 'Unauthorized' }, 401);

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return jsonResponse({ error: 'Invalid JSON payload' }, 400);
  }

  const id = cleanStr(body.id, 80);
  if (!id || !/^[a-zA-Z0-9_-]+$/.test(id)) {
    return jsonResponse({ error: 'Invalid inquiry ID' }, 400);
  }

  const pathname = `${INQUIRY_PREFIX}${id}.json`;
  const res = await get(pathname, { access: 'private', useCache: false });
  if (!res || res.statusCode !== 200 || !res.stream) {
    return jsonResponse({ error: 'Inquiry not found' }, 404);
  }

  const existing = (await new Response(res.stream).json()) as Record<string, unknown>;
  const nextStatus =
    typeof body.status === 'string' && ALLOWED_STATUSES.has(body.status)
      ? body.status
      : existing.status;
  const nextNotes =
    typeof body.notes === 'string' ? body.notes.slice(0, 2000) : existing.notes || '';

  const updated = { ...existing, status: nextStatus, notes: nextNotes };
  await put(pathname, JSON.stringify(updated), {
    access: 'private',
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: 'application/json',
  });

  return jsonResponse({ ok: true, inquiry: updated }, 200);
}

export async function DELETE(request: Request): Promise<Response> {
  const auth = verifyAdminCookie(request);
  if (!auth.ok) return jsonResponse({ error: 'Unauthorized' }, 401);

  const url = new URL(request.url);
  const id = cleanStr(url.searchParams.get('id'), 80);
  if (!id || !/^[a-zA-Z0-9_-]+$/.test(id)) {
    return jsonResponse({ error: 'Invalid inquiry ID' }, 400);
  }

  await del(`${INQUIRY_PREFIX}${id}.json`);
  return jsonResponse({ ok: true }, 200);
}
