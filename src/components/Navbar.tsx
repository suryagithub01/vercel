import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { EASE_EDITORIAL } from './ui/MotionPrimitives';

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
          ? 'bg-white/90 backdrop-blur-xl shadow-[0_8px_30px_-14px_rgba(1,31,75,0.16)] border-b border-[#011F4B]/10'
          : 'bg-white/75 backdrop-blur-lg border-b border-[#011F4B]/8'
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#06C1A6]"
        >
          <BrandLogo variant="light" size="md" />
        </a>

        {/* Animated Floating Pill Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-1 rounded-full border border-[#011F4B]/10 bg-[#F8FAFC]/90 p-1 shadow-2xs"
        >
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
                className={`relative rounded-full px-4 py-1.5 text-[0.84rem] font-medium transition-colors ${
                  active
                    ? 'text-white font-semibold'
                    : 'text-[#011F4B]/70 hover:text-[#011F4B]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="veralica-nav-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#011F4B] shadow-xs"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Desktop Primary CTA */}
        <div className="hidden lg:flex items-center">
          <motion.button
            whileHover={{ y: -1.5 }}
            whileTap={{ scale: 0.98 }}
            type="button"
            onClick={() => onOpenContact()}
            className="group inline-flex items-center gap-2 rounded-xl bg-[#011F4B] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.11em] text-white shadow-[0_10px_24px_-10px_rgba(1,31,75,0.45)] transition-colors hover:bg-[#023877] cursor-pointer"
          >
            <span>Start a Conversation</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#2AE8C8] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </motion.button>
        </div>

        {/* Mobile / Tablet Controls */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={() => onOpenContact()}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-[#011F4B] px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.08em] text-white cursor-pointer"
          >
            <span>Inquire</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#2AE8C8]" />
          </button>
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#011F4B]/12 bg-white text-[#011F4B] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
            className="lg:hidden overflow-hidden border-t border-[#011F4B]/10 bg-white shadow-xl"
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
                    className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                      active
                        ? 'bg-[#011F4B] text-white font-semibold'
                        : 'text-[#011F4B]/75 hover:bg-[#011F4B]/5'
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && <span className="h-1.5 w-1.5 rounded-full bg-[#2AE8C8]" />}
                  </a>
                );
              })}
              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenContact();
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#011F4B] px-5 py-3 text-xs font-bold uppercase tracking-[0.1em] text-white cursor-pointer"
                >
                  <span>Start a Conversation</span>
                  <ArrowUpRight className="h-4 w-4 text-[#2AE8C8]" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
