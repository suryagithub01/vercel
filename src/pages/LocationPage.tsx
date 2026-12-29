import React, { useEffect } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Globe,
  HelpCircle,
  MapPin,
} from 'lucide-react';
import { LOCATIONS, LocationProfile } from '../data/locationsData';
import { ServiceItem } from '../data/siteData';
import { applyLocationSeo, getServiceSlug } from '../utils/blogSeo';

interface LocationPageProps {
  location: LocationProfile;
  services: ServiceItem[];
  onNavigate: (path: string) => void;
  onOpenContact: (presetService?: string) => void;
}

export const LocationPage: React.FC<LocationPageProps> = ({
  location,
  services,
  onNavigate,
  onOpenContact,
}) => {
  useEffect(() => {
    applyLocationSeo(location);
  }, [location]);

  return (
    <div className="animate-page-in bg-white">
      {/* Regional Hero */}
      <section className="bg-[#F7F8FA] bg-architectural-grid border-b border-[#011F4B]/8 py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-6">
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
            <span>Global Markets</span>
            <span>/</span>
            <span className="text-[#06C1A6] font-semibold">{location.country}</span>
          </nav>

          <div className="inline-flex items-center gap-2 rounded-full border border-[#011F4B]/10 bg-white px-3.5 py-1.5 shadow-xs">
            <Globe className="h-3.5 w-3.5 text-[#06C1A6] shrink-0" />
            <span className="font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] text-[#011F4B]">
              {location.heroEyebrow}
            </span>
          </div>

          <h1 className="max-w-4xl font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.025em] leading-[1.08] text-[#011F4B]">
            {location.heroHeadline}
          </h1>

          <p className="max-w-3xl text-base sm:text-lg leading-relaxed text-[#011F4B]/75">
            {location.heroSubheadline}
          </p>

          <div className="flex flex-wrap items-center gap-2 text-xs text-[#011F4B]/65">
            <MapPin className="h-4 w-4 text-[#06C1A6] shrink-0" />
            <span className="font-medium">{location.hubs}</span>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenContact(`${location.country} Growth Advisory`)}
              className="inline-flex items-center gap-2 rounded-xl bg-[#011F4B] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-white shadow-sm hover:bg-[#023877] cursor-pointer"
            >
              <span>Book {location.shortLabel} Strategy Call</span>
              <ArrowUpRight className="h-4 w-4 text-[#06C1A6]" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#011F4B]/15 bg-white px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#011F4B] hover:bg-[#011F4B]/5 cursor-pointer"
            >
              <span>Explore All Services</span>
              <ArrowRight className="h-4 w-4 text-[#06C1A6]" />
            </button>
          </div>
        </div>
      </section>

      {/* Market Overview & Advantages */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5 space-y-2">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#06C1A6]">
                Market Context · {location.country}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#011F4B]">
                Why Standard Agencies Underperform in {location.country}
              </h2>
            </div>
            <div className="lg:col-span-7">
              <p className="text-sm sm:text-base leading-relaxed text-[#011F4B]/75">
                {location.marketOverview}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {location.advantages.map((adv, idx) => (
              <div
                key={adv.title}
                className="rounded-2xl border border-[#011F4B]/10 bg-[#F7F8FA] p-6 space-y-3"
              >
                <span className="font-mono text-xs font-bold text-[#06C1A6]">0{idx + 1}</span>
                <h3 className="font-display text-lg font-bold text-[#011F4B]">{adv.title}</h3>
                <p className="text-sm leading-relaxed text-[#011F4B]/70">{adv.desc}</p>
              </div>
            ))}
          </div>

          {/* Core Services Available in Region */}
          <div className="space-y-5 pt-6 border-t border-[#011F4B]/8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#06C1A6]">
                  Practices Available in {location.country}
                </p>
                <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#011F4B]">
                  Full-Spectrum Growth Capabilities
                </h2>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => {
                const servicePath = `/services/${getServiceSlug(service)}`;
                return (
                  <a
                    key={service.id}
                    href={servicePath}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(servicePath);
                    }}
                    className="group rounded-xl border border-[#011F4B]/10 bg-white p-5 flex flex-col justify-between transition-all hover:border-[#06C1A6]/60 hover:shadow-sm"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] font-bold text-[#06C1A6]">
                          {service.number}
                        </span>
                        <CheckCircle2 className="h-4 w-4 text-[#06C1A6]" />
                      </div>
                      <h3 className="font-display text-base font-bold text-[#011F4B] group-hover:text-[#023877]">
                        {service.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-[#011F4B]/65">
                        {service.shortDescription}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#011F4B] group-hover:text-[#05AD95]">
                      Explore Practice <ArrowRight className="h-3 w-3" />
                    </span>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Regional FAQs (matches FAQPage JSON-LD) */}
          <div className="space-y-4 pt-6 border-t border-[#011F4B]/8">
            <div className="flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-[#06C1A6]" />
              <h2 className="font-display text-2xl font-bold text-[#011F4B]">
                {location.country} Advisory FAQs
              </h2>
            </div>
            <div className="space-y-3">
              {location.faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-xl border border-[#011F4B]/10 bg-[#F7F8FA] p-5 space-y-2"
                >
                  <h3 className="font-display text-base font-bold text-[#011F4B]">
                    {faq.question}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#011F4B]/75">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Global Region Switcher */}
          <div className="rounded-2xl bg-[#011F4B] p-8 text-white flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1.5">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#06C1A6]">
                Global Presence
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-bold">
                Explore Our Other Regional Practices
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {LOCATIONS.map((loc) => {
                const targetPath = loc.slug === 'india' ? '/' : `/locations/${loc.slug}`;
                const label = loc.slug === 'india' ? 'India (HQ)' : loc.shortLabel;
                return (
                  <a
                    key={loc.slug}
                    href={targetPath}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(targetPath);
                    }}
                    className={`rounded-lg px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] transition-colors ${
                      loc.slug === location.slug
                        ? 'bg-[#06C1A6] text-[#011F4B]'
                        : 'border border-white/20 text-white/85 hover:bg-white/10'
                    }`}
                  >
                    {label}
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
