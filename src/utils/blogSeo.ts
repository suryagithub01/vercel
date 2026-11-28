import type { ManagedInsight } from '../store/cmsStore';
import type { ServiceItem } from '../data/siteData';
import type { LocationProfile } from '../data/locationsData';

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 90);
}

export function getArticleSlug(article: { id: string; slug?: string; title: string }): string {
  return (article.slug && slugify(article.slug)) || slugify(article.title) || article.id;
}

export function getServiceSlug(service: { id: string; slug?: string; title: string }): string {
  return (service.slug && slugify(service.slug)) || slugify(service.title) || service.id;
}

/**
 * Returns the article's uploaded/custom featured image, or automatically selects
 * a matching high-resolution branded editorial cover so every blog card & article
 * always renders a crisp picture with zero broken/empty slots.
 */
export function getArticleCoverImage(article: {
  featuredImage?: string;
  category?: string;
  title?: string;
}): string {
  const raw = (article.featuredImage || '').trim();
  if (raw) {
    if (raw.startsWith('/api/media?path=media') || /^\/images\/[a-zA-Z0-9._-]+$/.test(raw)) {
      return raw;
    }
    try {
      const parsed = new URL(raw);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        return parsed.toString();
      }
    } catch {
      // fall through to smart category cover
    }
  }
  const haystack = `${article.category || ''} ${article.title || ''}`.toLowerCase();
  if (haystack.includes('crm') || haystack.includes('erp') || haystack.includes('saas') || haystack.includes('software')) {
    return '/images/blog-saas.svg';
  }
  if (haystack.includes('seo') || haystack.includes('paid') || haystack.includes('performance') || haystack.includes('ads')) {
    return '/images/blog-seo.svg';
  }
  if (haystack.includes('content') || haystack.includes('editorial') || haystack.includes('authority')) {
    return '/images/blog-content.svg';
  }
  return '/images/blog-brand.svg';
}

