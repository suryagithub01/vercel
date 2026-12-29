import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Search } from 'lucide-react';
import { ManagedInsight } from '../store/cmsStore';
import { getArticleCoverImage, getArticleSlug } from '../utils/blogSeo';
import { InteractiveCard, PageHero, Reveal } from '../components/ui/MotionPrimitives';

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

  const featured = category === 'All' && !q ? filtered[0] : null;
  const gridArticles = featured ? filtered.slice(1) : filtered;

  return (
    <div className="animate-page-in">
      <PageHero
        eyebrow="Veralica Journal"
        title="Strategy Memos & Growth Playbooks."
        subtitle="Sharp frameworks from Veralica partners on positioning, commercial SEO, and scalable acquisition."
        metricLabel="Editorial Standard"
        metricValue="Original Partner Intelligence"
      />

      <section className="bg-[#F8FAFC] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Animated Filter Bar + Search */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-[#011F4B]/10 bg-white p-1.5 shadow-2xs">
              {CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`relative rounded-xl px-4 py-2 text-xs font-bold transition-colors cursor-pointer ${
                      active ? 'text-white' : 'text-[#011F4B]/70 hover:text-[#011F4B]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="blog-category-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-xl bg-[#011F4B]"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="h-4 w-4 text-[#011F4B]/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search playbooks..."
                className="w-full rounded-xl border border-[#011F4B]/12 bg-white pl-10 pr-4 py-2.5 text-xs text-[#011F4B] shadow-2xs focus:border-[#06C1A6] focus:outline-none focus:ring-2 focus:ring-[#06C1A6]/20"
              />
            </div>
          </div>

          {/* Featured Spotlight Article */}
          {featured && (
            <Reveal>
              <InteractiveCard className="group overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-6 p-4 sm:p-6 lg:pr-0">
                    <a
                      href={`/blog/${getArticleSlug(featured)}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onReadInsight(featured);
                      }}
                      className="block aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#011F4B]/10 bg-[#011F4B]"
                    >
                      <img
                        src={getArticleCoverImage(featured)}
                        alt={featured.featuredImageAlt || featured.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                    </a>
                  </div>

                  <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between space-y-6">
                    <div className="space-y-3.5">
                      <div className="flex items-center gap-3">
                        <span className="rounded-full bg-[#06C1A6]/15 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#025682]">
                          Featured · {featured.category}
                        </span>
                        <span className="font-mono text-[11px] text-[#011F4B]/45">
                          {featured.readTime}
                        </span>
                      </div>

                      <h2 className="font-display text-2xl sm:text-3xl font-extrabold leading-tight tracking-[-0.02em] text-[#011F4B] group-hover:text-[#023877] transition-colors">
                        <a
                          href={`/blog/${getArticleSlug(featured)}`}
                          onClick={(e) => {
                            e.preventDefault();
                            onReadInsight(featured);
                          }}
                        >
                          {featured.title}
                        </a>
                      </h2>

                      <p className="text-sm sm:text-base leading-relaxed text-[#0B1220]/68 line-clamp-3">
                        {featured.excerpt}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#011F4B]/8 flex items-center justify-between">
                      <span className="font-mono text-[11px] text-[#011F4B]/45">
                        {featured.date}
                      </span>
                      <a
                        href={`/blog/${getArticleSlug(featured)}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onReadInsight(featured);
                        }}
                        className="inline-flex items-center gap-2 rounded-xl bg-[#011F4B] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.11em] text-white transition-colors hover:bg-[#023877]"
                      >
                        <span>Read Playbook</span>
                        <ArrowRight className="h-3.5 w-3.5 text-[#2AE8C8]" />
                      </a>
                    </div>
                  </div>
                </div>
              </InteractiveCard>
            </Reveal>
          )}

          {/* Article Grid */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {gridArticles.map((article, idx) => {
              const coverImg = getArticleCoverImage(article);
              const slug = getArticleSlug(article);
              return (
                <Reveal key={article.id} delay={(idx % 3) * 0.06}>
                  <InteractiveCard className="group h-full flex flex-col justify-between">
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
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                          loading="lazy"
                          decoding="async"
                        />
                      </a>
                      <div className="p-6 space-y-2.5">
                        <div className="flex items-center justify-between font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#06C1A6]">
                          <span>{article.category}</span>
                          <span className="text-[#011F4B]/45">{article.readTime}</span>
                        </div>
                        <h2 className="font-display text-lg font-bold leading-snug text-[#011F4B] group-hover:text-[#023877]">
                          <a
                            href={`/blog/${slug}`}
                            onClick={(e) => {
                              e.preventDefault();
                              onReadInsight(article);
                            }}
                          >
                            {article.title}
                          </a>
                        </h2>
                        <p className="text-xs sm:text-sm leading-relaxed text-[#0B1220]/65 line-clamp-2">
                          {article.excerpt}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-3 border-t border-[#011F4B]/8 flex items-center justify-between">
                      <span className="font-mono text-[10px] text-[#011F4B]/45">
                        {article.date}
                      </span>
                      <a
                        href={`/blog/${slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onReadInsight(article);
                        }}
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.11em] text-[#011F4B] group-hover:text-[#05AD95]"
                      >
                        <span>Read</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </a>
                    </div>
                  </InteractiveCard>
                </Reveal>
              );
            })}
          </div>

          {/* Compact Advisory CTA */}
          <Reveal>
            <div className="rounded-3xl bg-obsidian-stage bg-architectural-grid-dark p-8 sm:p-11 text-white flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between shadow-xl border border-white/10">
              <div className="space-y-1.5">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#2AE8C8]">
                  Custom Category Review
                </p>
                <h3 className="font-display text-2xl font-extrabold">
                  Want a Strategic Audit for Your Brand?
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onOpenContact('Strategic Perspective Review')}
                className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-[#06C1A6] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-[#011F4B] transition-all hover:-translate-y-0.5 hover:bg-[#2AE8C8] cursor-pointer"
              >
                <span>Request Audit</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
