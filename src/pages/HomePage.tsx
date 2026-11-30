import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Lock,
  Sparkles,
} from 'lucide-react';
import {
  CORE_CAPABILITIES,
  EXECUTIVE_BRIEF_ITEMS,
  GROWTH_FRAMEWORK,
  POSITIONING_PILLARS,
  SECTORS,
  ServiceItem,
  VERALICA_ADVANTAGE,
  WorkBriefing,
} from '../data/siteData';
import { ManagedInsight, sanitizeUrl, SiteSettings } from '../store/cmsStore';
import { getArticleCoverImage, getServiceSlug } from '../utils/blogSeo';

interface HomePageProps {
  settings: SiteSettings;
  services: ServiceItem[];
  work: WorkBriefing[];
  insights: ManagedInsight[];
  onNavigate: (path: string) => void;
  onOpenContact: (presetService?: string) => void;
  onReadInsight: (article: ManagedInsight) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  settings,
  services,
  work,
  insights,
  onNavigate,
  onOpenContact,
  onReadInsight,
}) => {
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [activeCapIdx, setActiveCapIdx] = useState(0);

  const activeStage = GROWTH_FRAMEWORK[activeStageIdx];
  const activeCap = CORE_CAPABILITIES[activeCapIdx];

  return (
    <div className="animate-page-in">
      {/* 1. HERO + EXECUTIVE BRIEF */}
      <section className="relative overflow-hidden bg-[#F7F8FA] bg-architectural-grid pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28">
        {/* Soft ambient radial wash */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-[480px] w-[480px] rounded-full bg-[#06C1A6]/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 -left-24 h-[360px] w-[360px] rounded-full bg-[#011F4B]/6 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            {/* Left Copy Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#011F4B]/10 bg-white/90 px-3.5 py-1.5 shadow-xs max-w-full">
                <span className="h-2 w-2 rounded-full bg-[#06C1A6] shrink-0" />
                <span className="font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#011F4B]">
                  {settings.heroEyebrow}
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-[-0.025em] leading-[1.06] text-[#011F4B]">
                {settings.heroTitleLine1}
                <br />
                <span className="bg-gradient-to-r from-[#011F4B] via-[#023877] to-[#06998A] bg-clip-text text-transparent">
                  {settings.heroTitleLine2}
                </span>
              </h1>

              <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[#011F4B]/72">
                {settings.heroSubheadline}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenContact()}
                  className="group inline-flex items-center gap-2.5 rounded-xl bg-[#011F4B] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-white shadow-[0_12px_28px_-10px_rgba(1,31,75,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#023877] cursor-pointer"
                >
                  <span>{settings.heroPrimaryCta}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#06C1A6] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/services')}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#011F4B]/15 bg-white px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#011F4B] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#011F4B]/30 hover:bg-[#011F4B]/[0.02] cursor-pointer"
                >
                  <span>{settings.heroSecondaryCta}</span>
                  <ArrowRight className="h-4 w-4 text-[#06C1A6]" />
                </button>
              </div>
            </div>

            {/* Right Executive Brief Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#011F4B]/10 bg-white/95 backdrop-blur-sm p-6 sm:p-7 shadow-[0_24px_60px_-24px_rgba(1,31,75,0.18)]">
                <div className="flex items-center justify-between border-b border-[#011F4B]/8 pb-4">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#011F4B]">
                    Executive Brief
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#06C1A6]/12 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#025682]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#06C1A6]" />
                    Veralica Core
                  </span>
                </div>

                <div className="mt-5 divide-y divide-[#011F4B]/8">
                  {EXECUTIVE_BRIEF_ITEMS.map((item) => (
                    <div key={item.number} className="py-4 first:pt-0 last:pb-0">
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#06C1A6]">
                        {item.number} · {item.tag}
                      </p>
                      <h2 className="mt-1 font-display text-[0.95rem] font-bold text-[#011F4B]">
                        {item.title}
                      </h2>
                      <p className="mt-1 text-xs leading-relaxed text-[#011F4B]/68">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Metadata Strip + Interactive Global Markets Proof Bar */}
          <div className="mt-12 rounded-2xl border border-[#011F4B]/10 bg-white/95 px-6 py-5 shadow-xs space-y-4">
            <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
              {settings.heroMetadata.map((item, idx) => (
                <div key={`${item.label}-${idx}`} className="space-y-1">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#011F4B]/48">
                    {item.label}
                  </p>
                  <p className="font-display text-sm font-semibold text-[#011F4B]">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
            <div className="pt-4 border-t border-[#011F4B]/8 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[#011F4B]/70 font-medium">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#06C1A6]" />
                  <span>4 Active Regions</span>
                </span>
                <span>24h Partner Response</span>
                <span>Senior-Led Execution</span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {[
                  { label: 'India', path: '/locations/india' },
                  { label: 'USA', path: '/locations/usa' },
                  { label: 'UAE', path: '/locations/uae' },
                  { label: 'UK', path: '/locations/uk' },
                ].map((loc) => (
                  <a
                    key={loc.path}
                    href={loc.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(loc.path);
                    }}
                    className="rounded-md border border-[#011F4B]/12 bg-[#F7F8FA] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#011F4B]/75 transition-colors hover:border-[#06C1A6] hover:bg-[#06C1A6]/12 hover:text-[#011F4B]"
                  >
                    {loc.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Subtle accent divider */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#06C1A6]/45 to-transparent" />

      {/* 2. POSITIONING SECTION */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6 space-y-3">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#06C1A6]">
                {settings.positioningEyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#011F4B]">
                {settings.positioningTitle}
              </h2>
            </div>
            <div className="lg:col-span-6 space-y-3 text-sm sm:text-base leading-relaxed text-[#011F4B]/72">
              <p>{settings.positioningPara1}</p>
              <p>{settings.positioningPara2}</p>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {POSITIONING_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="group rounded-2xl border border-[#011F4B]/10 bg-[#F7F8FA]/70 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#06C1A6]/50 hover:bg-white hover:shadow-[0_20px_45px_-22px_rgba(1,31,75,0.18)]"
              >
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#06C1A6]">
                  {pillar.number} · {pillar.tag}
                </p>
                <h3 className="mt-3 font-display text-lg font-bold text-[#011F4B]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#011F4B]/70">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SERVICES OVERVIEW */}
      <section className="bg-[#F7F8FA] py-20 lg:py-24 border-t border-[#011F4B]/6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#06C1A6]">
              Comprehensive Growth Architecture
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#011F4B]">
              Everything Your Brand Needs to Grow
            </h2>
            <p className="text-sm sm:text-base text-[#011F4B]/70">
              Seven specialized practices engineered to operate independently or as a
              single integrated revenue engine.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.id}
                className="group flex flex-col justify-between rounded-2xl border border-[#011F4B]/10 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#06C1A6]/60 hover:shadow-[0_20px_45px_-22px_rgba(1,31,75,0.16)]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold tracking-[0.15em] text-[#06C1A6]">
                      {service.number}
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#011F4B]/15 transition-colors group-hover:bg-[#06C1A6]" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#011F4B]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#011F4B]/70">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#011F4B]/8">
                  <a
                    href={`/services/${getServiceSlug(service)}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/services/${getServiceSlug(service)}`);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#011F4B] transition-colors group-hover:text-[#05AD95]"
                  >
                    <span>Explore Service</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </div>
            ))}

            {/* Complete Partnership Banner Card (spans remaining grid columns cleanly) */}
            <div className="md:col-span-2 lg:col-span-2 rounded-2xl bg-[#011F4B] bg-architectural-grid-dark p-7 sm:p-8 text-white flex flex-col justify-between shadow-lg">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#06C1A6]">
                  <Sparkles className="h-3 w-3" />
                  <span>Full-Spectrum Retainer</span>
                </div>
                <h3 className="font-display text-2xl font-bold tracking-[-0.01em]">
                  Unified Executive Growth Partnership
                </h3>
                <p className="max-w-xl text-sm leading-relaxed text-white/75">
                  We combine all seven disciplines into one cohesive, senior-led advisory
                  and execution mandate—aligned around measurable pipeline and compound
                  market equity.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenContact('Full Partnership Advisory')}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#06C1A6] px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] text-[#011F4B] transition-colors hover:bg-[#19d6ba] cursor-pointer"
                >
                  <span>Explore Complete Partnership</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/services')}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-white/10 cursor-pointer"
                >
                  <span>View All Deliverables</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. VERALICA ADVANTAGE */}
      <section className="bg-[#011F4B] py-20 lg:py-24 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#06C1A6]">
              The Veralica Advantage
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em]">
              Why Growth-Focused Businesses Choose Veralica
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VERALICA_ADVANTAGE.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-all duration-300 hover:border-[#06C1A6]/50 hover:bg-white/[0.07]"
              >
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#06C1A6]">
                  {item.number}
                </p>
                <h3 className="mt-3 font-display text-xl font-bold tracking-[0.06em]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/72">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE STRATEGIC GROWTH FRAMEWORK */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#06C1A6]">
              Our Methodology
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#011F4B]">
              The Strategic Growth Framework
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Stage Selector */}
            <div className="lg:col-span-5 space-y-2">
              {GROWTH_FRAMEWORK.map((stage, idx) => {
                const isActive = idx === activeStageIdx;
                return (
                  <button
                    key={stage.number}
                    type="button"
                    onClick={() => setActiveStageIdx(idx)}
                    className={`w-full flex items-center justify-between rounded-xl border px-4 py-3.5 text-left transition-all cursor-pointer ${
                      isActive
                        ? 'border-[#011F4B] bg-[#011F4B] text-white shadow-md'
                        : 'border-[#011F4B]/10 bg-[#F7F8FA] text-[#011F4B] hover:border-[#06C1A6]/60 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`font-mono text-xs font-bold ${
                          isActive ? 'text-[#06C1A6]' : 'text-[#011F4B]/45'
                        }`}
                      >
                        {stage.number}
                      </span>
                      <span className="font-display text-sm font-bold">{stage.title}</span>
                    </div>
                    <ChevronRight
                      className={`h-4 w-4 transition-transform ${
                        isActive ? 'text-[#06C1A6] translate-x-0.5' : 'text-[#011F4B]/35'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Active Stage Detail Card */}
            <div className="lg:col-span-7">
              <div className="h-full rounded-2xl border border-[#011F4B]/10 bg-[#F7F8FA] p-7 sm:p-9 flex flex-col justify-between">
                <div className="space-y-4">
                  <span className="inline-flex items-center rounded-full bg-[#06C1A6]/15 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#025682]">
                    Stage {activeStage.number} of 06
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#011F4B]">
                    {activeStage.title}
                  </h3>
                  <p className="text-base font-medium text-[#011F4B]/85">
                    {activeStage.summary}
                  </p>
                  <p className="text-sm leading-relaxed text-[#011F4B]/70">
                    {activeStage.detail}
                  </p>

                  <div className="pt-4 space-y-2.5">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#011F4B]/50">
                      Key Stage Deliverables
                    </p>
                    <ul className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                      {activeStage.outputs.map((out) => (
                        <li
                          key={out}
                          className="flex items-start gap-2 rounded-lg border border-[#011F4B]/8 bg-white p-3 text-xs font-medium text-[#011F4B]"
                        >
                          <CheckCircle2 className="h-4 w-4 text-[#06C1A6] shrink-0 mt-0.5" />
                          <span>{out}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 pt-5 border-t border-[#011F4B]/10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <span className="font-mono text-xs text-[#011F4B]/55 shrink-0">
                    Step {activeStageIdx + 1} / {GROWTH_FRAMEWORK.length}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveStageIdx((prev) => (prev + 1) % GROWTH_FRAMEWORK.length)
                    }
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-[#011F4B] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#023877] whitespace-nowrap cursor-pointer"
                  >
                    <span>
                      Next Stage:{' '}
                      {GROWTH_FRAMEWORK[(activeStageIdx + 1) % GROWTH_FRAMEWORK.length].title}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#06C1A6]" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CORE CAPABILITIES 10-TAB ARCHITECTURE */}
      <section className="bg-[#F7F8FA] py-20 lg:py-24 border-t border-[#011F4B]/6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#06C1A6]">
              Core Capabilities
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#011F4B]">
              Integrated Growth Architecture
            </h2>
          </div>

          {/* 10 Pill Tabs */}
          <div className="mt-8 flex flex-wrap gap-2">
            {CORE_CAPABILITIES.map((cap, idx) => {
              const active = idx === activeCapIdx;
              return (
                <button
                  key={cap.id}
                  type="button"
                  onClick={() => setActiveCapIdx(idx)}
                  className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? 'border-[#011F4B] bg-[#011F4B] text-white shadow-sm'
                      : 'border-[#011F4B]/12 bg-white text-[#011F4B]/75 hover:border-[#06C1A6]/60 hover:text-[#011F4B]'
                  }`}
                >
                  <span className={`font-mono text-[10px] ${active ? 'text-[#06C1A6]' : 'text-[#011F4B]/45'}`}>
                    {cap.number}
                  </span>
                  <span>{cap.name}</span>
                </button>
              );
            })}
          </div>

          {/* Capability Overview Panel */}
          <div className="mt-6 rounded-2xl border border-[#011F4B]/10 bg-white p-7 sm:p-9 shadow-xs">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7 space-y-3">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#06C1A6]">
                  Capability Overview · {activeCap.number}
                </p>
                <h3 className="font-display text-2xl font-bold text-[#011F4B]">
                  {activeCap.name}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#011F4B]/72">
                  {activeCap.summary}
                </p>
              </div>
              <div className="lg:col-span-5 space-y-3">
                <div className="space-y-2">
                  {activeCap.focusAreas.map((area) => (
                    <div
                      key={area}
                      className="flex items-center gap-2.5 rounded-lg border border-[#011F4B]/8 bg-[#F7F8FA] px-4 py-2.5 text-xs font-semibold text-[#011F4B]"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#06C1A6] shrink-0" />
                      <span>{area}</span>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => onOpenContact(activeCap.name)}
                  className="mt-2 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#011F4B] px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#023877] cursor-pointer"
                >
                  <span>Discuss {activeCap.name}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#06C1A6]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. SELECTED CLIENT WORK (REFINED NDA BRIEFINGS) */}
      <section className="bg-white py-20 lg:py-24 border-t border-[#011F4B]/6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-3">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#06C1A6]">
                Selected Client Work
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#011F4B]">
                Work That Moves Businesses Forward
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/work')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#011F4B] hover:text-[#05AD95] transition-colors cursor-pointer"
            >
              <span>View All Briefings</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {work.slice(0, 2).map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-[#011F4B]/10 bg-[#F7F8FA] p-7 transition-all duration-300 hover:border-[#06C1A6]/50 hover:bg-white hover:shadow-md"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#011F4B]/8 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#011F4B]">
                      <Lock className="h-3 w-3 text-[#06C1A6]" />
                      {item.statusLabel}
                    </span>
                    <span className="font-mono text-[11px] font-medium text-[#011F4B]/55">
                      {item.sector}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#011F4B]">
                    {item.client}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#011F4B]/72">
                    {item.mandate}
                  </p>
                  <p className="pt-1 font-mono text-[11px] font-semibold text-[#025682]">
                    {item.architecture}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#011F4B]/10">
                  <button
                    type="button"
                    onClick={() => onOpenContact(`NDA Briefing — ${item.client}`)}
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#011F4B] hover:text-[#05AD95] transition-colors cursor-pointer"
                  >
                    <span>Request Confidential Deck</span>
                    <ArrowUpRight className="h-4 w-4 text-[#06C1A6]" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. SECTORS */}
      <section className="bg-[#F7F8FA] py-20 lg:py-24 border-t border-[#011F4B]/6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#06C1A6]">
              Who We Work With
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#011F4B]">
              Tailored for High-Stakes Sectors
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SECTORS.map((sector) => (
              <div
                key={sector.title}
                className="rounded-xl border border-[#011F4B]/10 bg-white p-5 transition-all hover:border-[#06C1A6]/50 hover:shadow-sm"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-base font-bold text-[#011F4B]">
                    {sector.title}
                  </h3>
                  <span className="h-2 w-2 rounded-full bg-[#06C1A6]/70" />
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#011F4B]/68">
                  {sector.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. VERALICA BLOG */}
      <section className="bg-white py-20 lg:py-24 border-t border-[#011F4B]/6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-3">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#06C1A6]">
                Veralica Blog
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#011F4B]">
                Latest Articles &amp; Growth Playbooks
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/blog')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#011F4B] hover:text-[#05AD95] transition-colors cursor-pointer"
            >
              <span>All Blog Posts</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {insights.slice(0, 3).map((article) => {
              const coverImg = getArticleCoverImage(article);
              return (
                <article
                  key={article.id}
                  className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#011F4B]/10 bg-[#F7F8FA] transition-all duration-300 hover:-translate-y-1 hover:border-[#06C1A6]/50 hover:bg-white hover:shadow-md"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => onReadInsight(article)}
                      className="block w-full aspect-[16/9] overflow-hidden border-b border-[#011F4B]/8 bg-[#011F4B] cursor-pointer"
                    >
                      <img
                        src={coverImg}
                        alt={article.featuredImageAlt || article.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        loading="lazy"
                        decoding="async"
                      />
                    </button>
                    <div className="p-6 space-y-3">
                      <div className="flex items-center justify-between font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#06C1A6]">
                        <span>{article.category}</span>
                        <span className="text-[#011F4B]/45">{article.readTime}</span>
                      </div>
                      <h3 className="font-display text-lg font-bold leading-snug text-[#011F4B] group-hover:text-[#023877]">
                        {article.title}
                      </h3>
                      <p className="text-xs sm:text-sm leading-relaxed text-[#011F4B]/70">
                        {article.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-4 border-t border-[#011F4B]/8">
                    <button
                      type="button"
                      onClick={() => onReadInsight(article)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#011F4B] group-hover:text-[#05AD95] cursor-pointer"
                    >
                      <span>Read Article</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9B. VERALICA SAAS SOFTWARE SUITE (CRM & ERP) */}
      <section className="bg-[#F7F8FA] py-16 lg:py-20 border-t border-[#011F4B]/6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2.5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#06C1A6]">
                Veralica SaaS Suite
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#011F4B]">
                Enterprise Software Engineered In-House
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/products')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#011F4B] hover:text-[#05AD95] transition-colors cursor-pointer"
            >
              <span>Explore SaaS Suite</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {settings.saasProducts.map((product) => {
              const safeHref = sanitizeUrl(product.url);
              return (
                <div
                  key={product.id}
                  className="group rounded-2xl border border-[#011F4B]/12 bg-white p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-[#06C1A6]/60 hover:shadow-[0_20px_45px_-22px_rgba(1,31,75,0.18)]"
                >
                  <div className="space-y-3">
                    <span className="inline-flex items-center rounded-full bg-[#06C1A6]/12 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.15em] text-[#025682]">
                      {product.badge}
                    </span>
                    <h3 className="font-display text-2xl font-bold text-[#011F4B]">
                      {product.name}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#011F4B]/72">
                      {product.tagline}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#011F4B]/8 flex flex-wrap items-center gap-3">
                    {safeHref && (
                      <a
                        href={safeHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#011F4B] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-white hover:bg-[#023877] transition-colors"
                      >
                        <span>{product.ctaLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#06C1A6]" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => onNavigate('/products')}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#011F4B] hover:text-[#05AD95] cursor-pointer"
                    >
                      <span>View Features</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. BOTTOM EXECUTIVE CTA */}
      <section className="bg-[#F7F8FA] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#011F4B] bg-architectural-grid-dark px-6 py-12 sm:px-12 sm:py-16 text-center text-white shadow-xl">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#06C1A6]">
              {settings.ctaEyebrow}
            </p>
            <h2 className="mt-3 mx-auto max-w-2xl font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em]">
              {settings.ctaTitle}
            </h2>
            <p className="mt-4 mx-auto max-w-xl text-sm sm:text-base text-white/75">
              {settings.ctaSubtitle}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={() => onOpenContact()}
                className="inline-flex items-center gap-2 rounded-xl bg-[#06C1A6] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-[#011F4B] transition-all hover:bg-[#19d6ba] cursor-pointer"
              >
                <span>Start a Conversation</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/services')}
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-white/10 cursor-pointer"
              >
                <span>Review Practices</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
