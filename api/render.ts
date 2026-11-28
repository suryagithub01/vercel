import fs from 'node:fs';
import path from 'node:path';
import { get } from '@vercel/blob';

const CONTENT_PATH = 'cms/site-content-v1.json';

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 90);
}

const LOCATION_META: Record<
  string,
  { country: string; title: string; description: string; keywords: string; currency: string }
> = {
  india: {
    country: 'India',
    title: 'Digital Marketing, SEO & Brand Strategy Agency in India | Veralica',
    description:
      'Veralica partners with ambitious Indian enterprises, SaaS companies, D2C brands, and B2B leaders across Mumbai, Bengaluru, and Delhi NCR for SEO, brand positioning, and ROI-driven growth.',
    keywords: 'digital marketing agency India, SEO agency India, brand strategy agency India, B2B performance marketing Mumbai Bengaluru Delhi',
    currency: 'INR',
  },
  usa: {
    country: 'United States',
    title: 'B2B Digital Marketing, SEO & Brand Strategy Agency in the USA | Veralica',
    description:
      'Strategy-led digital marketing, enterprise SEO, brand architecture, and Google/LinkedIn performance acquisition for ambitious mid-market and enterprise companies across the United States.',
    keywords: 'B2B digital marketing agency USA, enterprise SEO agency United States, brand strategy consultancy New York, performance marketing agency US',
    currency: 'USD',
  },
  uae: {
    country: 'United Arab Emirates',
    title: 'Digital Marketing, SEO & Brand Strategy Agency in Dubai & UAE | Veralica',
    description:
      'Luxury-grade brand architecture, technical SEO, and high-net-worth lead generation for enterprises, real estate, FinTech, and hospitality leaders in Dubai, Abu Dhabi, and the UAE.',
    keywords: 'digital marketing agency Dubai, SEO agency UAE, brand strategy agency Dubai Abu Dhabi, real estate performance marketing Dubai',
    currency: 'AED',
  },
  uk: {
    country: 'United Kingdom',
    title: 'Digital Marketing, SEO & Brand Strategy Agency in the UK & London | Veralica',
    description:
      'Strategy-first digital marketing, technical SEO, brand positioning, and privacy-compliant performance growth for B2B and enterprise businesses across London and the United Kingdom.',
    keywords: 'digital marketing agency UK, SEO agency London, B2B brand strategy UK, performance marketing agency United Kingdom',
    currency: 'GBP',
  },
};

const SERVICE_META: Record<string, { title: string; description: string; keywords: string }> = {
  'brand-strategy': {
    title: 'Brand Strategy & Positioning Advisory | Veralica',
    description: 'Strategic brand positioning, executive messaging architecture, and institutional identity systems engineered to separate your business from competitors.',
    keywords: 'brand strategy agency, B2B brand positioning, brand architecture, messaging strategy',
  },
  'search-engine-optimization': {
    title: 'Technical SEO & Organic Search Growth Agency | Veralica',
    description: 'Technical SEO, commercial-intent keyword strategy, Core Web Vitals optimization, and authority building to rank where high-intent buyers search.',
    keywords: 'SEO agency, technical SEO services, enterprise SEO, B2B search engine optimization',
  },
  'performance-marketing': {
    title: 'Performance Marketing, Google Ads & Paid Acquisition | Veralica',
    description: 'ROI-driven Google Ads, Meta Ads, LinkedIn acquisition funnels, and server-side attribution engineered around CAC and qualified pipeline.',
    keywords: 'performance marketing agency, Google Ads management, paid media acquisition, B2B lead generation',
  },
  'content-marketing': {
    title: 'B2B Content Marketing & Thought Leadership | Veralica',
    description: 'Original thought leadership, authoritative whitepapers, SEO editorial hubs, and executive brand storytelling that educate buyers and accelerate pipeline.',
    keywords: 'content marketing agency, B2B thought leadership, SEO content strategy, editorial marketing',
  },
  'web-design-development': {
    title: 'Web Design, UI/UX & High-Speed Web Development | Veralica',
    description: 'Modern, conversion-engineered websites and digital flagships built for speed, Core Web Vitals, SEO architecture, and enterprise credibility.',
    keywords: 'web design agency, custom web development, conversion rate optimization, enterprise website development',
  },
  'digital-marketing': {
    title: 'Full-Service Digital Marketing & Growth Retainer | Veralica',
    description: 'Integrated digital marketing programs uniting brand strategy, SEO, paid acquisition, content, and analytics for compounding revenue growth.',
    keywords: 'digital marketing agency, full-service growth marketing, integrated digital strategy, growth advisory',
  },
  'social-media-brand-authority': {
    title: 'Social Media Strategy & Founder Brand Authority | Veralica',
    description: 'Executive LinkedIn positioning, curated institutional social channels, and high-trust audience growth systems that convert authority into pipeline.',
    keywords: 'social media marketing agency, founder personal branding, LinkedIn executive branding, brand authority',
  },
};

