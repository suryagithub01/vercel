import React from 'react';
import { ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { ServiceItem } from '../data/siteData';
import { getServiceSlug } from '../utils/blogSeo';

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
      <section className="bg-[#F7F8FA] bg-architectural-grid py-16 lg:py-24 border-b border-[#011F4B]/8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#06C1A6]">
              Comprehensive Growth Capabilities
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-[-0.025em] text-[#011F4B]">
              Strategic Services Built for Market Leadership.
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#011F4B]/72">
              Seven tightly integrated practices engineered to align brand positioning,
              search architecture, flagship digital experiences, and high-intent customer
              acquisition.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          {services.map((service) => (
            <div
              key={service.id}
              className="rounded-2xl border border-[#011F4B]/10 bg-[#F7F8FA] p-6 sm:p-8 transition-all hover:border-[#06C1A6]/50 hover:bg-white hover:shadow-md"
            >
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7 space-y-3">
                  <span className="font-mono text-xs font-bold tracking-[0.16em] text-[#06C1A6]">
                    PRACTICE {service.number}
                  </span>
                  <h2 className="font-display text-2xl font-bold text-[#011F4B]">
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
                  <p className="text-sm sm:text-base leading-relaxed text-[#011F4B]/72">
                    {service.fullDescription}
                  </p>
                </div>

                <div className="lg:col-span-5 space-y-4">
                  <ul className="space-y-2.5">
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
                      className="inline-flex items-center gap-2 rounded-xl bg-[#011F4B] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#023877]"
                    >
                      <span>View Service Details</span>
                      <ArrowRight className="h-4 w-4 text-[#06C1A6]" />
                    </a>
                    <button
                      type="button"
                      onClick={() => onOpenContact(service.title)}
                      className="inline-flex items-center gap-2 rounded-xl border border-[#011F4B]/15 bg-white px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#011F4B] transition-colors hover:border-[#06C1A6]/60 cursor-pointer"
                    >
                      <span>Inquire</span>
                      <ArrowUpRight className="h-4 w-4 text-[#06C1A6]" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-14">
          <div className="rounded-2xl bg-[#011F4B] p-8 sm:p-10 text-white flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-2">
              <h3 className="font-display text-2xl font-bold">
                Unsure which service to start with?
              </h3>
              <p className="text-sm text-white/75 max-w-xl">
                Book an executive diagnostic call and we will map out the highest-leverage
                sequence across all seven disciplines.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenContact('Full Partnership Advisory')}
              className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-[#06C1A6] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-[#011F4B] transition-colors hover:bg-[#19d6ba] cursor-pointer"
            >
              <span>Book Diagnostic Call</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
