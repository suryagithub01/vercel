import React, { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { InsightArticle } from '../data/siteData';

interface InsightReaderModalProps {
  article: InsightArticle | null;
  onClose: () => void;
  onOpenContact: (presetService?: string) => void;
}

export const InsightReaderModal: React.FC<InsightReaderModalProps> = ({
  article,
  onClose,
  onOpenContact,
}) => {
  useEffect(() => {
    if (!article) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#011F4B]/65 backdrop-blur-sm p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl border border-[#011F4B]/12 bg-white shadow-2xl animate-page-in">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#011F4B]/8 bg-white/95 backdrop-blur-sm px-6 py-4">
          <div className="flex items-center gap-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#06C1A6]">
            <span>{article.category}</span>
            <span className="text-[#011F4B]/35">·</span>
            <span className="text-[#011F4B]/55">{article.readTime}</span>
          </div>
          <button
            type="button"
            aria-label="Close essay reader"
            onClick={onClose}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#011F4B]/10 text-[#011F4B]/70 hover:bg-[#011F4B]/5 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-5">
          <p className="font-mono text-xs text-[#011F4B]/45">{article.date}</p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold leading-tight text-[#011F4B]">
            {article.title}
          </h2>
          <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[#011F4B]/80">
            {article.body.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          <div className="pt-6 border-t border-[#011F4B]/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <p className="text-xs text-[#011F4B]/60">
              Want to apply this framework to your business?
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenContact(article.category);
              }}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#011F4B] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white hover:bg-[#023877] cursor-pointer"
            >
              <span>Discuss With a Partner</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#06C1A6]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
