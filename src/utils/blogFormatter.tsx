import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { sanitizeUrl } from '../store/cmsStore';
import { slugify } from './blogSeo';

export interface ParsedHeading {
  id: string;
  level: 1 | 2 | 3 | 4;
  text: string;
}

/**
 * Parses inline markdown safely into React nodes (zero dangerouslySetInnerHTML):
 * Supports **bold**, *italic*, __underline__, `code`, and [label](https://...).
 */
export function renderInlineFormatting(text: string): React.ReactNode {
  const tokenRegex =
    /(\*\*[^*]+\*\*|__[^_]+__|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  const parts = text.split(tokenRegex);
  if (parts.length === 1) return text;

  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={i} className="font-semibold text-[#011F4B]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('__') && part.endsWith('__') && part.length > 4) {
      return (
        <u key={i} className="decoration-[#06C1A6] decoration-2 underline-offset-4">
          {part.slice(2, -2)}
        </u>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <em key={i} className="italic">
          {part.slice(1, -1)}
        </em>
      );
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code
          key={i}
          className="rounded bg-[#011F4B]/8 px-1.5 py-0.5 font-mono text-[0.88em] text-[#011F4B]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    const linkMatch = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (linkMatch) {
      const [, label, rawHref] = linkMatch;
      const safeHref = rawHref.startsWith('/') ? rawHref : sanitizeUrl(rawHref);
      if (safeHref) {
        const isExternal = safeHref.startsWith('http');
        return (
          <a
            key={i}
            href={safeHref}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noopener noreferrer' : undefined}
            className="font-medium text-[#025682] underline decoration-[#06C1A6]/70 underline-offset-4 hover:text-[#011F4B]"
          >
            {label}
          </a>
        );
      }
      return label;
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}

function detectBlockHeading(trimmed: string): { level: 1 | 2 | 3 | 4; text: string } | null {
  if (trimmed.startsWith('#### ')) return { level: 4, text: trimmed.slice(5).trim() };
  if (trimmed.startsWith('### ')) return { level: 3, text: trimmed.slice(4).trim() };
  if (trimmed.startsWith('## ')) return { level: 2, text: trimmed.slice(3).trim() };
  if (trimmed.startsWith('# ')) return { level: 1, text: trimmed.slice(2).trim() };

  // Smart heading detection for plain pasted articles (single short line ending in ? or numbered title)
  if (!trimmed.includes('\n') && trimmed.length >= 6 && trimmed.length <= 95) {
    if (trimmed.endsWith('?') && !trimmed.includes('. ')) {
      return { level: 2, text: trimmed };
    }
    if (/^\d+\.\s+[A-Z]/.test(trimmed) && !trimmed.endsWith('.')) {
      return { level: 3, text: trimmed };
    }
  }
  return null;
}

const PLACEHOLDER_BLOCKS = new Set([
  '## section heading',
  '### subheading',
  '# main heading',
  '#### minor heading',
  '- key insight one\n- key insight two',
  '- key point one\n- key point two',
  '1. first step\n2. second step',
  '> executive callout or data point.',
  '> key insight or executive quote.',
]);

export function isPlaceholderBlock(block: string): boolean {
  const normalized = block.trim().toLowerCase().replace(/\r\n/g, '\n');
  return PLACEHOLDER_BLOCKS.has(normalized);
}

export function extractRichHeadings(body: string[]): ParsedHeading[] {
  const out: ParsedHeading[] = [];
  for (const raw of body) {
    if (isPlaceholderBlock(raw)) continue;
    const trimmed = raw.trim();
    const h = detectBlockHeading(trimmed);
    if (h && h.text) {
      out.push({ id: slugify(h.text), level: h.level, text: h.text });
    }
  }
  return out;
}

function resolveEmbedUrl(rawUrl: string): { src: string; title: string } | null {
  const safe = sanitizeUrl(rawUrl);
  if (!safe) return null;
  try {
    const u = new URL(safe);
    const host = u.hostname.replace(/^www\./, '').toLowerCase();

    // YouTube watch / shorts / youtu.be
    if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
      const v = u.searchParams.get('v');
      if (v && /^[a-zA-Z0-9_-]{6,20}$/.test(v)) {
        return { src: `https://www.youtube-nocookie.com/embed/${v}`, title: 'YouTube video' };
      }
      const embedMatch = /^\/(embed|shorts)\/([a-zA-Z0-9_-]{6,20})/.exec(u.pathname);
      if (embedMatch) {
        return { src: `https://www.youtube-nocookie.com/embed/${embedMatch[2]}`, title: 'YouTube video' };
      }
    }
    if (host === 'youtu.be') {
      const id = u.pathname.slice(1).split('/')[0];
      if (/^[a-zA-Z0-9_-]{6,20}$/.test(id)) {
        return { src: `https://www.youtube-nocookie.com/embed/${id}`, title: 'YouTube video' };
      }
    }

    // Vimeo
    if (host === 'vimeo.com' || host === 'player.vimeo.com') {
      const m = /(\d{5,15})/.exec(u.pathname);
      if (m) {
        return { src: `https://player.vimeo.com/video/${m[1]}`, title: 'Vimeo video' };
      }
    }

    // Loom
    if (host === 'loom.com') {
      const m = /^\/(share|embed)\/([a-zA-Z0-9]{10,40})/.exec(u.pathname);
      if (m) {
        return { src: `https://www.loom.com/embed/${m[2]}`, title: 'Loom video' };
      }
    }

    // CodePen
    if (host === 'codepen.io' && u.pathname.includes('/embed/')) {
      return { src: safe, title: 'CodePen embed' };
    }
  } catch {
    return null;
  }
  return null;
}

