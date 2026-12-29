import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, CheckCircle2, ExternalLink } from 'lucide-react';
import { SaasProductItem, sanitizeUrl } from '../store/cmsStore';
import { EASE_EDITORIAL, Reveal } from './ui/MotionPrimitives';

interface SaasShowcaseProps {
  products: SaasProductItem[];
  onNavigateProducts: () => void;
  onOpenContact: (presetService?: string) => void;
}

const ProductPreviewCanvas: React.FC<{ index: number; name: string }> = ({
  index,
  name,
}) => {
  if (index === 0) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#2AE8C8]" />
            <span className="font-mono text-[11px] font-medium text-white/85">
              {name} · Enterprise Deal Board
            </span>
          </div>
          <span className="rounded-md bg-[#06C1A6]/15 px-2 py-0.5 font-mono text-[10px] text-[#2AE8C8]">
            Live Sync
          </span>
        </div>
        <div className="space-y-2.5">
          {[
            { account: 'Apex FinTech India', stage: 'Proposal', value: '₹18.5L', status: 'Active' },
            { account: 'Meridian Health USA', stage: 'Negotiation', value: '$42,000', status: 'Priority' },
            { account: 'Al-Noor Holdings UAE', stage: 'Discovery', value: 'AED 95k', status: 'Qualified' },
            { account: 'Kensington Advisory UK', stage: 'Closed Won', value: '£28,000', status: 'Won' },
          ].map((row, idx) => (
            <motion.div
              key={row.account}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.06, duration: 0.25 }}
              className="grid grid-cols-12 items-center rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-3 text-xs hover:border-[#2AE8C8]/40 transition-colors"
            >
              <span className="col-span-5 font-semibold text-white truncate">{row.account}</span>
              <span className="col-span-3 font-mono text-[11px] text-white/55">{row.stage}</span>
              <span className="col-span-2 font-mono text-[11px] font-semibold text-white text-right">
                {row.value}
              </span>
              <span className="col-span-2 text-right">
                <span className="inline-block rounded-md bg-[#06C1A6]/18 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#2AE8C8]">
                  {row.status}
                </span>
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  if (index === 1) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#2AE8C8]" />
            <span className="font-mono text-[11px] font-medium text-white/85">
              {name} · Finance &amp; Operations
            </span>
          </div>
          <span className="rounded-md bg-[#06C1A6]/15 px-2 py-0.5 font-mono text-[10px] text-[#2AE8C8]">
            Multi-Currency
          </span>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'Net Margin', value: '34.2%' },
            { label: 'Billing SLA', value: '98.4%' },
            { label: 'Entities', value: '04' },
          ].map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5"
            >
              <p className="font-mono text-[10px] text-white/45 uppercase">{kpi.label}</p>
              <p className="mt-1 font-display text-xl font-extrabold text-[#2AE8C8]">
                {kpi.value}
              </p>
            </div>
          ))}
        </div>
        <div className="space-y-2">
          {[
            { module: 'Automated GST & Global Invoicing', state: 'Synced' },
            { module: 'Role-Based Approvals & Audit Ledger', state: 'Verified' },
            { module: 'Resource & Inventory Utilization', state: 'Real-Time' },
          ].map((item, idx) => (
            <motion.div
              key={item.module}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.06, duration: 0.25 }}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-xs"
            >
              <span className="font-medium text-white/85">{item.module}</span>
              <span className="font-mono text-[10px] text-[#2AE8C8]">{item.state}</span>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#2AE8C8]" />
          <span className="font-mono text-[11px] font-medium text-white/85">
            {name} · Automated Lead Engine
          </span>
        </div>
        <span className="rounded-md bg-[#06C1A6]/15 px-2 py-0.5 font-mono text-[10px] text-[#2AE8C8]">
          Cloud API
        </span>
      </div>
      <div className="space-y-2.5">
        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5 text-xs text-white/85">
          <p className="font-mono text-[10px] text-white/45 mb-1">INBOUND WHATSAPP TRIGGER</p>
          <p>&ldquo;Need enterprise SEO + CRM setup for our Mumbai and Dubai teams.&rdquo;</p>
        </div>
        <div className="rounded-xl border border-[#06C1A6]/40 bg-[#06C1A6]/12 p-3.5 text-xs text-white">
          <p className="font-mono text-[10px] text-[#2AE8C8] mb-1">INSTANT CRM SYNC · 1.2s</p>
          <p>Qualified high-intent lead · Partner assigned · Calendar link dispatched.</p>
        </div>
      </div>
    </div>
  );
};