function readIndexHtml(): string {
  const candidates = [
    path.join(process.cwd(), 'dist', 'index.html'),
    path.join(process.cwd(), 'index.html'),
  ];
  for (const p of candidates) {
    if (fs.existsSync(p)) {
      return fs.readFileSync(p, 'utf8');
    }
  }
  return '<!doctype html><html lang="en"><head><meta charset="UTF-8" /><title>Veralica</title></head><body><div id="root"></div></body></html>';
}

export async function GET(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const origin = url.origin;
  const rawPath = (url.searchParams.get('path') || '/').replace(/\/+$/, '') || '/';
  const cleanPath = rawPath.toLowerCase();

  let title = 'VERALICA — Digital Marketing, Brand Strategy & Growth';
  let description =
    'Veralica combines strategy, creativity, and performance marketing to help ambitious businesses across India, USA, UAE, and UK build stronger brands and measurable growth.';
  let keywords =
    'digital marketing agency, brand strategy, enterprise SEO, performance marketing, India, USA, UAE, UK';
  let ogType = 'website';
  let image = `${origin}/veralica-logo.png`;
  let robots = 'index, follow, max-image-preview:large';
  let canonical = `${origin}${cleanPath === '/' ? '/' : cleanPath}`;

  let jsonLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        name: 'Veralica',
        url: origin,
        logo: `${origin}/veralica-logo.png`,
        description,
        areaServed: ['India', 'United States', 'United Arab Emirates', 'United Kingdom'],
      },
      {
        '@type': 'WebSite',
        name: 'Veralica',
        url: origin,
      },
    ],
  };

  if (cleanPath === '/admin' || cleanPath === '/login' || cleanPath === '/cms-login') {
    title = 'VERALICA CMS — Executive Command Portal';
    robots = 'noindex, nofollow';
  } else if (cleanPath === '/products') {
    title = 'Veralica CRM & ERP — Enterprise SaaS Software Suite | Veralica';
    description =
      'Explore Veralica CRM and Veralica ERP — cloud-native enterprise software built for pipeline velocity, client portals, invoicing, and operational clarity.';
    keywords = 'Veralica CRM, Veralica ERP, agency CRM software, enterprise ERP SaaS, India USA UAE UK';
  } else if (cleanPath === '/services') {
    title = 'Digital Marketing, SEO & Brand Strategy Services | Veralica';
    description =
      'Seven integrated growth practices: Brand Strategy, Technical SEO, Performance Marketing, Content Marketing, Web Design & Development, and Social Authority.';
  } else if (cleanPath === '/blog' || cleanPath === '/insights') {
    title = 'Blog & Growth Playbooks — SEO, Brand Strategy & Marketing | Veralica';
    description =
      'Original strategy memos, SEO playbooks, and growth frameworks from Veralica partners serving India, USA, UAE, and UK.';
  } else if (cleanPath.startsWith('/locations/')) {
    const slug = cleanPath.slice('/locations/'.length);
    const loc = LOCATION_META[slug];
    if (loc) {
      title = loc.title;
      description = loc.description;
      keywords = loc.keywords;
      jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'ProfessionalService',
        name: `Veralica — ${loc.country}`,
        description: loc.description,
        url: canonical,
        logo: `${origin}/veralica-logo.png`,
        currenciesAccepted: loc.currency,
        areaServed: { '@type': 'Country', name: loc.country },
      };
    }
  } else if (cleanPath.startsWith('/services/')) {
    const slug = cleanPath.slice('/services/'.length);
    const svc = SERVICE_META[slug];
    if (svc) {
      title = svc.title;
      description = svc.description;
      keywords = svc.keywords;
      jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: svc.title.replace(' | Veralica', ''),
        description: svc.description,
        url: canonical,
        provider: { '@type': 'Organization', name: 'Veralica', url: origin },
        areaServed: ['India', 'United States', 'United Arab Emirates', 'United Kingdom'],
      };
    }
  } else if (cleanPath.startsWith('/blog/') || cleanPath.startsWith('/insights/')) {
    const slug = cleanPath.startsWith('/blog/')
      ? cleanPath.slice('/blog/'.length)
      : cleanPath.slice('/insights/'.length);
    try {
      const result = await get(CONTENT_PATH, { access: 'private', useCache: false });
      if (result && result.statusCode === 200 && result.stream) {
        const data = (await new Response(result.stream).json()) as {
          insights?: Array<{
            id?: string;
            slug?: string;
            title?: string;
            seoTitle?: string;
            metaDescription?: string;
            excerpt?: string;
            focusKeyword?: string;
            tags?: string[];
            featuredImage?: string;
            authorName?: string;
            authorRole?: string;
            publishedAt?: string;
            updatedAt?: string;
            noIndex?: boolean;
          }>;
        };
        const post = (data.insights || []).find(
          (p) =>
            (p.slug && slugify(p.slug) === slug) ||
            (p.title && slugify(p.title) === slug) ||
            (p.id && p.id.toLowerCase() === slug),
        );
        if (post) {
          title = `${post.seoTitle || post.title || 'Article'} | Veralica`;
          description = post.metaDescription || post.excerpt || description;
          keywords = [post.focusKeyword, ...(post.tags || [])].filter(Boolean).join(', ') || keywords;
          ogType = 'article';
          if (post.featuredImage) {
            image = post.featuredImage.startsWith('/')
              ? `${origin}${post.featuredImage}`
              : post.featuredImage;
          }
          if (post.noIndex) robots = 'noindex, nofollow';
          jsonLd = {
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: post.seoTitle || post.title,
            description,
            image: [image],
            datePublished: post.publishedAt || new Date().toISOString(),
            dateModified: post.updatedAt || post.publishedAt || new Date().toISOString(),
            author: {
              '@type': 'Person',
              name: post.authorName || 'Veralica Strategy Desk',
              jobTitle: post.authorRole || 'Brand & Growth Advisory',
            },
            publisher: {
              '@type': 'Organization',
              name: 'Veralica',
              logo: { '@type': 'ImageObject', url: `${origin}/veralica-logo.png` },
            },
            mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
          };
        }
      }
    } catch {
      // keep default meta if blob unavailable
    }
  }

  const headInjection = `
    <meta name="keywords" content="${escapeHtml(keywords)}" />
    <meta name="robots" content="${escapeHtml(robots)}" />
    <link rel="canonical" href="${escapeHtml(canonical)}" />
    <link rel="alternate" hreflang="en-IN" href="${escapeHtml(`${origin}/locations/india`)}" />
    <link rel="alternate" hreflang="en-US" href="${escapeHtml(`${origin}/locations/usa`)}" />
    <link rel="alternate" hreflang="en-AE" href="${escapeHtml(`${origin}/locations/uae`)}" />
    <link rel="alternate" hreflang="en-GB" href="${escapeHtml(`${origin}/locations/uk`)}" />
    <link rel="alternate" hreflang="x-default" href="${escapeHtml(`${origin}/`)}" />
    <meta property="og:type" content="${escapeHtml(ogType)}" />
    <meta property="og:site_name" content="Veralica" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta property="og:url" content="${escapeHtml(canonical)}" />
    <meta property="og:image" content="${escapeHtml(image)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(title)}" />
    <meta name="twitter:description" content="${escapeHtml(description)}" />
    <meta name="twitter:image" content="${escapeHtml(image)}" />
    <script id="veralica-ssr-jsonld" type="application/ld+json">${JSON.stringify(jsonLd)}</script>
  `;

  let html = readIndexHtml();
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"[^>]*>/i,
    `<meta name="description" content="${escapeHtml(description)}" />`,
  );
  html = html.replace('</head>', `${headInjection}\n  </head>`);

  return new Response(html, {
    status: 200,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'public, max-age=0, must-revalidate',
    },
  });
}
