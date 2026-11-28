import { get, put } from '@vercel/blob';
import { jsonResponse, verifyAdminCookie } from './_auth.js';

const CONTENT_PATH = 'cms/site-content-v1.json';
const MAX_PAYLOAD_BYTES = 512 * 1024; // 512 KB cap

export async function GET(): Promise<Response> {
  try {
    const result = await get(CONTENT_PATH, { access: 'private', useCache: false });
    if (!result || result.statusCode !== 200 || !result.stream) {
      return jsonResponse({ empty: true }, 200);
    }
    const text = await new Response(result.stream).text();
    return new Response(text, {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-store',
      },
    });
  } catch {
    return jsonResponse({ empty: true }, 200);
  }
}

export async function PUT(request: Request): Promise<Response> {
  const auth = verifyAdminCookie(request);
  if (!auth.ok) {
    return jsonResponse({ error: 'Unauthorized' }, 401);
  }

  const raw = await request.text();
  if (raw.length > MAX_PAYLOAD_BYTES) {
    return jsonResponse({ error: 'Payload too large' }, 413);
  }

  let parsed: Record<string, unknown>;
  try {
    parsed = JSON.parse(raw) as Record<string, unknown>;
  } catch {
    return jsonResponse({ error: 'Invalid JSON payload' }, 400);
  }

  if (!parsed || typeof parsed !== 'object') {
    return jsonResponse({ error: 'Invalid CMS payload' }, 400);
  }

  const publicPayload = {
    settings: parsed.settings,
    services: parsed.services,
    work: parsed.work,
    insights: parsed.insights,
    updatedAt: new Date().toISOString(),
    updatedBy: auth.email,
  };

  await put(CONTENT_PATH, JSON.stringify(publicPayload), {
    access: 'private',
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: 'application/json',
  });

  return jsonResponse({ ok: true, updatedAt: publicPayload.updatedAt }, 200);
}
