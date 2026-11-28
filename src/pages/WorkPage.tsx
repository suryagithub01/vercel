import React, { useState } from 'react';
import { ArrowUpRight, Lock } from 'lucide-react';
import { WorkBriefing } from '../data/siteData';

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
      <section className="bg-[#F7F8FA] bg-architectural-grid py-16 lg:py-24 border-b border-[#011F4B]/8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#06C1A6]">
              Selected Client Work
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-[-0.025em] text-[#011F4B]">
              Work That Moves Businesses Forward.
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#011F4B]/72">
              Due to executive confidentiality agreements, client identities and financial
              telemetry are shared exclusively during private advisory briefings.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => {
              const active = filter === f;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  className={`rounded-lg border px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'border-[#011F4B] bg-[#011F4B] text-white'
                      : 'border-[#011F4B]/12 bg-[#F7F8FA] text-[#011F4B]/75 hover:border-[#06C1A6]/60 hover:text-[#011F4B]'
                  }`}
                >
                  {f}
                </button>
              );
            })}
          </div>

          {/* Cards */}
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {filtered.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-[#011F4B]/10 bg-[#F7F8FA] p-7 transition-all hover:border-[#06C1A6]/50 hover:bg-white hover:shadow-md"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#011F4B]/8 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#011F4B]">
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
                  <p className="text-sm leading-relaxed text-[#011F4B]/72">
                    {item.mandate}
                  </p>
                  <p className="font-mono text-xs font-semibold text-[#025682]">
                    Scope: {item.scope}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#011F4B]/10">
                  <button
                    type="button"
                    onClick={() => onOpenContact(`NDA Briefing — ${item.client}`)}
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#011F4B] hover:text-[#05AD95] cursor-pointer"
                  >
                    <span>Request Confidential Briefing</span>
                    <ArrowUpRight className="h-4 w-4 text-[#06C1A6]" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 rounded-2xl border border-[#011F4B]/10 bg-[#F7F8FA] p-8 text-center space-y-4">
            <h3 className="font-display text-2xl font-bold text-[#011F4B]">
              Want to Review Relevant Work for Your Specific Sector?
            </h3>
            <p className="mx-auto max-w-xl text-sm text-[#011F4B]/70">
              We prepare tailored benchmark walkthroughs and anonymized architecture decks
              aligned to your industry before any commitment.
            </p>
            <button
              type="button"
              onClick={() => onOpenContact('Sector Case Study Briefing')}
              className="inline-flex items-center gap-2 rounded-xl bg-[#011F4B] px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#023877] cursor-pointer"
            >
              <span>Request Sector Deck</span>
              <ArrowUpRight className="h-4 w-4 text-[#06C1A6]" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
