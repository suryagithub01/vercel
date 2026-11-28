import { get } from '@vercel/blob';

const CONTENT_PATH = 'cms/site-content-v1.json';

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 90);
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

interface StoredInsight {
  id?: string;
  slug?: string;
  title?: string;
  published?: boolean;
  noIndex?: boolean;
  updatedAt?: string;
  publishedAt?: string;
}

const DEFAULT_SERVICE_SLUGS = [
  'brand-strategy',
  'search-engine-optimization',
  'performance-marketing',
  'content-marketing',
  'web-design-development',
  'digital-marketing',
  'social-media-brand-authority',
];

interface StoredService {
  id?: string;
  slug?: string;
  title?: string;
}

export async function GET(request: Request): Promise<Response> {
  const origin = new URL(request.url).origin;
  const today = new Date().toISOString().slice(0, 10);

  const staticPaths = [
    { path: '/', priority: '1.0', changefreq: 'weekly' },
    { path: '/about', priority: '0.8', changefreq: 'monthly' },
    { path: '/services', priority: '0.9', changefreq: 'monthly' },
    { path: '/products', priority: '0.9', changefreq: 'monthly' },
    { path: '/work', priority: '0.8', changefreq: 'monthly' },
    { path: '/blog', priority: '0.9', changefreq: 'daily' },
  ];

  let insights: StoredInsight[] = [];
  let services: StoredService[] = [];
  try {
    const result = await get(CONTENT_PATH, { access: 'private', useCache: false });
    if (result && result.statusCode === 200 && result.stream) {
      const data = (await new Response(result.stream).json()) as {
        insights?: StoredInsight[];
        services?: StoredService[];
      };
      if (Array.isArray(data.insights)) {
        insights = data.insights;
      }
      if (Array.isArray(data.services)) {
        services = data.services;
      }
    }
  } catch {
    // Fall back to static routes if blob is not yet populated
  }

  const urls: string[] = staticPaths.map(
    (item) => `  <url>
    <loc>${escapeXml(origin + item.path)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${item.changefreq}</changefreq>
    <priority>${item.priority}</priority>
  </url>`,
  );

  const serviceSlugs =
    services.length > 0
      ? services
          .map((s) => (s.slug && slugify(s.slug)) || (s.title && slugify(s.title)) || s.id || '')
          .filter(Boolean)
      : DEFAULT_SERVICE_SLUGS;

  const locationAlternates = `    <xhtml:link rel="alternate" hreflang="en-IN" href="${escapeXml(`${origin}/locations/india`)}" />
    <xhtml:link rel="alternate" hreflang="en-US" href="${escapeXml(`${origin}/locations/usa`)}" />
    <xhtml:link rel="alternate" hreflang="en-AE" href="${escapeXml(`${origin}/locations/uae`)}" />
    <xhtml:link rel="alternate" hreflang="en-GB" href="${escapeXml(`${origin}/locations/uk`)}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(`${origin}/`)}" />`;

  for (const locSlug of ['india', 'usa', 'uae', 'uk']) {
    urls.push(`  <url>
    <loc>${escapeXml(`${origin}/locations/${locSlug}`)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
${locationAlternates}
  </url>`);
  }

  for (const sSlug of serviceSlugs) {
    urls.push(`  <url>
    <loc>${escapeXml(`${origin}/services/${sSlug}`)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.85</priority>
  </url>`);
  }

  for (const post of insights) {
    if (post.published === false || post.noIndex === true) continue;
    const slug =
      (post.slug && slugify(post.slug)) ||
      (post.title && slugify(post.title)) ||
      post.id;
    if (!slug) continue;
    const lastmod = (post.updatedAt || post.publishedAt || today).slice(0, 10);
    urls.push(`  <url>
    <loc>${escapeXml(`${origin}/blog/${slug}`)}</loc>
    <lastmod>${escapeXml(lastmod)}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`);
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>`;

  return new Response(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=300, stale-while-revalidate=600',
    },
  });
}
