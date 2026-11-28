import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  HelpCircle,
  Link2,
  List,
  UserCheck,
} from 'lucide-react';
import { ManagedInsight } from '../store/cmsStore';
import {
  applyArticleSeo,
  extractHeadings,
  getArticleCoverImage,
  getArticleSlug,
  slugify,
} from '../utils/blogSeo';

interface BlogArticlePageProps {
  article: ManagedInsight;
  allArticles: ManagedInsight[];
  onNavigate: (path: string) => void;
  onOpenContact: (presetService?: string) => void;
}

/**
 * Renders structured blog paragraphs safely without dangerouslySetInnerHTML:
 * - "## Heading" -> <h2> with anchor ID
 * - "### Subheading" -> <h3> with anchor ID
 * - Lines starting with "- " -> <ul><li>
 * - Lines starting with "> " -> <blockquote>
 */
function renderSafeBlock(block: string, idx: number): React.ReactNode {
  const trimmed = block.trim();
  if (!trimmed) return null;

  if (trimmed.startsWith('### ')) {
    const text = trimmed.slice(4).trim();
    return (
      <h3
        key={idx}
        id={slugify(text)}
        className="scroll-mt-24 pt-4 font-display text-xl font-bold text-[#011F4B]"
      >
        {text}
      </h3>
    );
  }

  if (trimmed.startsWith('## ')) {
    const text = trimmed.slice(3).trim();
    return (
      <h2
        key={idx}
        id={slugify(text)}
        className="scroll-mt-24 pt-6 font-display text-2xl font-bold tracking-[-0.015em] text-[#011F4B]"
      >
        {text}
      </h2>
    );
  }

  if (trimmed.startsWith('> ')) {
    return (
      <blockquote
        key={idx}
        className="my-4 rounded-r-xl border-l-4 border-[#06C1A6] bg-[#F7F8FA] px-5 py-4 text-sm sm:text-base italic leading-relaxed text-[#011F4B]/85"
      >
        {trimmed.replace(/^>\s*/gm, '')}
      </blockquote>
    );
  }

  const lines = trimmed.split('\n').map((l) => l.trim()).filter(Boolean);
  if (lines.length > 0 && lines.every((l) => l.startsWith('- ') || l.startsWith('* '))) {
    return (
      <ul key={idx} className="my-3 space-y-2 pl-1">
        {lines.map((line, i) => (
          <li
            key={i}
            className="flex items-start gap-2.5 text-sm sm:text-base leading-relaxed text-[#011F4B]/80"
          >
            <CheckCircle2 className="h-4 w-4 text-[#06C1A6] shrink-0 mt-1" />
            <span>{line.slice(2).trim()}</span>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <p key={idx} className="text-sm sm:text-base leading-[1.8] text-[#011F4B]/80">
      {trimmed}
    </p>
  );
}

export const BlogArticlePage: React.FC<BlogArticlePageProps> = ({
  article,
  allArticles,
  onNavigate,
  onOpenContact,
}) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    applyArticleSeo(article);
  }, [article]);

  const headings = useMemo(() => extractHeadings(article.body), [article.body]);
  const coverImg = getArticleCoverImage(article);
  const validTakeaways = (article.keyTakeaways || []).filter((t) => t.trim());
  const validFaqs = (article.faqs || []).filter(
    (f) => f.question.trim() && f.answer.trim(),
  );
  const validTags = (article.tags || []).filter((t) => t.trim());

  const related = useMemo(
    () =>
      allArticles
        .filter((a) => a.id !== article.id && a.published !== false)
        .sort((a, b) =>
          a.category === article.category && b.category !== article.category ? -1 : 0,
        )
        .slice(0, 3),
    [allArticles, article.id, article.category],
  );

  const handleCopyLink = () => {
    const url = `${window.location.origin}/blog/${getArticleSlug(article)}`;
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const formattedUpdated = article.updatedAt
    ? new Date(article.updatedAt).toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      })
    : null;

  return (
    <article className="animate-page-in bg-white">
      {/* Header / Breadcrumbs */}
      <header className="bg-[#F7F8FA] bg-architectural-grid border-b border-[#011F4B]/8 py-12 lg:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-5">
          {/* Breadcrumb nav (matches BreadcrumbList JSON-LD) */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#011F4B]/55"
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="hover:text-[#011F4B]"
            >
              Home
            </a>
            <span>/</span>
            <a
              href="/blog"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/blog');
              }}
              className="hover:text-[#011F4B]"
            >
              Blog
            </a>
            <span>/</span>
            <span className="text-[#06C1A6] font-semibold truncate max-w-[260px] sm:max-w-md">
              {article.category}
            </span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 text-xs text-[#011F4B]/65">
            <span className="rounded-full bg-[#06C1A6]/15 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#025682]">
              {article.category}
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px]">
              <Clock className="h-3.5 w-3.5 text-[#06C1A6]" />
              {article.readTime}
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px]">
              <Calendar className="h-3.5 w-3.5 text-[#06C1A6]" />
              Published {article.date}
            </span>
            {formattedUpdated && formattedUpdated !== article.date && (
              <span className="font-mono text-[11px] text-[#025682]">
                · Updated {formattedUpdated}
              </span>
            )}
          </div>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#011F4B]">
            {article.title}
          </h1>

          <p className="text-base sm:text-lg leading-relaxed text-[#011F4B]/75">
            {article.excerpt}
          </p>

          {/* Author E-E-A-T Byline + Share */}
          <div className="pt-4 border-t border-[#011F4B]/10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#011F4B] text-[#06C1A6]">
                <UserCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#011F4B]">
                  {article.authorName || 'Veralica Strategy Desk'}
                </p>
                <p className="text-xs text-[#011F4B]/60">
                  {article.authorRole || 'Brand Strategy & Search Architecture Practice'}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#011F4B]/15 bg-white px-3.5 py-2 text-xs font-semibold text-[#011F4B] hover:bg-[#011F4B]/5 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#06C1A6]" />
                  <span>Link Copied</span>
                </>
              ) : (
                <>
                  <Link2 className="h-3.5 w-3.5 text-[#06C1A6]" />
                  <span>Share Article</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content + Optional TOC */}
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-10">
        <figure className="overflow-hidden rounded-2xl border border-[#011F4B]/10 bg-[#011F4B]">
          <img
            src={coverImg}
            alt={article.featuredImageAlt || article.title}
            className="w-full aspect-[16/9] max-h-[440px] object-cover"
            loading="eager"
            decoding="async"
          />
          {article.featuredImageAlt && (
            <figcaption className="px-4 py-2.5 text-xs text-white/70 bg-[#011F4B] border-t border-white/10">
              {article.featuredImageAlt}
            </figcaption>
          )}
        </figure>

        {/* Key Takeaways (Google Helpful Content & AI Overviews) */}
        {validTakeaways.length > 0 && (
          <section
            aria-label="Key Takeaways"
            className="rounded-2xl border border-[#06C1A6]/35 bg-[#06C1A6]/[0.06] p-6 space-y-3"
          >
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#025682]">
              Key Executive Takeaways
            </p>
            <ul className="space-y-2">
              {validTakeaways.map((point, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#011F4B]/85"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#06C1A6] shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Auto-Generated Table of Contents */}
        {headings.length >= 2 && (
          <nav
            aria-label="Table of Contents"
            className="rounded-2xl border border-[#011F4B]/10 bg-[#F7F8FA] p-5 space-y-2.5"
          >
            <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#011F4B]/70">
              <List className="h-3.5 w-3.5 text-[#06C1A6]" />
              <span>In This Article</span>
            </div>
            <ol className="space-y-1.5 text-sm">
              {headings.map((h) => (
                <li key={h.id} className={h.level === 3 ? 'pl-4 text-xs' : ''}>
                  <a
                    href={`#${h.id}`}
                    className="text-[#011F4B]/75 hover:text-[#05AD95] transition-colors"
                  >
                    {h.text}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        {/* Structured Article Body */}
        <div className="space-y-5">
          {article.body.map((block, i) => renderSafeBlock(block, i))}
        </div>

        {/* FAQ Section (matches FAQPage JSON-LD) */}
        {validFaqs.length > 0 && (
          <section className="pt-8 border-t border-[#011F4B]/10 space-y-4">
            <div className="flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-[#06C1A6]" />
              <h2 className="font-display text-2xl font-bold text-[#011F4B]">
                Frequently Asked Questions
              </h2>
            </div>
            <div className="space-y-3">
              {validFaqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-[#011F4B]/10 bg-[#F7F8FA] p-5 space-y-2"
                >
                  <h3 className="font-display text-base font-bold text-[#011F4B]">
                    {faq.question}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#011F4B]/75">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Author Bio Box (E-E-A-T Trust Signal) */}
        {article.authorBio && (
          <aside className="rounded-2xl border border-[#011F4B]/10 bg-[#F7F8FA] p-6 space-y-1.5">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#06C1A6]">
              About the Author
            </p>
            <p className="font-display text-base font-bold text-[#011F4B]">
              {article.authorName || 'Veralica Strategy Desk'}
              {article.authorRole ? ` — ${article.authorRole}` : ''}
            </p>
            <p className="text-sm leading-relaxed text-[#011F4B]/72">{article.authorBio}</p>
          </aside>
        )}

        {/* Tags */}
        {validTags.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 pt-2">
            {validTags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[#011F4B]/12 bg-[#F7F8FA] px-3 py-1 font-mono text-[11px] text-[#011F4B]/70"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* CTA Banner */}
        <div className="rounded-2xl bg-[#011F4B] p-8 text-white flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5">
            <h2 className="font-display text-xl sm:text-2xl font-bold">
              Apply This Framework to Your Business
            </h2>
            <p className="text-sm text-white/75">
              Speak directly with our strategy partners to evaluate your search equity and growth roadmap.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenContact(article.category)}
            className="shrink-0 inline-flex items-center justify-center gap-2 rounded-xl bg-[#06C1A6] px-6 py-3 text-xs font-bold uppercase tracking-[0.12em] text-[#011F4B] hover:bg-[#19d6ba] cursor-pointer"
          >
            <span>Discuss With a Partner</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>

        {/* Related Insights */}
        {related.length > 0 && (
          <section className="pt-8 border-t border-[#011F4B]/10 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold text-[#011F4B]">Related Articles</h2>
              <button
                type="button"
                onClick={() => onNavigate('/blog')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#011F4B] hover:text-[#05AD95] cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>All Blog Posts</span>
              </button>
            </div>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {related.map((item) => (
                <a
                  key={item.id}
                  href={`/blog/${getArticleSlug(item)}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/blog/${getArticleSlug(item)}`);
                  }}
                  className="group rounded-xl border border-[#011F4B]/10 bg-[#F7F8FA] p-5 flex flex-col justify-between transition-all hover:border-[#06C1A6]/50 hover:bg-white hover:shadow-sm"
                >
                  <div className="space-y-2">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#06C1A6]">
                      {item.category}
                    </p>
                    <h3 className="font-display text-sm font-bold text-[#011F4B] group-hover:text-[#023877]">
                      {item.title}
                    </h3>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#011F4B] group-hover:text-[#05AD95]">
                    Read Essay <ArrowRight className="h-3 w-3" />
                  </span>
                </a>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
};