const SAFE_HTML_TAGS = new Set([
  'div',
  'p',
  'span',
  'strong',
  'b',
  'em',
  'i',
  'u',
  'br',
  'hr',
  'ul',
  'ol',
  'li',
  'h3',
  'h4',
  'blockquote',
  'a',
  'img',
  'table',
  'thead',
  'tbody',
  'tr',
  'th',
  'td',
  'code',
  'pre',
]);

/**
 * Strictly sanitizes author-authored HTML blocks using the browser DOMParser
 * with a tight tag & attribute allowlist — blocks <script>, <iframe>, event handlers,
 * and javascript: URLs while allowing clean HTML tables, callouts, and lists.
 */
function sanitizeSafeHtml(rawHtml: string): string {
  if (typeof window === 'undefined' || typeof DOMParser === 'undefined') {
    return '';
  }
  const doc = new DOMParser().parseFromString(rawHtml, 'text/html');

  const cleanNode = (node: Node) => {
    const children = Array.from(node.childNodes);
    for (const child of children) {
      if (child.nodeType === Node.ELEMENT_NODE) {
        const el = child as HTMLElement;
        const tag = el.tagName.toLowerCase();
        if (!SAFE_HTML_TAGS.has(tag)) {
          el.remove();
          continue;
        }
        for (const attr of Array.from(el.attributes)) {
          const name = attr.name.toLowerCase();
          if (name.startsWith('on') || name === 'style' || name === 'srcdoc') {
            el.removeAttribute(attr.name);
            continue;
          }
          if (tag === 'a' && name === 'href') {
            const safe = attr.value.startsWith('/') ? attr.value : sanitizeUrl(attr.value);
            if (!safe) {
              el.removeAttribute('href');
            } else {
              el.setAttribute('href', safe);
              if (safe.startsWith('http')) {
                el.setAttribute('target', '_blank');
                el.setAttribute('rel', 'noopener noreferrer');
              }
            }
            continue;
          }
          if (tag === 'img' && name === 'src') {
            const safe = sanitizeUrl(attr.value);
            if (!safe) {
              el.remove();
              break;
            }
            el.setAttribute('src', safe);
            el.setAttribute('loading', 'lazy');
            continue;
          }
          if (
            name !== 'class' &&
            name !== 'alt' &&
            name !== 'title' &&
            name !== 'colspan' &&
            name !== 'rowspan' &&
            name !== 'target' &&
            name !== 'rel'
          ) {
            el.removeAttribute(attr.name);
          }
        }
        cleanNode(el);
      } else if (child.nodeType === Node.COMMENT_NODE) {
        child.remove();
      }
    }
  };

  cleanNode(doc.body);
  return doc.body.innerHTML;
}

