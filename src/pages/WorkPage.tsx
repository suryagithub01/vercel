import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Lock } from 'lucide-react';
import { WorkBriefing } from '../data/siteData';
import { InteractiveCard, PageHero, Reveal } from '../components/ui/MotionPrimitives';

interface WorkPageProps {
  work: WorkBriefing[];
  onOpenContact: (presetService?: string) => void;
}

export const WorkPage: React.FC<WorkPageProps> = ({ work, onOpenContact }) => {
  const [filter, setFilter] = useState('All');

  const filters = Array.from(
    new Set(['All', ...work.map((w) => w.sector), ...work.map((w) => w.practice)]),
  ).filter(Boolean);

  const filtered =
    filter === 'All'
      ? work
      : work.filter((item) => item.sector === filter || item.practice === filter);

  return (
    <div className="animate-page-in">
      <PageHero
        eyebrow="Selected Work"
        title="Confidential Client Mandates."
        subtitle="Anonymized executive briefings across enterprise advisory, healthcare, D2C, and education."
        metricLabel="Governance"
        metricValue="NDA Protected Briefings"
      />

      <section className="bg-[#F8FAFC] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-[#011F4B]/10 bg-white p-1.5 shadow-2xs">
            {filters.map((f) => {
              const active = filter === f;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  className={`relative rounded-xl px-4 py-2 text-xs font-bold transition-colors cursor-pointer ${
                    active ? 'text-white' : 'text-[#011F4B]/70 hover:text-[#011F4B]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="work-pill-active"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-[#011F4B]"
                    />
                  )}
                  <span className="relative z-10">{f}</span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {filtered.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.06}>
                <InteractiveCard className="h-full p-7 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#011F4B]/[0.06] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#011F4B]">
                        <Lock className="h-3 w-3 text-[#06C1A6]" />
                        {item.statusLabel}
                      </span>
                      <span className="font-mono text-[11px] text-[#011F4B]/55">
                        {item.sector}
                      </span>
                    </div>
                    <h2 className="font-display text-xl font-bold text-[#011F4B]">
                      {item.client}
                    </h2>
                    <p className="text-sm leading-relaxed text-[#0B1220]/68">
                      {item.mandate}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#011F4B]/8 flex items-center justify-between">
                    <span className="font-mono text-[11px] font-semibold text-[#02488C]">
                      {item.scope}
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenContact(`NDA Briefing — ${item.client}`)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.1em] text-[#011F4B] hover:text-[#05AD95] cursor-pointer"
                    >
                      <span>Request Deck</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#06C1A6]" />
                    </button>
                  </div>
                </InteractiveCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
