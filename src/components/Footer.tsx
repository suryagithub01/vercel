import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { SiteSettings } from '../store/cmsStore';
import { ServiceItem } from '../data/siteData';
import { getServiceSlug } from '../utils/blogSeo';

interface FooterProps {
  settings: SiteSettings;
  services: ServiceItem[];
  onNavigate: (path: string) => void;
  onOpenContact: (presetService?: string) => void;
  onOpenLegal: (type: 'privacy' | 'terms') => void;
}

export const Footer: React.FC<FooterProps> = ({
  settings,
  services,
  onNavigate,
  onOpenContact,
  onOpenLegal,
}) => {
  const handleNav = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="bg-[#0B1220] text-white border-t border-white/[0.08]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-36 sm:pb-32">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 pb-14 border-b border-white/[0.08]">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <a href="/" onClick={(e) => handleNav(e, '/')} className="inline-block">
              <BrandLogo variant="dark" size="md" />
            </a>
            <p className="text-sm leading-relaxed text-white/58 max-w-xs">
              Digital marketing, brand strategy, and enterprise SaaS — headquartered in India, serving global leaders.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              {settings.socialLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-white/60 transition-colors hover:text-white"
                >
                  <span>{item.name}</span>
                  <ArrowUpRight className="h-3 w-3 text-[#06C1A6]" />
                </a>
              ))}
            </div>
          </div>

          {/* Company */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-white/40">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm text-white/70">
              {[
                { label: 'Home', path: '/' },
                { label: 'About', path: '/about' },
                { label: 'Services', path: '/services' },
                { label: 'Products', path: '/products' },
                { label: 'Work', path: '/work' },
                { label: 'Blog', path: '/blog' },
              ].map((link) => (
                <li key={link.path}>
                  <a
                    href={link.path}
                    onClick={(e) => handleNav(e, link.path)}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Practices */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-white/40">
              Practices
            </h3>
            <ul className="space-y-2.5 text-sm text-white/70">
              {services.slice(0, 7).map((service) => {
                const servicePath = `/services/${getServiceSlug(service)}`;
                return (
                  <li key={service.id}>
                    <a
                      href={servicePath}
                      onClick={(e) => handleNav(e, servicePath)}
                      className="transition-colors hover:text-white"
                    >
                      {service.title}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Contact & International Desks (India is Main Page; USA, UAE, UK are international desks) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-white/40">
              Advisory Desk
            </h3>
            <div className="space-y-2.5 text-sm text-white/70">
              <p>
                <a
                  href={`mailto:${settings.advisoryEmail}`}
                  className="hover:text-white transition-colors"
                >
                  {settings.advisoryEmail}
                </a>
              </p>
              <p>
                <a
                  href={`tel:${settings.advisoryPhone.replace(/[^+\d]/g, '')}`}
                  className="hover:text-white transition-colors"
                >
                  {settings.advisoryPhone}
                </a>
              </p>
              <p className="text-white/50 text-xs">{settings.officeAddress}</p>
            </div>

            <div className="pt-3 space-y-2">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">
                International Desks
              </p>
              <div className="flex flex-wrap gap-3 text-xs text-white/70">
                {[
                  { label: 'USA', path: '/locations/usa' },
                  { label: 'UAE / Dubai', path: '/locations/uae' },
                  { label: 'UK / London', path: '/locations/uk' },
                ].map((loc) => (
                  <a
                    key={loc.path}
                    href={loc.path}
                    onClick={(e) => handleNav(e, loc.path)}
                    className="underline decoration-white/25 underline-offset-4 hover:text-[#06C1A6] hover:decoration-[#06C1A6] transition-colors"
                  >
                    {loc.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onOpenContact()}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#06C1A6] hover:text-white transition-colors cursor-pointer"
              >
                <span>Schedule a Call</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-xs text-white/45">
          <p>© {new Date().getFullYear()} Veralica. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="transition-colors hover:text-white cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="transition-colors hover:text-white cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
