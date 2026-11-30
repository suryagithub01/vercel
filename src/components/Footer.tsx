import React from 'react';
import { Globe, Mail, MapPin, Phone } from 'lucide-react';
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
    <footer className="bg-[#011F4B] text-white border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-40 sm:pb-36">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <a href="/" onClick={(e) => handleNav(e, '/')} className="inline-block">
              <BrandLogo variant="dark" size="md" />
            </a>
            <p className="text-sm leading-relaxed text-white/70 max-w-sm">
              {settings.footerDescription}
            </p>
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              {settings.socialLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-white/80 transition-colors hover:border-[#06C1A6]/60 hover:bg-[#06C1A6]/15 hover:text-white"
                >
                  {item.name}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#06C1A6]">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              {[
                { label: 'Home', path: '/' },
                { label: 'About Veralica', path: '/about' },
                { label: 'Services', path: '/services' },
                { label: 'Products (CRM, ERP & WhatsApp)', path: '/products' },
                { label: 'Selected Work', path: '/work' },
                { label: 'Blog', path: '/blog' },
              ].map((link) => (
                <li key={link.path}>
                  <a
                    href={link.path}
                    onClick={(e) => handleNav(e, link.path)}
                    className="transition-colors hover:text-[#06C1A6]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => onOpenContact()}
                  className="transition-colors hover:text-[#06C1A6] cursor-pointer"
                >
                  Start a Conversation
                </button>
              </li>
            </ul>
          </div>

          {/* Capabilities Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#06C1A6]">
              Core Practices
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              {services.slice(0, 7).map((service) => {
                const servicePath = `/services/${getServiceSlug(service)}`;
                return (
                  <li key={service.id}>
                    <a
                      href={servicePath}
                      onClick={(e) => handleNav(e, servicePath)}
                      className="text-left transition-colors hover:text-[#06C1A6]"
                    >
                      {service.title}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Global Advisory Contact Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#06C1A6]">
              Global Advisory Desk
            </h3>
            <ul className="space-y-3 text-sm text-white/75">
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-[#06C1A6] shrink-0 mt-0.5" />
                <a
                  href={`mailto:${settings.advisoryEmail}`}
                  className="transition-colors hover:text-white"
                >
                  {settings.advisoryEmail}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-[#06C1A6] shrink-0 mt-0.5" />
                <a
                  href={`tel:${settings.advisoryPhone.replace(/[^+\d]/g, '')}`}
                  className="transition-colors hover:text-white"
                >
                  {settings.advisoryPhone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#06C1A6] shrink-0 mt-0.5" />
                <span>{settings.officeAddress}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Globe className="h-4 w-4 text-[#06C1A6] shrink-0 mt-0.5" />
                <div className="space-y-1.5">
                  <span className="text-white/65 block">{settings.serviceRegions}</span>
                  <div className="flex flex-wrap gap-x-2.5 gap-y-1 text-xs font-medium text-white/80">
                    {[
                      { label: 'India', path: '/locations/india' },
                      { label: 'USA', path: '/locations/usa' },
                      { label: 'UAE / Dubai', path: '/locations/uae' },
                      { label: 'UK / London', path: '/locations/uk' },
                    ].map((loc) => (
                      <a
                        key={loc.path}
                        href={loc.path}
                        onClick={(e) => handleNav(e, loc.path)}
                        className="underline decoration-[#06C1A6]/50 underline-offset-4 hover:text-[#06C1A6] transition-colors"
                      >
                        {loc.label}
                      </a>
                    ))}
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Clean Bottom Legal Bar — zero public admin/CMS links */}
        <div className="pt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-xs text-white/55">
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
