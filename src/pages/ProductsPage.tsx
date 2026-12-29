import React from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Layers,
  MessageCircle,
} from 'lucide-react';
import { SaasProductItem, sanitizeUrl } from '../store/cmsStore';
import { InteractiveCard, PageHero, Reveal } from '../components/ui/MotionPrimitives';
import { SaasShowcase } from '../components/SaasShowcase';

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
      <PageHero
        eyebrow="Veralica SaaS Suite"
        title="Cloud Software Built for Operational Scale."
        subtitle="In-house CRM, ERP, and WhatsApp automation engineered for pipeline clarity and multi-team velocity."
        metricLabel="Architecture"
        metricValue="Cloud-Native · Multi-Currency"
      />

      {/* Interactive Live Preview Stage */}
      <SaasShowcase
        products={products}
        onNavigateProducts={() => window.scrollTo({ top: 700, behavior: 'smooth' })}
        onOpenContact={onOpenContact}
      />

      {/* Product Cards */}
      <section className="bg-[#F8FAFC] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product, idx) => {
            const safeHref = sanitizeUrl(product.url);
            const Icon =
              product.id.includes('whatsapp') || idx === 2
                ? MessageCircle
                : idx === 0
                  ? Layers
                  : Cpu;
            return (
              <Reveal key={product.id} delay={idx * 0.07}>
                <InteractiveCard className="h-full p-7 sm:p-8 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#011F4B] text-[#2AE8C8]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="rounded-full bg-[#06C1A6]/14 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.15em] text-[#025682]">
                        {product.badge}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h2 className="font-display text-2xl font-extrabold text-[#011F4B]">
                        {product.name}
                      </h2>
                      <p className="text-sm leading-relaxed text-[#0B1220]/68">
                        {product.tagline}
                      </p>
                    </div>

                    <ul className="space-y-2 pt-3 border-t border-[#011F4B]/8">
                      {product.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-[#011F4B]/85"
                        >
                          <CheckCircle2 className="h-4 w-4 text-[#06C1A6] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 pt-5 border-t border-[#011F4B]/8 flex flex-col sm:flex-row gap-2.5">
                    {safeHref && (
                      <a
                        href={safeHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#011F4B] px-4 py-3 text-xs font-bold uppercase tracking-[0.11em] text-white transition-colors hover:bg-[#023877]"
                      >
                        <span>{product.ctaLabel || `Open ${product.name}`}</span>
                        <ExternalLink className="h-3.5 w-3.5 text-[#2AE8C8]" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => onOpenContact(`${product.name} — Enterprise Demo`)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#011F4B]/15 bg-white px-4 py-3 text-xs font-bold uppercase tracking-[0.11em] text-[#011F4B] hover:border-[#06C1A6] transition-colors cursor-pointer"
                    >
                      <span>Demo</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#06C1A6]" />
                    </button>
                  </div>
                </InteractiveCard>
              </Reveal>
            );
          })}
        </div>
      </section>
    </div>
  );
};
