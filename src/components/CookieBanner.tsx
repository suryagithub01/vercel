import React, { useEffect, useState } from 'react';
import { ShieldCheck } from 'lucide-react';

const STORAGE_KEY = 'veralica_cookie_consent_v2';

export const CookieBanner: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        const timer = window.setTimeout(() => setVisible(true), 600);
        return () => window.clearTimeout(timer);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const choose = (value: 'accepted' | 'declined') => {
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch {
      // ignore
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      aria-label="Cookie preferences"
      className="fixed bottom-3 left-3 right-3 sm:left-auto sm:right-4 sm:bottom-4 z-30 sm:max-w-sm rounded-xl border border-white/12 bg-[#011F4B]/95 backdrop-blur-md px-4 py-3 text-white shadow-[0_16px_40px_-12px_rgba(1,31,75,0.45)] animate-page-in"
    >
      <div className="flex items-start gap-3">
        <ShieldCheck className="h-4 w-4 text-[#06C1A6] shrink-0 mt-0.5" />
        <div className="space-y-2.5 text-xs leading-relaxed text-white/85">
          <p>
            We use privacy-first analytics to ensure fast performance and an elevated
            browsing experience.
          </p>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => choose('accepted')}
              className="rounded-md bg-[#06C1A6] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#011F4B] transition-colors hover:bg-[#19d6ba] cursor-pointer"
            >
              Accept
            </button>
            <button
              type="button"
              onClick={() => choose('declined')}
              className="rounded-md border border-white/15 px-3 py-1.5 text-[11px] font-medium text-white/75 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
            >
              Decline
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
};
