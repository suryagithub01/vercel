import React from 'react';
import { ArrowUpRight, Compass, Layers, Shield } from 'lucide-react';
import { CORE_VALUES } from '../data/siteData';
import { SiteSettings } from '../store/cmsStore';

interface AboutPageProps {
  settings: SiteSettings;
  onOpenContact: (presetService?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ settings, onOpenContact }) => {
  return (
    <div className="animate-page-in">
      {/* Page Hero */}
      <section className="bg-[#F7F8FA] bg-architectural-grid py-16 lg:py-24 border-b border-[#011F4B]/8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#06C1A6]">
              {settings.aboutEyebrow}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-[-0.025em] text-[#011F4B]">
              {settings.aboutTitle}
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#011F4B]/72">
              {settings.aboutSubtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Story & Philosophy */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div className="rounded-2xl border border-[#011F4B]/10 bg-[#F7F8FA] p-8 space-y-4">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#06C1A6]">
              01 · Our Story
            </p>
            <h2 className="font-display text-2xl font-bold text-[#011F4B]">
              {settings.storyTitle}
            </h2>
            <p className="text-sm leading-relaxed text-[#011F4B]/72">
              {settings.storyBody}
            </p>
          </div>

          <div className="rounded-2xl border border-[#011F4B]/10 bg-[#F7F8FA] p-8 space-y-4">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#06C1A6]">
              02 · Our Philosophy
            </p>
            <h2 className="font-display text-2xl font-bold text-[#011F4B]">
              {settings.philosophyTitle}
            </h2>
            <p className="text-sm leading-relaxed text-[#011F4B]/72">
              {settings.philosophyBody}
            </p>
          </div>
        </div>
      </section>

      {/* Built to Evolve Into Veralica Group */}
      <section className="bg-[#011F4B] py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#06C1A6]">
              Long-Term Horizon
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold">
              {settings.groupTitle}
            </h2>
            <p className="text-sm sm:text-base text-white/75">
              {settings.groupSubtitle}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                icon: Compass,
                title: 'Strategic Growth & Performance',
                desc: 'Precision demand capture, technical search equity, and full-funnel commercial analytics.',
              },
              {
                icon: Layers,
                title: 'Corporate Narrative & Intelligence',
                desc: 'Brand architecture, institutional design flagships, and category-defining thought leadership.',
              },
              {
                icon: Shield,
                title: 'Enterprise & Venture Advisory',
                desc: 'Senior boardroom counsel for market expansion, M&A positioning, and multi-market launches.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/12 bg-white/[0.04] p-7 space-y-3"
                >
                  <Icon className="h-6 w-6 text-[#06C1A6]" />
                  <h3 className="font-display text-lg font-bold">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-white/72">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-[#F7F8FA] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#06C1A6]">
              Our Core Values
            </p>
            <h2 className="font-display text-3xl font-bold text-[#011F4B]">
              Principles That Govern Every Engagement
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_VALUES.map((val, idx) => (
              <div
                key={val.title}
                className="rounded-2xl border border-[#011F4B]/10 bg-white p-6"
              >
                <span className="font-mono text-xs font-bold text-[#06C1A6]">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-[#011F4B]">
                  {val.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#011F4B]/70">
                  {val.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 text-center">
            <button
              type="button"
              onClick={() => onOpenContact()}
              className="inline-flex items-center gap-2 rounded-xl bg-[#011F4B] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-white shadow-sm transition-colors hover:bg-[#023877] cursor-pointer"
            >
              <span>Build Your Growth Strategy With Veralica</span>
              <ArrowUpRight className="h-4 w-4 text-[#06C1A6]" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
