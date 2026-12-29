import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Compass,
  Layers,
  Lock,
  Megaphone,
  PenTool,
  Search,
  TrendingUp,
} from 'lucide-react';
import {
  GROWTH_FRAMEWORK,
  ServiceItem,
  WorkBriefing,
} from '../data/siteData';
import { ManagedInsight, SiteSettings } from '../store/cmsStore';
import { getArticleCoverImage, getServiceSlug } from '../utils/blogSeo';
import {
  EASE_EDITORIAL,
  InteractiveCard,
  Reveal,
  TickerStrip,
  WordReveal,
} from '../components/ui/MotionPrimitives';
import { HeroStage } from '../components/HeroStage';
import { SaasShowcase } from '../components/SaasShowcase';

interface HomePageProps {
  settings: SiteSettings;
  services: ServiceItem[];
  work: WorkBriefing[];
  insights: ManagedInsight[];
  onNavigate: (path: string) => void;
  onOpenContact: (presetService?: string) => void;
  onReadInsight: (article: ManagedInsight) => void;
}

const SERVICE_ICONS = [
  Compass,
  Search,
  TrendingUp,
  PenTool,
  Layers,
  BarChart3,
  Megaphone,
];

const TICKER_ITEMS = [
  'Brand Strategy & Positioning',
  'Technical SEO Architecture',
  'Performance Marketing',
  'Flagship Web Engineering',
  'Veralica CRM',
  'Veralica ERP',
  'WhatsApp Automation Cloud',
  'Content & Thought Leadership',
];

const INTERNATIONAL_DESKS = [
  { label: 'USA', path: '/locations/usa' },
  { label: 'UAE', path: '/locations/uae' },
  { label: 'UK', path: '/locations/uk' },
];

