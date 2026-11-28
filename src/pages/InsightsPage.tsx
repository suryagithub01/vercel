import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, Search } from 'lucide-react';
import { ManagedInsight } from '../store/cmsStore';
import { getArticleCoverImage, getArticleSlug } from '../utils/blogSeo';

interface InsightsPageProps {
  insights: ManagedInsight[];
  onOpenContact: (presetService?: string) => void;
  onReadInsight: (article: ManagedInsight) => void;
}

const CATEGORIES = ['All', 'Brand Strategy', 'Performance Growth', 'Content Strategy'];

export const InsightsPage: React.FC<InsightsPageProps> = ({
  insights,
  onOpenContact,
  onReadInsight,
}) => {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();
  const filtered = insights.filter((a) => {
    if (category !== 'All' && a.category !== category) return false;
    if (!q) return true;
    return (
      a.title.toLowerCase().includes(q) ||
      a.excerpt.toLowerCase().includes(q) ||
      (a.focusKeyword || '').toLowerCase().includes(q) ||
      (a.tags || []).some((t) => t.toLowerCase().includes(q))
    );
  });

  return (
    <div className="animate-page-in">
      <section className="bg-[#F7F8FA] bg-architectural-grid py-16 lg:py-24 border-b border-[#011F4B]/8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#06C1A6]">
              Veralica Blog
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-[-0.025em] text-[#011F4B]">
              Blog &amp; Growth Playbooks.
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#011F4B]/72">
              Original strategy memos and operational frameworks from Veralica partners on
              brand positioning, commercial search, and durable growth economics.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`rounded-lg border px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'border-[#011F4B] bg-[#011F4B] text-white'
                        : 'border-[#011F4B]/12 bg-[#F7F8FA] text-[#011F4B]/75 hover:border-[#06C1A6]/60 hover:text-[#011F4B]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="h-4 w-4 text-[#011F4B]/40 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles & topics..."
                className="w-full rounded-lg border border-[#011F4B]/12 bg-[#F7F8FA] pl-9 pr-3 py-2 text-xs text-[#011F4B] focus:border-[#06C1A6] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((article) => {
              const coverImg = getArticleCoverImage(article);
              const slug = getArticleSlug(article);
              return (
                <article
                  key={article.id}
                  className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#011F4B]/10 bg-[#F7F8FA] transition-all hover:-translate-y-1 hover:border-[#06C1A6]/50 hover:bg-white hover:shadow-md"
                >
                  <div>
                    <a
                      href={`/blog/${slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onReadInsight(article);
                      }}
                      className="block aspect-[16/9] w-full overflow-hidden border-b border-[#011F4B]/8 bg-[#011F4B]"
                    >
                      <img
                        src={coverImg}
                        alt={article.featuredImageAlt || article.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        loading="lazy"
                        decoding="async"
                      />
                    </a>
                    <div className="p-6 space-y-3">
                      <div className="flex items-center justify-between font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#06C1A6]">
                        <span>{article.category}</span>
                        <span className="text-[#011F4B]/45">{article.readTime}</span>
                      </div>
                      <p className="font-mono text-[11px] text-[#011F4B]/45">
                        {article.date}
                        {article.authorName ? ` · ${article.authorName}` : ''}
                      </p>
                      <h2 className="font-display text-lg font-bold leading-snug text-[#011F4B]">
                        <a
                          href={`/blog/${slug}`}
                          onClick={(e) => {
                            e.preventDefault();
                            onReadInsight(article);
                          }}
                          className="hover:text-[#023877]"
                        >
                          {article.title}
                        </a>
                      </h2>
                      <p className="text-sm leading-relaxed text-[#011F4B]/70">
                        {article.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-4 border-t border-[#011F4B]/8">
                    <a
                      href={`/blog/${slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onReadInsight(article);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#011F4B] group-hover:text-[#05AD95]"
                    >
                      <span>Read Full Article</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-14 rounded-2xl bg-[#011F4B] p-8 sm:p-10 text-white flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1.5">
              <h3 className="font-display text-2xl font-bold">
                Need a Strategic Perspective on Your Category?
              </h3>
              <p className="text-sm text-white/75">
                Request a custom positioning and search-equity review for your leadership team.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenContact('Strategic Perspective Review')}
              className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-[#06C1A6] px-6 py-3 text-xs font-bold uppercase tracking-[0.12em] text-[#011F4B] transition-colors hover:bg-[#19d6ba] cursor-pointer"
            >
              <span>Request Perspective</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
