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
} from 'lucide-react';
import { ManagedInsight } from '../store/cmsStore';
import {
  applyArticleSeo,
  getArticleCoverImage,
  getArticleSlug,
} from '../utils/blogSeo';
import { extractRichHeadings, renderRichBlogBlock } from '../utils/blogFormatter';

interface BlogArticlePageProps {
  article: ManagedInsight;
  allArticles: ManagedInsight[];
  onNavigate: (path: string) => void;
  onOpenContact: (presetService?: string) => void;
}

export const BlogArticlePage: React.FC<BlogArticlePageProps> = ({
  article,
  allArticles,
  onNavigate,
  onOpenContact,
}) => {
  const [copied, setCopied] = useState(false);
  const [readProgress, setReadProgress] = useState(0);

  useEffect(() => {
    applyArticleSeo(article);
  }, [article]);

  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setReadProgress(0);
        return;
      }
      setReadProgress(Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const headings = useMemo(() => extractRichHeadings(article.body), [article.body]);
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

  return (
    <article className="animate-page-in bg-white">
      {/* Subtle WordPress-style Reading Progress Bar */}
      <div
        aria-hidden="true"
        className="fixed top-[74px] left-0 z-30 h-[3px] bg-[#06C1A6] transition-[width] duration-100"
        style={{ width: `${readProgress}%` }}
      />

      {/* Clean Minimal Editorial Header (no heavy boxed clutter) */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-10 pb-8 lg:pt-14">
        <div className="max-w-3xl space-y-4">
          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <a
              href="/blog"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/blog');
              }}
              className="inline-flex items-center gap-1 font-semibold text-[#011F4B]/60 hover:text-[#011F4B] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Blog</span>
            </a>
            <span className="text-[#011F4B]/25">/</span>
            <span className="rounded-full bg-[#06C1A6]/12 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#025682]">
              {article.category}
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold leading-[1.14] tracking-[-0.025em] text-[#011F4B]">
            {article.title}
          </h1>

          {/* Clean single-line author + meta bar */}
          <div className="pt-1 flex flex-wrap items-center justify-between gap-4 border-b border-[#011F4B]/10 pb-5 text-xs text-[#011F4B]/65">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
              <span className="font-semibold text-[#011F4B]">
                {article.authorName || 'Veralica Editorial'}
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5 text-[#06C1A6]" />
                {article.date}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 text-[#06C1A6]" />
                {article.readTime}
              </span>
            </div>

            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#011F4B]/12 px-3 py-1.5 text-xs font-semibold text-[#011F4B] hover:bg-[#F7F8FA] cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#06C1A6]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Link2 className="h-3.5 w-3.5 text-[#06C1A6]" />
                  <span>Share</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* WordPress-style 2-Column Editorial Grid */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Main Reading Column */}
          <div className="lg:col-span-8 space-y-7">
            {/* Crisp Featured Cover */}
            <figure className="overflow-hidden rounded-2xl border border-[#011F4B]/10 bg-[#011F4B] shadow-xs">
              <img
                src={coverImg}
                alt={article.featuredImageAlt || article.title}
                className="w-full aspect-[16/9] max-h-[430px] object-cover"
                loading="eager"
                decoding="async"
              />
            </figure>

            {/* Key Takeaways (only when author added them) */}
            {validTakeaways.length > 0 && (
              <section
                aria-label="Key Takeaways"
                className="rounded-xl border border-[#06C1A6]/30 bg-[#06C1A6]/[0.05] p-5 space-y-2.5"
              >
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#025682]">
                  Key Takeaways
                </p>
                <ul className="space-y-1.5">
                  {validTakeaways.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-sm leading-relaxed text-[#011F4B]/85"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#06C1A6] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Structured Article Content */}
            <div className="space-y-4">
              {article.body.map((block, i) => renderRichBlogBlock(block, i))}
            </div>

            {/* FAQ Section (only when author added FAQs) */}
            {validFaqs.length > 0 && (
              <section className="pt-8 border-t border-[#011F4B]/10 space-y-4">
                <div className="flex items-center gap-2">
                  <HelpCircle className="h-5 w-5 text-[#06C1A6]" />
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-[#011F4B]">
                    Frequently Asked Questions
                  </h2>
                </div>
                <div className="space-y-3">
                  {validFaqs.map((faq, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-[#011F4B]/10 bg-[#F7F8FA] p-5 space-y-1.5"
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

            {/* Clean Tags Row */}
            {validTags.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 pt-6 border-t border-[#011F4B]/10">
                {validTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#011F4B]/12 bg-[#F7F8FA] px-3 py-1 text-xs font-medium text-[#011F4B]/70"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Right Sticky Editorial Sidebar (Table of Contents + Clean Advisory Card) */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
            {headings.length >= 2 && (
              <nav
                aria-label="Table of Contents"
                className="rounded-2xl border border-[#011F4B]/10 bg-[#F7F8FA] p-5 space-y-3 max-h-[60vh] overflow-y-auto"
              >
                <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#011F4B]">
                  <List className="h-3.5 w-3.5 text-[#06C1A6]" />
                  <span>Table of Contents</span>
                </div>
                <ol className="space-y-2 text-[13px] leading-snug">
                  {headings.map((h) => (
                    <li
                      key={h.id}
                      className={h.level >= 3 ? 'pl-3.5 text-xs text-[#011F4B]/65' : 'font-medium text-[#011F4B]/80'}
                    >
                      <a
                        href={`#${h.id}`}
                        className="hover:text-[#05AD95] transition-colors block"
                      >
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}

            <div className="rounded-2xl border border-[#011F4B]/10 bg-[#011F4B] p-6 text-white space-y-3">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#06C1A6]">
                Need Expert Guidance?
              </p>
              <h2 className="font-display text-lg font-bold leading-snug">
                Grow Faster With Veralica
              </h2>
              <p className="text-xs leading-relaxed text-white/75">
                Talk to our strategy team about SEO, brand positioning, or CRM/ERP implementation.
              </p>
              <button
                type="button"
                onClick={() => onOpenContact(article.category)}
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#06C1A6] px-4 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#011F4B] hover:bg-[#19d6ba] cursor-pointer"
              >
                <span>Book Strategy Call</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </aside>
        </div>

        {/* Clean Compact Related Articles */}
        {related.length > 0 && (
          <section className="mt-14 pt-10 border-t border-[#011F4B]/10 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold text-[#011F4B]">More From Our Blog</h2>
              <button
                type="button"
                onClick={() => onNavigate('/blog')}
                className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#011F4B] hover:text-[#05AD95] cursor-pointer"
              >
                <span>View All</span>
                <ArrowRight className="h-3.5 w-3.5" />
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
                  className="group overflow-hidden rounded-xl border border-[#011F4B]/10 bg-[#F7F8FA] flex flex-col justify-between transition-all hover:border-[#06C1A6]/50 hover:bg-white hover:shadow-sm"
                >
                  <div>
                    <div className="aspect-[16/9] w-full overflow-hidden bg-[#011F4B]">
                      <img
                        src={getArticleCoverImage(item)}
                        alt={item.featuredImageAlt || item.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-4 space-y-1.5">
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#06C1A6]">
                        {item.category}
                      </p>
                      <h3 className="font-display text-sm font-bold text-[#011F4B] group-hover:text-[#023877] line-clamp-2">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
};