export const HomePage: React.FC<HomePageProps> = ({
  settings,
  services,
  work,
  insights,
  onNavigate,
  onOpenContact,
  onReadInsight,
}) => {
  const [hoveredStage, setHoveredStage] = useState<number>(0);

  return (
    <div className="animate-page-in">
      {/* 1. PREMIUM SPLIT HERO + 3D INTERACTIVE STUDIO STAGE */}
      <section className="relative overflow-hidden bg-hero-mesh pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-80"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
            {/* Left Editorial & Kinetic Column */}
            <div className="lg:col-span-6 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
                className="inline-flex items-center gap-2.5 rounded-full border border-[#011F4B]/12 bg-white/95 px-4 py-1.5 shadow-[0_4px_16px_-6px_rgba(1,31,75,0.12)]"
              >
                <span className="h-2 w-2 rounded-full bg-[#06C1A6]" />
                <span className="font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] text-[#011F4B]">
                  Digital Growth &amp; Enterprise SaaS
                </span>
              </motion.div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.65rem] font-extrabold tracking-[-0.035em] leading-[1.05] text-[#011F4B]">
                <WordReveal text={settings.heroTitleLine1} />
                <br />
                <span className="bg-gradient-to-r from-[#011F4B] via-[#02488C] to-[#05A890] bg-clip-text text-transparent">
                  <WordReveal text={settings.heroTitleLine2} delayOffset={0.16} />
                </span>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.28, ease: EASE_EDITORIAL }}
                className="max-w-lg text-base sm:text-lg leading-relaxed text-[#0B1220]/68"
              >
                Strategy-led marketing, commercial search, and cloud SaaS engineered to scale ambitious brands.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.36, ease: EASE_EDITORIAL }}
                className="flex flex-wrap items-center gap-3.5 pt-1"
              >
                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  onClick={() => onOpenContact()}
                  className="group inline-flex items-center gap-2.5 rounded-xl bg-[#011F4B] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-white shadow-[0_16px_34px_-10px_rgba(1,31,75,0.45)] transition-colors hover:bg-[#023877] cursor-pointer"
                >
                  <span>{settings.heroPrimaryCta}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#2AE8C8] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </motion.button>

                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  onClick={() => onNavigate('/products')}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#011F4B]/15 bg-white/90 backdrop-blur-sm px-6 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-[#011F4B] shadow-2xs transition-colors hover:border-[#06C1A6] cursor-pointer"
                >
                  <span>Explore SaaS Suite</span>
                  <ArrowRight className="h-4 w-4 text-[#06C1A6]" />
                </motion.button>
              </motion.div>

              {/* India Flagship + International Desks Strip (No separate India link) */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.55, delay: 0.45 }}
                className="pt-5 border-t border-[#011F4B]/10 flex flex-wrap items-center justify-between gap-3 text-xs"
              >
                <span className="inline-flex items-center gap-2 font-semibold text-[#011F4B]">
                  <span className="h-2 w-2 rounded-full bg-[#06C1A6]" />
                  India HQ · Mumbai · Bengaluru · Delhi NCR
                </span>

                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#011F4B]/45">
                    Global:
                  </span>
                  {INTERNATIONAL_DESKS.map((loc) => (
                    <a
                      key={loc.path}
                      href={loc.path}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(loc.path);
                      }}
                      className="rounded-lg border border-[#011F4B]/12 bg-white px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#011F4B]/80 transition-all hover:border-[#06C1A6] hover:text-[#011F4B]"
                    >
                      {loc.label}
                    </a>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Right 3D Interactive Studio Showcase */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: EASE_EDITORIAL }}
              className="lg:col-span-6"
            >
              <HeroStage onNavigate={onNavigate} onOpenContact={onOpenContact} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 1B. KINETIC DISCIPLINE MARQUEE */}
      <TickerStrip items={TICKER_ITEMS} />

      {/* 2. GROWTH PRACTICES — ANIMATED BENTO GRID */}
      <section className="bg-[#F8FAFC] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-xl space-y-2.5">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#06C1A6]">
                  Capabilities
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#011F4B]">
                  Seven Practices. One Growth Engine.
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/services')}
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#011F4B] hover:text-[#05AD95] transition-colors cursor-pointer"
              >
                <span>View All Practices</span>
                <ArrowRight className="h-4 w-4 text-[#06C1A6]" />
              </button>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, idx) => {
              const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
              return (
                <Reveal key={service.id} delay={(idx % 3) * 0.06}>
                  <InteractiveCard className="group h-full p-6 sm:p-7 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#011F4B]/[0.06] text-[#011F4B] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#011F4B] group-hover:text-[#2AE8C8]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="font-mono text-xs font-bold text-[#06C1A6]">
                          {service.number}
                        </span>
                      </div>

                      <h3 className="mt-5 font-display text-lg font-bold tracking-[-0.015em] text-[#011F4B]">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#0B1220]/65 line-clamp-2">
                        {service.shortDescription}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#011F4B]/8 flex items-center justify-between">
                      <a
                        href={`/services/${getServiceSlug(service)}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`/services/${getServiceSlug(service)}`);
                        }}
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.11em] text-[#011F4B] group-hover:text-[#05AD95] transition-colors"
                      >
                        <span>Explore</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                      </a>
                      <button
                        type="button"
                        onClick={() => onOpenContact(service.title)}
                        className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#011F4B]/50 hover:text-[#011F4B] cursor-pointer"
                      >
                        Inquire
                      </button>
                    </div>
                  </InteractiveCard>
                </Reveal>
              );
            })}

            {/* Wide Obsidian Full-Stack Retainer Card */}
            <Reveal delay={0.12} className="md:col-span-2 lg:col-span-2">
              <div className="relative h-full overflow-hidden rounded-2xl bg-obsidian-stage bg-architectural-grid-dark p-7 sm:p-9 text-white flex flex-col justify-between shadow-xl border border-white/10">
                <div className="space-y-3 max-w-xl">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#2AE8C8]">
                    Unified Partnership
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.02em]">
                    Full-Spectrum Growth Retainer
                  </h3>
                  <p className="text-sm leading-relaxed text-white/70">
                    All seven disciplines unified under one senior partner mandate — aligned strictly to qualified pipeline and market equity.
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenContact('Full Partnership Advisory')}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#06C1A6] px-6 py-3 text-xs font-bold uppercase tracking-[0.12em] text-[#011F4B] transition-all hover:-translate-y-0.5 hover:bg-[#2AE8C8] cursor-pointer"
                  >
                    <span>Book Strategy Call</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. VERALICA SAAS SUITE — INTERACTIVE APP SHOWCASE */}
      <SaasShowcase
        products={settings.saasProducts}
        onNavigateProducts={() => onNavigate('/products')}
        onOpenContact={onOpenContact}
      />

      {/* 4. 6-STAGE EXECUTION ARCHITECTURE */}
      <section className="bg-white py-20 lg:py-24 border-b border-[#011F4B]/8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-xl space-y-2.5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#06C1A6]">
                Methodology
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#011F4B]">
                Six Stages to Scalable Growth
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {GROWTH_FRAMEWORK.map((stage, idx) => {
              const active = hoveredStage === idx;
              return (
                <Reveal key={stage.number} delay={(idx % 3) * 0.05}>
                  <motion.div
                    whileHover={{ y: -3 }}
                    onMouseEnter={() => setHoveredStage(idx)}
                    className={`relative h-full rounded-2xl border p-6 transition-all duration-300 ${
                      active
                        ? 'border-[#06C1A6] bg-[#F8FAFC] shadow-[0_18px_36px_-18px_rgba(1,31,75,0.16)]'
                        : 'border-[#011F4B]/10 bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-[#06C1A6]">
                        {stage.number}
                      </span>
                      <span
                        className={`h-1.5 w-8 rounded-full transition-colors ${
                          active ? 'bg-[#06C1A6]' : 'bg-[#011F4B]/10'
                        }`}
                      />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-[#011F4B]">
                      {stage.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#0B1220]/65">
                      {stage.summary}
                    </p>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. SELECTED MANDATES */}
      <section className="bg-[#F8FAFC] py-20 lg:py-24 border-b border-[#011F4B]/8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="space-y-2">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#06C1A6]">
                  Selected Work
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#011F4B]">
                  Confidential Client Mandates
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/work')}
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#011F4B] hover:text-[#05AD95] transition-colors cursor-pointer"
              >
                <span>All Briefings</span>
                <ArrowRight className="h-4 w-4 text-[#06C1A6]" />
              </button>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {work.slice(0, 2).map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.08}>
                <InteractiveCard className="h-full p-7 flex flex-col justify-between">
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#011F4B]/[0.06] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#011F4B]">
                        <Lock className="h-3 w-3 text-[#06C1A6]" />
                        {item.statusLabel}
                      </span>
                      <span className="font-mono text-[11px] text-[#011F4B]/55">
                        {item.sector}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#011F4B]">
                      {item.client}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#0B1220]/68 line-clamp-2">
                      {item.mandate}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#011F4B]/8 flex items-center justify-between">
                    <span className="font-mono text-[11px] font-semibold text-[#02488C]">
                      {item.architecture}
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenContact(`NDA Briefing — ${item.client}`)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.1em] text-[#011F4B] hover:text-[#05AD95] cursor-pointer"
                    >
                      <span>Deck</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#06C1A6]" />
                    </button>
                  </div>
                </InteractiveCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. BLOG & PLAYBOOKS */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="space-y-2">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#06C1A6]">
                  Veralica Journal
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#011F4B]">
                  Growth Playbooks
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/blog')}
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#011F4B] hover:text-[#05AD95] transition-colors cursor-pointer"
              >
                <span>Read Blog</span>
                <ArrowRight className="h-4 w-4 text-[#06C1A6]" />
              </button>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {insights.slice(0, 3).map((article, idx) => {
              const coverImg = getArticleCoverImage(article);
              return (
                <Reveal key={article.id} delay={idx * 0.07}>
                  <InteractiveCard className="group h-full flex flex-col justify-between">
                    <div>
                      <button
                        type="button"
                        onClick={() => onReadInsight(article)}
                        className="block w-full aspect-[16/9] overflow-hidden border-b border-[#011F4B]/8 bg-[#011F4B] cursor-pointer"
                      >
                        <img
                          src={coverImg}
                          alt={article.featuredImageAlt || article.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                          loading="lazy"
                          decoding="async"
                        />
                      </button>
                      <div className="p-6 space-y-2.5">
                        <div className="flex items-center justify-between font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#06C1A6]">
                          <span>{article.category}</span>
                          <span className="text-[#011F4B]/45">{article.readTime}</span>
                        </div>
                        <h3 className="font-display text-base sm:text-lg font-bold leading-snug text-[#011F4B] group-hover:text-[#023877]">
                          {article.title}
                        </h3>
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-2">
                      <button
                        type="button"
                        onClick={() => onReadInsight(article)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.11em] text-[#011F4B] group-hover:text-[#05AD95] cursor-pointer"
                      >
                        <span>Read Article</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                      </button>
                    </div>
                  </InteractiveCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. CLOSING ARCHITECTURAL CTA */}
      <section className="bg-[#F8FAFC] py-16 lg:py-24 border-t border-[#011F4B]/8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-obsidian-stage bg-architectural-grid-dark px-6 py-14 sm:px-14 sm:py-18 text-center text-white shadow-2xl border border-white/10">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#2AE8C8]">
                {settings.ctaEyebrow}
              </p>
              <h2 className="mt-3 mx-auto max-w-2xl font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em]">
                {settings.ctaTitle}
              </h2>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  onClick={() => onOpenContact()}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#06C1A6] px-7 py-4 text-xs font-bold uppercase tracking-[0.12em] text-[#011F4B] shadow-[0_14px_34px_-10px_rgba(6,193,166,0.55)] transition-colors hover:bg-[#2AE8C8] cursor-pointer"
                >
                  <span>Start a Conversation</span>
                  <ArrowUpRight className="h-4 w-4" />
                </motion.button>
                <button
                  type="button"
                  onClick={() => onNavigate('/services')}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/[0.06] px-7 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-white/12 cursor-pointer"
                >
                  <span>View Services</span>
                  <ArrowRight className="h-4 w-4 text-[#2AE8C8]" />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
