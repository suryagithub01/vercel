import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

export type PublicRoute = '/' | '/about' | '/services' | '/products' | '/work' | '/blog';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  onOpenContact: (presetService?: string) => void;
}

const NAV_ITEMS: { label: string; path: PublicRoute }[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Products', path: '/products' },
  { label: 'Work', path: '/work' },
  { label: 'Blog', path: '/blog' },
];

export const Navbar: React.FC<NavbarProps> = ({
  currentPath,
  onNavigate,
  onOpenContact,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentPath]);

  const handleLinkClick = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-white/92 backdrop-blur-md shadow-[0_6px_28px_-12px_rgba(1,31,75,0.14)] border-b border-[#011F4B]/10'
          : 'bg-[#F7F8FA]/90 backdrop-blur-md border-b border-[#011F4B]/8'
      }`}
    >
      <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Lockup */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#06C1A6]"
        >
          <BrandLogo variant="light" size="md" />
        </a>

        {/* Desktop Navigation (switches cleanly to drawer below lg / 1024px so tablet never overflows) */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7 xl:gap-8">
          {NAV_ITEMS.map((item) => {
            const active =
              item.path === '/'
                ? currentPath === '/'
                : currentPath.startsWith(item.path);
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.path)}
                className={`relative py-2 text-[0.875rem] font-medium tracking-[0.01em] transition-colors ${
                  active
                    ? 'text-[#011F4B] font-semibold'
                    : 'text-[#011F4B]/70 hover:text-[#011F4B]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-[#06C1A6] transition-transform duration-300 origin-left ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
          <button
            type="button"
            onClick={() => onOpenContact()}
            className="py-2 text-[0.875rem] font-medium text-[#011F4B]/70 hover:text-[#011F4B] transition-colors cursor-pointer"
          >
            Contact
          </button>
        </nav>

        {/* Desktop Primary CTA */}
        <div className="hidden lg:flex items-center">
          <button
            type="button"
            onClick={() => onOpenContact()}
            className="group inline-flex items-center gap-2 rounded-lg bg-[#011F4B] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-white shadow-sm transition-all duration-200 hover:bg-[#023877] hover:shadow-md cursor-pointer"
          >
            <span>Start a Conversation</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#06C1A6] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

        {/* Tablet & Mobile Menu Button */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={() => onOpenContact()}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-[#011F4B] px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#023877] cursor-pointer"
          >
            <span>Inquire</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#06C1A6]" />
          </button>
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#011F4B]/12 bg-white text-[#011F4B] transition-colors hover:bg-[#011F4B]/5 cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Slide-Down Drawer (Tablet & Mobile) */}
      <div
        className={`lg:hidden overflow-hidden border-t border-[#011F4B]/8 bg-white transition-all duration-300 ease-out ${
          mobileOpen ? 'max-h-[420px] opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 space-y-1">
          {NAV_ITEMS.map((item) => {
            const active =
              item.path === '/'
                ? currentPath === '/'
                : currentPath.startsWith(item.path);
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.path)}
                className={`flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-[#011F4B]/6 text-[#011F4B] font-semibold'
                    : 'text-[#011F4B]/75 hover:bg-[#011F4B]/4 hover:text-[#011F4B]'
                }`}
              >
                <span>{item.label}</span>
                {active && <span className="h-1.5 w-1.5 rounded-full bg-[#06C1A6]" />}
              </a>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenContact();
            }}
            className="w-full flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium text-[#011F4B]/75 hover:bg-[#011F4B]/4 hover:text-[#011F4B] cursor-pointer"
          >
            <span>Contact</span>
          </button>
          <div className="pt-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenContact();
              }}
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#011F4B] px-5 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#023877] cursor-pointer"
            >
              <span>Start a Conversation</span>
              <ArrowUpRight className="h-4 w-4 text-[#06C1A6]" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
