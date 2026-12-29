import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  Globe2,
  Layers,
  TrendingUp,
} from 'lucide-react';
import { EASE_EDITORIAL, TiltStage } from './ui/MotionPrimitives';

type StageView = 'growth' | 'saas' | 'authority';

interface HeroStageProps {
  onNavigate: (path: string) => void;
  onOpenContact: (presetService?: string) => void;
}

export const HeroStage: React.FC<HeroStageProps> = ({
  onNavigate,
  onOpenContact,
}) => {
  const [view, setView] = useState<StageView>('growth');

  return (
    <TiltStage className="relative mx-auto w-full max-w-xl lg:max-w-none pt-10 pb-10 sm:px-3">
      {/* Ambient sculptural glow behind the floating stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-2 inset-y-6 rounded-3xl bg-gradient-to-tr from-[#011F4B]/15 via-[#06C1A6]/20 to-[#0284C7]/15 blur-2xl"
      />

      {/* Floating Top-Left Parallax Badge — positioned cleanly above the window chrome */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none hidden sm:flex items-center gap-2.5 absolute top-0 left-6 z-20 rounded-2xl border border-[#011F4B]/12 bg-white/95 backdrop-blur-xl px-3.5 py-2 shadow-[0_18px_38px_-12px_rgba(1,31,75,0.22)]"
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#06C1A6]/15 text-[#011F4B]">
          <Globe2 className="h-3.5 w-3.5 text-[#059E88]" />
        </span>
        <div className="leading-tight">
          <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-[#011F4B]/55">
            India HQ + Global
          </p>
          <p className="font-display text-[11px] font-bold text-[#011F4B]">
            IN · USA · UAE · UK
          </p>
        </div>
      </motion.div>

      {/* Main Layered Studio Command Window */}
      <div className="relative z-10 overflow-hidden rounded-3xl border border-[#011F4B]/14 bg-[#070F1F] text-white shadow-[0_32px_72px_-20px_rgba(1,31,75,0.42)]">
        {/* Window Top Chrome + Interactive Mode Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-white/[0.03] px-5 py-3.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#06C1A6]" />
            <span className="ml-2 font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">
              Veralica Studio OS
            </span>
          </div>

          <div className="inline-flex rounded-xl bg-white/[0.06] p-1 border border-white/10">
            {(
              [
                { id: 'growth', label: 'Growth' },
                { id: 'saas', label: 'SaaS Suite' },
                { id: 'authority', label: 'SEO & Brand' },
              ] as const
            ).map((tab) => {
              const active = view === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setView(tab.id)}
                  className={`relative rounded-lg px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                    active ? 'text-[#070F1F]' : 'text-white/65 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="hero-stage-pill"
                      transition={{ type: 'spring', stiffness: 440, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-[#2AE8C8]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Animated Stage Body */}
        <div className="p-5 sm:p-6 min-h-[296px] flex flex-col justify-between bg-architectural-grid-dark">
          <AnimatePresence mode="wait">
            {view === 'growth' && (
              <motion.div
                key="growth"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.26, ease: EASE_EDITORIAL }}
                className="space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#2AE8C8]">
                      Integrated Acquisition Architecture
                    </p>
                    <h2 className="mt-0.5 font-display text-lg font-bold text-white">
                      Strategy-Led Demand Engine
                    </h2>
                  </div>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#06C1A6]/15 text-[#2AE8C8]">
                    <TrendingUp className="h-4 w-4" />
                  </span>
                </div>

                <div className="space-y-3 pt-1">
                  {[
                    { label: 'Commercial Search & Organic Equity', pct: 92, tag: 'Technical SEO' },
                    { label: 'High-Intent Paid Pipeline Capture', pct: 86, tag: 'Google & Meta' },
                    { label: 'Brand Positioning & Landing CRO', pct: 95, tag: 'Flagship Web' },
                  ].map((bar, idx) => (
                    <div
                      key={bar.label}
                      className="rounded-xl border border-white/10 bg-white/[0.04] p-3 space-y-2"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-white/90">{bar.label}</span>
                        <span className="font-mono text-[10px] text-[#2AE8C8]">{bar.tag}</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${bar.pct}%` }}
                          transition={{
                            duration: 0.75,
                            delay: 0.08 + idx * 0.1,
                            ease: EASE_EDITORIAL,
                          }}
                          className="h-full rounded-full bg-gradient-to-r from-[#06C1A6] to-[#2AE8C8]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {view === 'saas' && (
              <motion.div
                key="saas"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.26, ease: EASE_EDITORIAL }}
                className="space-y-3.5"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#2AE8C8]">
                      In-House Cloud Software
                    </p>
                    <h2 className="mt-0.5 font-display text-lg font-bold text-white">
                      CRM · ERP · WhatsApp Cloud
                    </h2>
                  </div>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#06C1A6]/15 text-[#2AE8C8]">
                    <Layers className="h-4 w-4" />
                  </span>
                </div>

                <div className="space-y-2">
                  {[
                    {
                      app: 'Veralica CRM',
                      desc: 'Lead routing, pipeline velocity & client portals',
                      state: 'Live Cloud',
                    },
                    {
                      app: 'Veralica ERP',
                      desc: 'GST/multi-currency billing, finance & operations',
                      state: 'Enterprise',
                    },
                    {
                      app: 'Veralica WhatsApp',
                      desc: 'Automated broadcasts, flows & instant CRM sync',
                      state: 'API Ready',
                    },
                  ].map((item, idx) => (
                    <motion.div
                      key={item.app}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.07, duration: 0.25 }}
                      onClick={() => onNavigate('/products')}
                      className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] p-3 hover:border-[#2AE8C8]/50 hover:bg-white/[0.08] transition-all cursor-pointer"
                    >
                      <div>
                        <p className="font-display text-xs font-bold text-white flex items-center gap-1.5">
                          {item.app}
                          <ArrowUpRight className="h-3 w-3 text-[#2AE8C8] opacity-0 group-hover:opacity-100 transition-opacity" />
                        </p>
                        <p className="text-[11px] text-white/60">{item.desc}</p>
                      </div>
                      <span className="rounded-md bg-[#06C1A6]/15 px-2 py-0.5 font-mono text-[10px] text-[#2AE8C8]">
                        {item.state}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {view === 'authority' && (
              <motion.div
                key="authority"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.26, ease: EASE_EDITORIAL }}
                className="space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#2AE8C8]">
                      Category Leadership
                    </p>
                    <h2 className="mt-0.5 font-display text-lg font-bold text-white">
                      Brand &amp; Search Benchmarks
                    </h2>
                  </div>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#06C1A6]/15 text-[#2AE8C8]">
                    <BarChart3 className="h-4 w-4" />
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2.5">
                  {[
                    { k: '99/100', l: 'Core Web Vitals' },
                    { k: 'Senior', l: 'Partner Led' },
                    { k: '< 24h', l: 'Advisory SLA' },
                  ].map((m) => (
                    <div
                      key={m.l}
                      className="rounded-xl border border-white/10 bg-white/[0.04] p-3 text-center"
                    >
                      <p className="font-display text-base font-extrabold text-[#2AE8C8]">
                        {m.k}
                      </p>
                      <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-white/55">
                        {m.l}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5 space-y-2">
                  {[
                    'Differentiated market positioning before media spend',
                    'Commercial-intent search hubs built for decision-makers',
                  ].map((pt) => (
                    <div key={pt} className="flex items-center gap-2 text-xs text-white/80">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#2AE8C8] shrink-0" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Window Bottom Bar */}
          <div className="mt-5 pt-3.5 border-t border-white/10 flex items-center justify-between text-[11px]">
            <span className="font-mono text-white/50">7 Practices · 3 SaaS Platforms</span>
            <button
              type="button"
              onClick={() => onOpenContact('Growth & SaaS Strategy Call')}
              className="inline-flex items-center gap-1 font-semibold text-[#2AE8C8] hover:text-white transition-colors cursor-pointer"
            >
              <span>Book Diagnostic</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Floating Bottom-Right Parallax Badge — positioned cleanly below the window footer */}
      <motion.div
        animate={{ y: [0, 5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
        className="pointer-events-none hidden sm:flex items-center gap-2.5 absolute bottom-0 right-6 z-20 rounded-2xl border border-[#011F4B]/12 bg-white/95 backdrop-blur-xl px-3.5 py-2 shadow-[0_18px_38px_-12px_rgba(1,31,75,0.2)]"
      >
        <span className="h-2 w-2 rounded-full bg-[#06C1A6]" />
        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#011F4B]">
          Marketing + In-House SaaS Studio
        </span>
      </motion.div>
    </TiltStage>
  );
};
