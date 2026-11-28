import { get, put } from '@vercel/blob';
import { jsonResponse, verifyAdminCookie } from './_auth.js';

const MAX_IMAGE_BYTES = 4 * 1024 * 1024; // 4 MB
const ALLOWED_TYPES: Record<string, string> = {
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/webp': 'webp',
  'image/gif': 'gif',
};

/**
 * Serves uploaded blog featured images from the private Vercel Blob store
 * with immutable browser caching and strict path validation.
 */
export async function GET(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const pathname = (url.searchParams.get('path') || '').trim();

  if (!/^media\/[a-zA-Z0-9._-]+$/.test(pathname) || pathname.includes('..')) {
    return jsonResponse({ error: 'Invalid media path' }, 400);
  }

  try {
    const result = await get(pathname, { access: 'private' });
    if (!result || result.statusCode !== 200 || !result.stream) {
      return jsonResponse({ error: 'Not found' }, 404);
    }

    return new Response(result.stream, {
      status: 200,
      headers: {
        'Content-Type': result.blob.contentType || 'application/octet-stream',
        'Cache-Control': 'public, max-age=31536000, immutable',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  } catch {
    return jsonResponse({ error: 'Not found' }, 404);
  }
}

/**
 * Admin-authenticated direct image upload for Blog Featured Images.
 * Accepts multipart/form-data with a `file` field (PNG/JPG/WebP/GIF, max 4 MB).
 */
export async function POST(request: Request): Promise<Response> {
  const auth = verifyAdminCookie(request);
  if (!auth.ok) {
    return jsonResponse({ error: 'Unauthorized' }, 401);
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return jsonResponse({ error: 'Invalid multipart upload' }, 400);
  }

  const file = form.get('file');
  if (!(file instanceof File)) {
    return jsonResponse({ error: 'Missing image file' }, 400);
  }

  const ext = ALLOWED_TYPES[file.type];
  if (!ext) {
    return jsonResponse(
      { error: 'Unsupported file type. Upload PNG, JPG, WebP, or GIF.' },
      400,
    );
  }

  if (file.size <= 0 || file.size > MAX_IMAGE_BYTES) {
    return jsonResponse({ error: 'Image must be smaller than 4 MB.' }, 413);
  }

  const pathname = `media/blog-${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const buffer = await file.arrayBuffer();

  await put(pathname, buffer, {
    access: 'private',
    addRandomSuffix: false,
    allowOverwrite: false,
    contentType: file.type,
  });

  return jsonResponse(
    { ok: true, pathname, url: `/api/media?path=${encodeURIComponent(pathname)}` },
    201,
  );
}
