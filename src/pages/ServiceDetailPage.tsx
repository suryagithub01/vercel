import React, { useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  Layers,
  TrendingUp,
} from 'lucide-react';
import { ServiceItem } from '../data/siteData';
import { applyServiceSeo, getServiceSlug } from '../utils/blogSeo';

interface ServiceDetailPageProps {
  service: ServiceItem;
  allServices: ServiceItem[];
  onNavigate: (path: string) => void;
  onOpenContact: (presetService?: string) => void;
}

const ENGAGEMENT_STEPS = [
  {
    icon: Compass,
    step: 'Phase 01',
    title: 'Diagnostic & Commercial Audit',
    desc: 'We benchmark your current positioning, funnel leakage, search visibility, and competitor whitespace before writing a single tactic.',
  },
  {
    icon: Layers,
    step: 'Phase 02',
    title: 'Architecture & Execution Blueprint',
    desc: 'Senior partners codify a disciplined 90-day execution roadmap aligned to qualified pipeline, acquisition cost, and brand authority.',
  },
  {
    icon: TrendingUp,
    step: 'Phase 03',
    title: 'Compounding Optimization & Reporting',
    desc: 'Continuous telemetry, conversion iteration, and transparent executive reporting focused strictly on revenue impact.',
  },
];

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({
  service,
  allServices,
  onNavigate,
  onOpenContact,
}) => {
  useEffect(() => {
    applyServiceSeo(service);
  }, [service]);

  const otherServices = allServices.filter((s) => s.id !== service.id).slice(0, 3);
  const keywords = service.keywords || [];

  return (
    <div className="animate-page-in bg-white">
      {/* Hero + Breadcrumbs */}
      <section className="bg-[#F7F8FA] bg-architectural-grid border-b border-[#011F4B]/8 py-14 lg:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-5">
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
              href="/services"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/services');
              }}
              className="hover:text-[#011F4B]"
            >
              Services
            </a>
            <span>/</span>
            <span className="text-[#06C1A6] font-semibold">{service.title}</span>
          </nav>

          <span className="inline-flex items-center rounded-full bg-[#06C1A6]/15 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#025682]">
            Practice {service.number}
          </span>

          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.025em] text-[#011F4B] leading-[1.1]">
            {service.title}
          </h1>

          <p className="max-w-3xl text-base sm:text-lg leading-relaxed text-[#011F4B]/75">
            {service.fullDescription}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenContact(service.title)}
              className="inline-flex items-center gap-2 rounded-xl bg-[#011F4B] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-white shadow-sm transition-colors hover:bg-[#023877] cursor-pointer"
            >
              <span>Inquire About {service.title}</span>
              <ArrowUpRight className="h-4 w-4 text-[#06C1A6]" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#011F4B]/15 bg-white px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#011F4B] hover:bg-[#011F4B]/5 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4 text-[#06C1A6]" />
              <span>All Services</span>
            </button>
          </div>
        </div>
      </section>

      {/* Deliverables & Focus Keywords */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="space-y-5">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#06C1A6]">
                Scope &amp; Outcomes
              </p>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#011F4B]">
                Core Deliverables Included
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {service.deliverables.map((del, idx) => (
                <div
                  key={del}
                  className="rounded-2xl border border-[#011F4B]/10 bg-[#F7F8FA] p-6 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#06C1A6]">
                      0{idx + 1}
                    </span>
                    <CheckCircle2 className="h-4 w-4 text-[#06C1A6]" />
                  </div>
                  <p className="font-display text-sm sm:text-base font-bold text-[#011F4B] leading-snug">
                    {del}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 3-Step Execution Methodology */}
          <div className="space-y-5 pt-4 border-t border-[#011F4B]/8">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#06C1A6]">
                How We Execute
              </p>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#011F4B]">
                Our Engagement Architecture
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {ENGAGEMENT_STEPS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="rounded-2xl border border-[#011F4B]/10 bg-white p-6 space-y-3 shadow-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#06C1A6]">
                        {item.step}
                      </span>
                      <Icon className="h-5 w-5 text-[#011F4B]" />
                    </div>
                    <h3 className="font-display text-base font-bold text-[#011F4B]">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm leading-relaxed text-[#011F4B]/70">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Focus Keywords / Practice Specializations */}
          {keywords.length > 0 && (
            <div className="space-y-3 pt-4 border-t border-[#011F4B]/8">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#011F4B]/50">
                Key Practice Focus Areas
              </p>
              <div className="flex flex-wrap gap-2">
                {keywords.map((kw) => (
                  <span
                    key={kw}
                    className="rounded-full border border-[#011F4B]/12 bg-[#F7F8FA] px-3.5 py-1.5 font-mono text-[11px] text-[#011F4B]/75"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Direct CTA Banner */}
          <div className="rounded-2xl bg-[#011F4B] p-8 sm:p-10 text-white flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1.5">
              <h2 className="font-display text-xl sm:text-2xl font-bold">
                Ready to Scale With {service.title}?
              </h2>
              <p className="text-sm text-white/75 max-w-xl">
                Book an executive strategy session to review your current metrics and build a
                tailored roadmap.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenContact(service.title)}
              className="shrink-0 inline-flex items-center justify-center gap-2 rounded-xl bg-[#06C1A6] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-[#011F4B] hover:bg-[#19d6ba] cursor-pointer"
            >
              <span>Start a Conversation</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>

          {/* Related Services */}
          <div className="space-y-5 pt-4 border-t border-[#011F4B]/8">
            <h2 className="font-display text-xl font-bold text-[#011F4B]">
              Explore Related Practices
            </h2>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {otherServices.map((rel) => {
                const relPath = `/services/${getServiceSlug(rel)}`;
                return (
                  <a
                    key={rel.id}
                    href={relPath}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(relPath);
                    }}
                    className="group rounded-xl border border-[#011F4B]/10 bg-[#F7F8FA] p-5 flex flex-col justify-between transition-all hover:border-[#06C1A6]/50 hover:bg-white hover:shadow-sm"
                  >
                    <div className="space-y-2">
                      <span className="font-mono text-[10px] font-bold text-[#06C1A6]">
                        PRACTICE {rel.number}
                      </span>
                      <h3 className="font-display text-sm font-bold text-[#011F4B] group-hover:text-[#023877]">
                        {rel.title}
                      </h3>
                      <p className="text-xs text-[#011F4B]/65 line-clamp-2">
                        {rel.shortDescription}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#011F4B] group-hover:text-[#05AD95]">
                      Explore Service <ArrowRight className="h-3 w-3" />
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
