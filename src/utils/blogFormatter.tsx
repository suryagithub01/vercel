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

export function renderRichBlogBlock(block: string, idx: number): React.ReactNode {
  if (isPlaceholderBlock(block)) return null;
  const trimmed = block.trim();
  if (!trimmed) return null;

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

  const lines = trimmed
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  if (lines.length > 0 && lines.every((l) => l.startsWith('- ') || l.startsWith('* '))) {
    return (
      <ul key={idx} className="my-4 space-y-2.5 pl-1">
        {lines.map((line, i) => (
          <li
            key={i}
            className="flex items-start gap-2.5 text-[15px] sm:text-[17px] leading-[1.75] text-[#1E293B]"
          >
            <CheckCircle2 className="h-4 w-4 text-[#06C1A6] shrink-0 mt-1.5" />
            <span>{renderInlineFormatting(line.slice(2).trim())}</span>
          </li>
        ))}
      </ul>
    );
  }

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
