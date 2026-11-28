import { del, get, list, put } from '@vercel/blob';
import { jsonResponse, verifyAdminCookie } from './_auth.js';

const INQUIRY_PREFIX = 'inquiries/';
const ALLOWED_STATUSES = new Set(['New', 'In Review', 'Contacted', 'Archived']);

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
  const currency = body.currency === 'INR' ? 'INR' : 'USD';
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

  return jsonResponse({ ok: true, inquiry: record }, 201);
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
