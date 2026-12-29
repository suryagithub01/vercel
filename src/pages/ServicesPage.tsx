import React from 'react';
import { ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { ServiceItem } from '../data/siteData';
import { getServiceSlug } from '../utils/blogSeo';
import { InteractiveCard, PageHero, Reveal } from '../components/ui/MotionPrimitives';

interface ServicesPageProps {
  services: ServiceItem[];
  onNavigate: (path: string) => void;
  onOpenContact: (presetService?: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  services,
  onNavigate,
  onOpenContact,
}) => {
  return (
    <div className="animate-page-in">
      <PageHero
        eyebrow="Capabilities"
        title="Seven Practices Built for Market Leadership."
        subtitle="Integrated brand strategy, technical SEO, flagship web engineering, and high-intent paid acquisition."
        metricLabel="Execution Model"
        metricValue="Senior Partner Led"
      />

      <section className="bg-[#F8FAFC] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-5">
          {services.map((service, idx) => (
            <Reveal key={service.id} delay={(idx % 2) * 0.05}>
              <InteractiveCard className="p-6 sm:p-8">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-7 space-y-2.5">
                    <span className="font-mono text-xs font-bold tracking-[0.16em] text-[#06C1A6]">
                      PRACTICE {service.number}
                    </span>
                    <h2 className="font-display text-2xl font-extrabold text-[#011F4B]">
                      <a
                        href={`/services/${getServiceSlug(service)}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`/services/${getServiceSlug(service)}`);
                        }}
                        className="hover:text-[#023877] transition-colors"
                      >
                        {service.title}
                      </a>
                    </h2>
                    <p className="text-sm leading-relaxed text-[#0B1220]/68 max-w-xl">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="lg:col-span-5 space-y-4">
                    <ul className="space-y-2">
                      {service.deliverables.map((del) => (
                        <li
                          key={del}
                          className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-[#011F4B]/85"
                        >
                          <CheckCircle2 className="h-4 w-4 text-[#06C1A6] shrink-0 mt-0.5" />
                          <span>{del}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <a
                        href={`/services/${getServiceSlug(service)}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`/services/${getServiceSlug(service)}`);
                        }}
                        className="inline-flex items-center gap-2 rounded-xl bg-[#011F4B] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.11em] text-white transition-colors hover:bg-[#023877]"
                      >
                        <span>Explore</span>
                        <ArrowRight className="h-3.5 w-3.5 text-[#2AE8C8]" />
                      </a>
                      <button
                        type="button"
                        onClick={() => onOpenContact(service.title)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#011F4B]/15 bg-white px-4 py-2.5 text-xs font-bold uppercase tracking-[0.11em] text-[#011F4B] hover:border-[#06C1A6] cursor-pointer"
                      >
                        <span>Inquire</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#06C1A6]" />
                      </button>
                    </div>
                  </div>
                </div>
              </InteractiveCard>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
};