export function renderRichBlogBlock(block: string, idx: number): React.ReactNode {
  if (isPlaceholderBlock(block)) return null;
  const trimmed = block.trim();
  if (!trimmed) return null;

  // Fenced code block: ```lang\n...\n```
  if (trimmed.startsWith('```') && trimmed.endsWith('```') && trimmed.length > 6) {
    const firstNl = trimmed.indexOf('\n');
    const lang = firstNl > 3 ? trimmed.slice(3, firstNl).trim() : 'code';
    const code = firstNl > -1 ? trimmed.slice(firstNl + 1, -3).trimEnd() : trimmed.slice(3, -3);
    return (
      <div
        key={idx}
        className="my-5 overflow-hidden rounded-xl border border-[#011F4B]/15 bg-[#011F4B] text-white"
      >
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#06C1A6]">
          <span>{lang || 'code'}</span>
          <button
            type="button"
            onClick={() => navigator.clipboard?.writeText(code).catch(() => {})}
            className="text-white/70 hover:text-white cursor-pointer"
          >
            Copy
          </button>
        </div>
        <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-white/90">
          <code>{code}</code>
        </pre>
      </div>
    );
  }

  // Safe HTML snippet block: :::html\n...\n:::
  if (trimmed.startsWith(':::html') && trimmed.endsWith(':::')) {
    const inner = trimmed.slice(7, -3).trim();
    const safeHtml = sanitizeSafeHtml(inner);
    if (!safeHtml) return null;
    return (
      <div
        key={idx}
        className="my-5 overflow-x-auto rounded-xl border border-[#011F4B]/10 bg-[#F7F8FA] p-4 text-sm text-[#1E293B] [&_table]:w-full [&_table]:border-collapse [&_th]:border [&_th]:border-[#011F4B]/15 [&_th]:bg-[#011F4B] [&_th]:px-3 [&_th]:py-2 [&_th]:text-left [&_th]:text-xs [&_th]:text-white [&_td]:border [&_td]:border-[#011F4B]/12 [&_td]:bg-white [&_td]:px-3 [&_td]:py-2 [&_a]:text-[#025682] [&_a]:underline"
        dangerouslySetInnerHTML={{ __html: safeHtml }}
      />
    );
  }

  // Safe Video / Widget Embed: [embed](https://youtube.com/...)
  const embedMatch = /^\[embed\]\(([^)]+)\)$/i.exec(trimmed);
  if (embedMatch) {
    const resolved = resolveEmbedUrl(embedMatch[1]);
    if (resolved) {
      return (
        <div
          key={idx}
          className="my-6 overflow-hidden rounded-2xl border border-[#011F4B]/12 bg-[#011F4B] shadow-xs aspect-video"
        >
          <iframe
            src={resolved.src}
            title={resolved.title}
            className="h-full w-full border-0"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            sandbox="allow-scripts allow-same-origin allow-presentation"
          />
        </div>
      );
    }
  }

  // Inline Image: ![Alt text](https://... or /api/media?path=...)
  const imgMatch = /^!\[([^\]]*)\]\(([^)]+)\)$/.exec(trimmed);
  if (imgMatch) {
    const safeSrc = sanitizeUrl(imgMatch[2]);
    if (safeSrc) {
      return (
        <figure
          key={idx}
          className="my-6 overflow-hidden rounded-2xl border border-[#011F4B]/10 bg-[#F7F8FA]"
        >
          <img
            src={safeSrc}
            alt={imgMatch[1] || 'Blog illustration'}
            className="w-full max-h-[460px] object-cover"
            loading="lazy"
            decoding="async"
          />
          {imgMatch[1] && (
            <figcaption className="px-4 py-2 text-xs text-[#011F4B]/55 border-t border-[#011F4B]/8">
              {imgMatch[1]}
            </figcaption>
          )}
        </figure>
      );
    }
  }

  if (trimmed === '---' || trimmed === '***') {
    return <hr key={idx} className="my-8 border-[#011F4B]/10" />;
  }

  const heading = detectBlockHeading(trimmed);
  if (heading) {
    const id = slugify(heading.text);
    if (heading.level === 1) {
      return (
        <h2
          key={idx}
          id={id}
          className="scroll-mt-24 pt-8 pb-1 font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-[#011F4B]"
        >
          {renderInlineFormatting(heading.text)}
        </h2>
      );
    }
    if (heading.level === 2) {
      return (
        <h2
          key={idx}
          id={id}
          className="scroll-mt-24 pt-7 pb-1 font-display text-xl sm:text-2xl font-bold tracking-[-0.015em] text-[#011F4B] border-b border-[#011F4B]/8 pb-2"
        >
          {renderInlineFormatting(heading.text)}
        </h2>
      );
    }
    if (heading.level === 3) {
      return (
        <h3
          key={idx}
          id={id}
          className="scroll-mt-24 pt-5 font-display text-lg sm:text-xl font-bold text-[#011F4B]"
        >
          {renderInlineFormatting(heading.text)}
        </h3>
      );
    }
    return (
      <h4
        key={idx}
        id={id}
        className="scroll-mt-24 pt-4 font-display text-base font-bold uppercase tracking-[0.06em] text-[#025682]"
      >
        {renderInlineFormatting(heading.text)}
      </h4>
    );
  }

  if (trimmed.startsWith('> ')) {
    const cleanQuote = trimmed.replace(/^>\s*/gm, '');
    return (
      <blockquote
        key={idx}
        className="my-6 rounded-r-xl border-l-4 border-[#06C1A6] bg-[#F7F8FA] px-5 py-4 text-[15px] sm:text-base leading-relaxed text-[#011F4B]/85"
      >
        {renderInlineFormatting(cleanQuote)}
      </blockquote>
    );
  }

  const rawLines = trimmed.split('\n').filter((l) => l.trim().length > 0);
  if (
    rawLines.length > 0 &&
    rawLines.every((l) => /^\s*([-*•])\s+/.test(l))
  ) {
    return (
      <ul key={idx} className="my-4 space-y-2.5 pl-1">
        {rawLines.map((line, i) => {
          const isNested = /^\s{2,}[-*•]\s+/.test(line);
          const content = line.replace(/^\s*[-*•]\s+/, '').trim();
          return (
            <li
              key={i}
              className={`flex items-start gap-2.5 text-[15px] sm:text-[17px] leading-[1.75] text-[#1E293B] ${
                isNested ? 'pl-6 text-[14px] sm:text-[15px] text-[#334155]' : ''
              }`}
            >
              <CheckCircle2
                className={`shrink-0 mt-1.5 ${
                  isNested ? 'h-3.5 w-3.5 text-[#025682]' : 'h-4 w-4 text-[#06C1A6]'
                }`}
              />
              <span>{renderInlineFormatting(content)}</span>
            </li>
          );
        })}
      </ul>
    );
  }

  const lines = rawLines.map((l) => l.trim());

  if (lines.length > 1 && lines.every((l) => /^\d+\.\s+/.test(l))) {
    return (
      <ol key={idx} className="my-4 space-y-2.5 list-decimal pl-6 text-[15px] sm:text-[17px] leading-[1.75] text-[#1E293B]">
        {lines.map((line, i) => (
          <li key={i} className="pl-1">
            {renderInlineFormatting(line.replace(/^\d+\.\s+/, '').trim())}
          </li>
        ))}
      </ol>
    );
  }

  return (
    <p key={idx} className="text-[15px] sm:text-[17px] leading-[1.85] text-[#1E293B]">
      {renderInlineFormatting(trimmed)}
    </p>
  );
}

