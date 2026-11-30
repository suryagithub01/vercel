import React from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Layers,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { SaasProductItem, sanitizeUrl } from '../store/cmsStore';

interface ProductsPageProps {
  products: SaasProductItem[];
  onOpenContact: (presetService?: string) => void;
}

export const ProductsPage: React.FC<ProductsPageProps> = ({
  products,
  onOpenContact,
}) => {
  return (
    <div className="animate-page-in">
      {/* Hero */}
      <section className="bg-[#F7F8FA] bg-architectural-grid py-16 lg:py-24 border-b border-[#011F4B]/8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#06C1A6]">
              Veralica SaaS Suite
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-[-0.025em] text-[#011F4B]">
              Enterprise Software Built for Operational Clarity.
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#011F4B]/72">
              Beyond advisory and growth strategy, we engineer cloud-native SaaS platforms
              designed to unify client relationships, financial visibility, and multi-team
              execution.
            </p>
          </div>
        </div>
      </section>

      {/* CRM & ERP Product Cards */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {products.map((product, idx) => {
              const safeHref = sanitizeUrl(product.url);
              const Icon =
                product.id.includes('whatsapp') || idx === 2
                  ? MessageCircle
                  : idx === 0
                    ? Layers
                    : Cpu;
              return (
                <div
                  key={product.id}
                  className="flex flex-col justify-between rounded-3xl border border-[#011F4B]/12 bg-[#F7F8FA] p-7 sm:p-9 transition-all duration-300 hover:border-[#06C1A6]/60 hover:bg-white hover:shadow-[0_24px_60px_-24px_rgba(1,31,75,0.18)]"
                >
                  <div className="space-y-5">
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 rounded-full bg-[#06C1A6]/14 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#025682]">
                        <Icon className="h-3.5 w-3.5 text-[#06C1A6]" />
                        {product.badge}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#011F4B]/45">
                        <ShieldCheck className="h-3.5 w-3.5 text-[#06C1A6]" />
                        Cloud SaaS
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#011F4B]">
                        {product.name}
                      </h2>
                      <p className="text-sm sm:text-base font-medium text-[#023877]">
                        {product.tagline}
                      </p>
                      <p className="text-sm leading-relaxed text-[#011F4B]/72">
                        {product.description}
                      </p>
                    </div>

                    <div className="pt-2 space-y-2.5">
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#011F4B]/50">
                        Core Capabilities
                      </p>
                      <ul className="space-y-2">
                        {product.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-[#011F4B]/85"
                          >
                            <CheckCircle2 className="h-4 w-4 text-[#06C1A6] shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-[#011F4B]/10 flex flex-col sm:flex-row gap-3">
                    {safeHref && (
                      <a
                        href={safeHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#011F4B] px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white shadow-sm transition-colors hover:bg-[#023877]"
                      >
                        <span>{product.ctaLabel || `Open ${product.name}`}</span>
                        <ExternalLink className="h-3.5 w-3.5 text-[#06C1A6]" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => onOpenContact(`${product.name} — Enterprise Demo`)}
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl border border-[#011F4B]/15 bg-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#011F4B] transition-colors hover:border-[#06C1A6]/60 hover:bg-[#F7F8FA] cursor-pointer"
                    >
                      <span>Request Demo</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#06C1A6]" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Enterprise Integration CTA */}
          <div className="rounded-2xl bg-[#011F4B] p-8 sm:p-10 text-white flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-2">
              <h3 className="font-display text-2xl font-bold">
                Need Custom CRM + ERP Deployment for Your Organization?
              </h3>
              <p className="text-sm text-white/75 max-w-xl">
                Our engineering team configures private instances, custom domain mapping,
                role-based permissions, and data migration tailored to your workflows.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenContact('Veralica CRM & ERP Enterprise Onboarding')}
              className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-[#06C1A6] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-[#011F4B] transition-colors hover:bg-[#19d6ba] cursor-pointer"
            >
              <span>Schedule Architecture Call</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