export function countWords(body: string[]): number {
  const joined = body.join(' ').replace(/^#+\s*/gm, ' ').trim();
  if (!joined) return 0;
  return joined.split(/\s+/).filter(Boolean).length;
}

export function estimateReadTime(body: string[]): string {
  const words = countWords(body);
  const mins = Math.max(1, Math.ceil(words / 220));
  return `${mins} min read`;
}

export interface TocHeading {
  id: string;
  level: 2 | 3;
  text: string;
}

export function extractHeadings(body: string[]): TocHeading[] {
  const headings: TocHeading[] = [];
  for (const block of body) {
    const trimmed = block.trim();
    if (trimmed.startsWith('### ')) {
      const text = trimmed.slice(4).trim();
      if (text) headings.push({ id: slugify(text), level: 3, text });
    } else if (trimmed.startsWith('## ')) {
      const text = trimmed.slice(3).trim();
      if (text) headings.push({ id: slugify(text), level: 2, text });
    }
  }
  return headings;
}

export interface SeoCheckItem {
  id: string;
  label: string;
  status: 'pass' | 'warn' | 'fail';
  detail: string;
}

export interface SeoEvaluation {
  score: number;
  wordCount: number;
  checks: SeoCheckItem[];
}

/**
 * Evaluates a blog post against Google Search Essentials, Helpful Content,
 * and E-E-A-T (Experience, Expertise, Authoritativeness, Trustworthiness) guidelines.
 */
export function evaluateBlogSeo(article: Partial<ManagedInsight>): SeoEvaluation {
  const title = (article.seoTitle || article.title || '').trim();
  const metaDesc = (article.metaDescription || article.excerpt || '').trim();
  const slug = slugify(article.slug || article.title || '');
  const kw = (article.focusKeyword || '').trim().toLowerCase();
  const body = Array.isArray(article.body) ? article.body : [];
  const words = countWords(body);
  const headings = extractHeadings(body);
  const hasImage = Boolean((article.featuredImage || '').trim());
  const hasAlt = Boolean((article.featuredImageAlt || '').trim());
  const hasAuthor = Boolean((article.authorName || '').trim() && (article.authorRole || '').trim());
  const hasTakeaways = Array.isArray(article.keyTakeaways) && article.keyTakeaways.filter(Boolean).length > 0;
  const hasFaqs = Array.isArray(article.faqs) && article.faqs.filter((f) => f.question.trim() && f.answer.trim()).length > 0;

  const checks: SeoCheckItem[] = [
    {
      id: 'seo-title',
      label: 'SEO Title Length (35–60 chars)',
      status: title.length >= 35 && title.length <= 60 ? 'pass' : title.length >= 20 && title.length <= 70 ? 'warn' : 'fail',
      detail: `${title.length} chars — Google typically displays 50–60 characters.`,
    },
    {
      id: 'meta-desc',
      label: 'Meta Description (120–160 chars)',
      status: metaDesc.length >= 120 && metaDesc.length <= 160 ? 'pass' : metaDesc.length >= 70 && metaDesc.length <= 175 ? 'warn' : 'fail',
      detail: `${metaDesc.length} chars — write a compelling 120–160 char search summary.`,
    },
    {
      id: 'focus-kw',
      label: 'Focus Keyword in Title, Description & Slug',
      status: !kw
        ? 'warn'
        : title.toLowerCase().includes(kw) && slug.includes(slugify(kw)) && metaDesc.toLowerCase().includes(kw)
          ? 'pass'
          : title.toLowerCase().includes(kw) || slug.includes(slugify(kw))
            ? 'warn'
            : 'fail',
      detail: !kw
        ? 'Add a primary focus keyword to target search intent.'
        : `Checking "${article.focusKeyword}" in title, meta description, and /blog/${slug}.`,
    },
    {
      id: 'eeat-author',
      label: 'Google E-E-A-T Author Credentials',
      status: hasAuthor ? 'pass' : 'fail',
      detail: hasAuthor
        ? `By ${article.authorName} (${article.authorRole}) — signals expertise & trust.`
        : 'Add Author Name & Role/Credentials for Google E-E-A-T compliance.',
    },
    {
      id: 'headings',
      label: 'Structured H2/H3 Subheadings (##)',
      status: headings.length >= 2 ? 'pass' : headings.length === 1 ? 'warn' : 'fail',
      detail:
        headings.length >= 2
          ? `${headings.length} subheadings detected (auto-builds Table of Contents).`
          : 'Use "## Section Title" on its own paragraph to structure content for readers & Google.',
    },
    {
      id: 'depth',
      label: 'Helpful Content Depth (≥ 300 words)',
      status: words >= 300 ? 'pass' : words >= 120 ? 'warn' : 'fail',
      detail: `${words} words — original, in-depth articles rank stronger under Google Helpful Content.`,
    },
    {
      id: 'image-alt',
      label: 'Featured Image & Descriptive Alt Text',
      status: hasImage && hasAlt ? 'pass' : hasImage ? 'warn' : 'warn',
      detail:
        hasImage && hasAlt
          ? 'Featured image + alt text set (enables Open Graph & Google Discover rich cards).'
          : hasImage
            ? 'Add descriptive Alt Text for accessibility and Google Image SEO.'
            : 'Optional: add a high-res 1200×630 featured image URL for social & Google Discover.',
    },
    {
      id: 'rich-schema',
      label: 'AI Overview Takeaways & FAQ Schema',
      status: hasTakeaways && hasFaqs ? 'pass' : hasTakeaways || hasFaqs ? 'warn' : 'warn',
      detail:
        hasTakeaways && hasFaqs
          ? 'Key Takeaways + FAQPage JSON-LD active for rich snippets & AI Overviews.'
          : 'Add Key Takeaways and FAQ Q&As to qualify for Google rich results & AI Overviews.',
    },
  ];

  const earned = checks.reduce(
    (sum, c) => sum + (c.status === 'pass' ? 12.5 : c.status === 'warn' ? 6 : 0),
    0,
  );

  return {
    score: Math.min(100, Math.round(earned)),
    wordCount: words,
    checks,
  };
}

function upsertMeta(selector: string, attrName: 'name' | 'property', attrVal: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrVal);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let el = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function upsertJsonLd(schemas: Record<string, unknown>[]) {
  const id = 'veralica-dynamic-jsonld';
  let el = document.getElementById(id) as HTMLScriptElement | null;
  if (schemas.length === 0) {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement('script');
    el.id = id;
    el.type = 'application/ld+json';
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(
    schemas.length === 1 ? schemas[0] : { '@context': 'https://schema.org', '@graph': schemas },
  );
}

export function applyArticleSeo(article: ManagedInsight) {
  const origin = window.location.origin;
  const slug = getArticleSlug(article);
  const canonicalUrl = (article.canonicalUrl || '').trim() || `${origin}/blog/${slug}`;
  const title = (article.seoTitle || article.title).trim();
  const description = (article.metaDescription || article.excerpt).trim();
  const robots = article.noIndex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large';
  const rawImg = (article.featuredImage || '').trim();
  const image = rawImg
    ? rawImg.startsWith('/')
      ? `${origin}${rawImg}`
      : rawImg
    : `${origin}/veralica-logo.png`;
  const authorName = (article.authorName || 'Veralica Strategy Desk').trim();
  const authorRole = (article.authorRole || 'Brand & Growth Advisory').trim();
  const publishedIso = article.publishedAt || new Date().toISOString();
  const modifiedIso = article.updatedAt || publishedIso;

  document.title = `${title} | VERALICA`;
  upsertMeta('meta[name="description"]', 'name', 'description', description);
  upsertMeta('meta[name="robots"]', 'name', 'robots', robots);
  upsertCanonical(canonicalUrl);

  // Open Graph
  upsertMeta('meta[property="og:type"]', 'property', 'og:type', 'article');
  upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
  upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
  upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  upsertMeta('meta[property="og:image"]', 'property', 'og:image', image);
  upsertMeta('meta[property="og:site_name"]', 'property', 'og:site_name', 'VERALICA');

  // Twitter Card
  upsertMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
  upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
  upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
  upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', image);

  // Structured Data (BlogPosting + BreadcrumbList + optional FAQPage)
  const schemas: Record<string, unknown>[] = [
    {
      '@type': 'BlogPosting',
      headline: title,
      description,
      image: [image],
      datePublished: publishedIso,
      dateModified: modifiedIso,
      wordCount: countWords(article.body),
      articleSection: article.category,
      keywords: [article.focusKeyword, ...(article.tags || [])].filter(Boolean).join(', '),
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': canonicalUrl,
      },
      author: {
        '@type': 'Person',
        name: authorName,
        jobTitle: authorRole,
      },
      publisher: {
        '@type': 'Organization',
        name: 'VERALICA',
        logo: {
          '@type': 'ImageObject',
          url: `${origin}/veralica-logo.png`,
        },
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${origin}/blog` },
        { '@type': 'ListItem', position: 3, name: article.title, item: canonicalUrl },
      ],
    },
  ];

  const validFaqs = (article.faqs || []).filter(
    (f) => f.question.trim() && f.answer.trim(),
  );
  if (validFaqs.length > 0) {
    schemas.push({
      '@type': 'FAQPage',
      mainEntity: validFaqs.map((f) => ({
        '@type': 'Question',
        name: f.question.trim(),
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.answer.trim(),
        },
      })),
    });
  }

  upsertJsonLd(schemas);
}

export function applyServiceSeo(service: ServiceItem) {
  const origin = window.location.origin;
  const slug = getServiceSlug(service);
  const canonicalUrl = `${origin}/services/${slug}`;
  const title = (service.seoTitle || `${service.title} Agency & Advisory`).trim();
  const description = (service.metaDescription || service.fullDescription || service.shortDescription).trim();
  const keywords = (service.keywords || [service.title, 'Digital Marketing', 'Veralica']).join(', ');

  document.title = `${title} | Veralica`;
  upsertMeta('meta[name="description"]', 'name', 'description', description);
  upsertMeta('meta[name="keywords"]', 'name', 'keywords', keywords);
  upsertMeta('meta[name="robots"]', 'name', 'robots', 'index, follow, max-image-preview:large');
  upsertCanonical(canonicalUrl);

  upsertMeta('meta[property="og:type"]', 'property', 'og:type', 'website');
  upsertMeta('meta[property="og:title"]', 'property', 'og:title', `${title} | Veralica`);
  upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
  upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  upsertMeta('meta[property="og:image"]', 'property', 'og:image', `${origin}/veralica-logo.png`);

  upsertMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
  upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', `${title} | Veralica`);
  upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);

  upsertJsonLd([
    {
      '@type': 'Service',
      name: service.title,
      serviceType: service.title,
      description,
      url: canonicalUrl,
      provider: {
        '@type': 'Organization',
        name: 'Veralica',
        url: origin,
        logo: `${origin}/veralica-logo.png`,
      },
      areaServed: ['United States', 'India', 'United Kingdom', 'United Arab Emirates', 'Global'],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: `${service.title} Deliverables`,
        itemListElement: service.deliverables.map((del) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: del,
          },
        })),
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
        { '@type': 'ListItem', position: 2, name: 'Services', item: `${origin}/services` },
        { '@type': 'ListItem', position: 3, name: service.title, item: canonicalUrl },
      ],
    },
  ]);
}

function upsertHreflangLinks(origin: string) {
  document.querySelectorAll('link[data-veralica-hreflang="true"]').forEach((el) => el.remove());
  const entries: { hreflang: string; href: string }[] = [
    { hreflang: 'en-IN', href: `${origin}/locations/india` },
    { hreflang: 'en-US', href: `${origin}/locations/usa` },
    { hreflang: 'en-AE', href: `${origin}/locations/uae` },
    { hreflang: 'en-GB', href: `${origin}/locations/uk` },
    { hreflang: 'x-default', href: `${origin}/` },
  ];
  for (const item of entries) {
    const link = document.createElement('link');
    link.rel = 'alternate';
    link.hreflang = item.hreflang;
    link.href = item.href;
    link.setAttribute('data-veralica-hreflang', 'true');
    document.head.appendChild(link);
  }
}

export function applyLocationSeo(location: LocationProfile) {
  const origin = window.location.origin;
  const canonicalUrl = `${origin}/locations/${location.slug}`;
  const title = `${location.seoTitle} | Veralica`;
  const description = location.metaDescription;
  const keywords = location.keywords.join(', ');

  document.title = title;
  upsertMeta('meta[name="description"]', 'name', 'description', description);
  upsertMeta('meta[name="keywords"]', 'name', 'keywords', keywords);
  upsertMeta('meta[name="robots"]', 'name', 'robots', 'index, follow, max-image-preview:large');
  upsertCanonical(canonicalUrl);
  upsertHreflangLinks(origin);

  upsertMeta('meta[property="og:type"]', 'property', 'og:type', 'website');
  upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
  upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
  upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  upsertMeta('meta[property="og:image"]', 'property', 'og:image', `${origin}/veralica-logo.png`);

  upsertMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
  upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
  upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);

  upsertJsonLd([
    {
      '@type': 'ProfessionalService',
      name: `Veralica — ${location.country}`,
      description,
      url: canonicalUrl,
      logo: `${origin}/veralica-logo.png`,
      priceRange: '$$$',
      currenciesAccepted: location.currency,
      areaServed: {
        '@type': 'Country',
        name: location.country,
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
        { '@type': 'ListItem', position: 2, name: location.country, item: canonicalUrl },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: location.faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.answer,
        },
      })),
    },
  ]);
}

export function clearArticleSeo(defaultTitle: string, defaultDescription: string) {
  const origin = window.location.origin;
  document.title = defaultTitle;
  upsertMeta('meta[name="description"]', 'name', 'description', defaultDescription);
  upsertMeta('meta[name="robots"]', 'name', 'robots', 'index, follow, max-image-preview:large');
  upsertCanonical(`${origin}${window.location.pathname}`);
  upsertHreflangLinks(origin);
  upsertMeta('meta[property="og:type"]', 'property', 'og:type', 'website');
  upsertMeta('meta[property="og:title"]', 'property', 'og:title', defaultTitle);
  upsertMeta('meta[property="og:description"]', 'property', 'og:description', defaultDescription);
  upsertJsonLd([
    {
      '@type': 'Organization',
      name: 'Veralica',
      url: origin,
      logo: `${origin}/veralica-logo.png`,
      description: defaultDescription,
      areaServed: ['India', 'United States', 'United Arab Emirates', 'United Kingdom'],
    },
    {
      '@type': 'WebSite',
      name: 'Veralica',
      url: origin,
    },
  ]);
}