export const SaasShowcase: React.FC<SaasShowcaseProps> = ({
  products,
  onNavigateProducts,
  onOpenContact,
}) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeProduct = products[activeIdx] || products[0];

  if (!activeProduct) return null;

  const safeHref = sanitizeUrl(activeProduct.url);

  return (
    <section className="relative overflow-hidden bg-obsidian-stage text-white py-20 lg:py-28 border-y border-white/10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-architectural-grid-dark opacity-60"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl space-y-2.5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2AE8C8]">
                Veralica SaaS Suite
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em]">
                Enterprise Software Engineered In-House
              </h2>
            </div>

            <button
              type="button"
              onClick={onNavigateProducts}
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#2AE8C8] hover:text-white transition-colors cursor-pointer"
            >
              <span>All SaaS Platforms</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </Reveal>

        {/* Animated Product Switcher Pills */}
        <div className="mt-8 inline-flex flex-wrap gap-1.5 rounded-2xl border border-white/12 bg-white/[0.04] p-1.5">
          {products.map((product, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={product.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`relative rounded-xl px-4 py-2 text-xs font-bold transition-colors cursor-pointer ${
                  active ? 'text-[#070F1F]' : 'text-white/70 hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="saas-suite-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-[#2AE8C8]"
                  />
                )}
                <span className="relative z-10">{product.name}</span>
              </button>
            );
          })}
        </div>

        {/* Split Product Overview + Interactive Window */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProduct.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
            className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center"
          >
            <div className="lg:col-span-5 space-y-5">
              <div className="space-y-2.5">
                <span className="inline-block rounded-full border border-[#2AE8C8]/30 bg-[#06C1A6]/15 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#2AE8C8]">
                  {activeProduct.badge}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.02em]">
                  {activeProduct.name}
                </h3>
                <p className="text-sm leading-relaxed text-white/70">
                  {activeProduct.tagline}
                </p>
              </div>

              <ul className="space-y-2.5 pt-2">
                {activeProduct.features.slice(0, 3).map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 text-sm text-white/85"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[#2AE8C8] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                {safeHref && (
                  <a
                    href={safeHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#06C1A6] px-5 py-3 text-xs font-bold uppercase tracking-[0.11em] text-[#011F4B] shadow-[0_12px_28px_-10px_rgba(6,193,166,0.55)] transition-all hover:-translate-y-0.5 hover:bg-[#2AE8C8]"
                  >
                    <span>{activeProduct.ctaLabel || `Open ${activeProduct.name}`}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => onOpenContact(`${activeProduct.name} — Enterprise Demo`)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/18 bg-white/[0.05] px-5 py-3 text-xs font-semibold uppercase tracking-[0.11em] text-white transition-colors hover:bg-white/12 cursor-pointer"
                >
                  <span>Request Demo</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#2AE8C8]" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#0A1428]/90 backdrop-blur-xl shadow-[0_30px_70px_-20px_rgba(0,0,0,0.65)]">
                <div className="flex items-center gap-1.5 border-b border-white/10 bg-white/[0.03] px-4 py-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#06C1A6]" />
                  <span className="ml-2 font-mono text-[10px] text-white/40">
                    cloud.veralica.app
                  </span>
                </div>
                <div className="p-5 sm:p-6">
                  <ProductPreviewCanvas index={activeIdx} name={activeProduct.name} />
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