export interface ReadabilityReport {
  score: number;
  gradeLabel: 'Excellent' | 'Good' | 'Needs Polish';
  wordCount: number;
  avgSentenceWords: number;
  longParagraphs: number;
  headingCount: number;
  duplicateH1: boolean;
  checks: {
    id: string;
    label: string;
    status: 'pass' | 'warn' | 'fail';
    detail: string;
  }[];
}

/**
 * Yoast-style Readability & Heading Structure analyzer for the Admin Blog Editor.
 */
export function evaluateReadability(body: string[]): ReadabilityReport {
  const headings = extractRichHeadings(body);
  const duplicateH1 = body.some((b) => b.trim().startsWith('# '));
  const proseBlocks = body.filter((b) => {
    const t = b.trim();
    return t && !detectBlockHeading(t) && t !== '---';
  });

  const plainText = proseBlocks.join(' ').replace(/[*_`[\]()#>-]/g, ' ').trim();
  const words = plainText ? plainText.split(/\s+/).filter(Boolean) : [];
  const sentences = plainText
    ? plainText.split(/[.!?]+/).map((s) => s.trim()).filter(Boolean)
    : [];

  const wordCount = words.length;
  const avgSentenceWords = sentences.length > 0 ? Math.round(wordCount / sentences.length) : 0;
  const longParagraphs = proseBlocks.filter((p) => p.split(/\s+/).length > 120).length;

  const checks: ReadabilityReport['checks'] = [
    {
      id: 'single-h1',
      label: 'Single H1 Heading (SEO Standard)',
      status: duplicateH1 ? 'fail' : 'pass',
      detail: duplicateH1
        ? 'Avoid "# H1" inside body — your Article Headline is already the page H1. Use H2/H3 instead.'
        : 'Clean hierarchy: Article Headline is the sole H1.',
    },
    {
      id: 'subheadings',
      label: 'Subheading Distribution (H2 / H3)',
      status:
        headings.length >= Math.max(2, Math.floor(wordCount / 300))
          ? 'pass'
          : headings.length >= 1
            ? 'warn'
            : 'fail',
      detail: `${headings.length} subheading(s) across ${wordCount} words — aim for 1 H2/H3 every 250–300 words.`,
    },
    {
      id: 'sentence-len',
      label: 'Sentence Length (Target ≤ 20 words)',
      status:
        avgSentenceWords === 0
          ? 'warn'
          : avgSentenceWords <= 20
            ? 'pass'
            : avgSentenceWords <= 26
              ? 'warn'
              : 'fail',
      detail:
        avgSentenceWords === 0
          ? 'Start writing to measure sentence readability.'
          : `Average ${avgSentenceWords} words/sentence — shorter sentences boost mobile readability.`,
    },
    {
      id: 'para-len',
      label: 'Scannable Paragraphs (≤ 120 words)',
      status: longParagraphs === 0 ? 'pass' : longParagraphs <= 2 ? 'warn' : 'fail',
      detail:
        longParagraphs === 0
          ? 'All paragraphs are crisp and scannable.'
          : `${longParagraphs} paragraph(s) exceed 120 words — break them up for WordPress-style readability.`,
    },
  ];

  const earned = checks.reduce(
    (sum, c) => sum + (c.status === 'pass' ? 25 : c.status === 'warn' ? 12 : 0),
    0,
  );
  const score = Math.min(100, earned);
  const gradeLabel = score >= 80 ? 'Excellent' : score >= 55 ? 'Good' : 'Needs Polish';

  return {
    score,
    gradeLabel,
    wordCount,
    avgSentenceWords,
    longParagraphs,
    headingCount: headings.length,
    duplicateH1,
    checks,
  };
}
