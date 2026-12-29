import React from 'react';
import { ArrowUpRight, Compass, Layers, Shield } from 'lucide-react';
import { CORE_VALUES } from '../data/siteData';
import { SiteSettings } from '../store/cmsStore';
import { InteractiveCard, PageHero, Reveal } from '../components/ui/MotionPrimitives';

interface AboutPageProps {
  settings: SiteSettings;
  onOpenContact: (presetService?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ settings, onOpenContact }) => {
  return (
    <div className="animate-page-in">
      <PageHero
        eyebrow={settings.aboutEyebrow}
        title={settings.aboutTitle}
        subtitle={settings.aboutSubtitle}
        metricLabel="Headquarters"
        metricValue="India + Global Desks"
      />

      <section className="bg-[#F8FAFC] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-7 lg:grid-cols-2">
          <Reveal>
            <InteractiveCard className="h-full p-8 space-y-3">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#06C1A6]">
                01 · Our Story
              </p>
              <h2 className="font-display text-2xl font-extrabold text-[#011F4B]">
                {settings.storyTitle}
              </h2>
              <p className="text-sm leading-relaxed text-[#0B1220]/68">
                {settings.storyBody}
              </p>
            </InteractiveCard>
          </Reveal>

          <Reveal delay={0.08}>
            <InteractiveCard className="h-full p-8 space-y-3">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#06C1A6]">
                02 · Our Philosophy
              </p>
              <h2 className="font-display text-2xl font-extrabold text-[#011F4B]">
                {settings.philosophyTitle}
              </h2>
              <p className="text-sm leading-relaxed text-[#0B1220]/68">
                {settings.philosophyBody}
              </p>
            </InteractiveCard>
          </Reveal>
        </div>
      </section>

      <section className="bg-obsidian-stage bg-architectural-grid-dark py-20 text-white border-y border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl space-y-2.5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2AE8C8]">
                Long-Term Horizon
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold">
                {settings.groupTitle}
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                icon: Compass,
                title: 'Strategic Growth & Performance',
                desc: 'Demand capture, technical search equity, and full-funnel attribution.',
              },
              {
                icon: Layers,
                title: 'Enterprise SaaS Engineering',
                desc: 'Cloud-native CRM, ERP, and automated messaging built in-house.',
              },
              {
                icon: Shield,
                title: 'Executive Brand Advisory',
                desc: 'Positioning counsel for market expansion across India, USA, UAE, and UK.',
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 0.07}>
                  <InteractiveCard dark className="h-full p-7 space-y-3">
                    <Icon className="h-6 w-6 text-[#2AE8C8]" />
                    <h3 className="font-display text-lg font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-white/70">{item.desc}</p>
                  </InteractiveCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-display text-3xl font-extrabold text-[#011F4B]">
              Core Principles
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_VALUES.map((val, idx) => (
              <Reveal key={val.title} delay={(idx % 3) * 0.05}>
                <InteractiveCard className="h-full p-6">
                  <span className="font-mono text-xs font-bold text-[#06C1A6]">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#011F4B]">
                    {val.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#0B1220]/65">
                    {val.description}
                  </p>
                </InteractiveCard>
              </Reveal>
            ))}
          </div>

          <div className="mt-12">
            <button
              type="button"
              onClick={() => onOpenContact()}
              className="inline-flex items-center gap-2 rounded-xl bg-[#011F4B] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-white shadow-md hover:bg-[#023877] cursor-pointer"
            >
              <span>Start a Conversation</span>
              <ArrowUpRight className="h-4 w-4 text-[#2AE8C8]" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
