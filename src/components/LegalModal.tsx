import React from 'react';
import { X } from 'lucide-react';

interface LegalModalProps {
  type: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ type, onClose }) => {
  if (!type) return null;

  const isPrivacy = type === 'privacy';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#011F4B]/65 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-xl max-h-[85vh] overflow-y-auto rounded-2xl border border-[#011F4B]/12 bg-white p-6 shadow-2xl animate-page-in">
        <div className="flex items-center justify-between border-b border-[#011F4B]/8 pb-4">
          <h2 className="font-display text-xl font-bold text-[#011F4B]">
            {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
          </h2>
          <button
            type="button"
            aria-label="Close legal dialog"
            onClick={onClose}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#011F4B]/10 text-[#011F4B]/70 hover:bg-[#011F4B]/5 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#011F4B]/75">
          {isPrivacy ? (
            <>
              <p>
                Veralica respects your privacy and handles all executive inquiries under
                strict commercial confidentiality. Information submitted through our
                consultation forms is used solely to evaluate and respond to your request.
              </p>
              <p>
                We never sell, rent, or trade client contact details. Privacy-first
                analytics are used strictly to monitor site performance and core user
                experience metrics.
              </p>
              <p>
                For data removal or compliance inquiries, contact{' '}
                <a
                  href="mailto:advisory@veralica.com"
                  className="font-medium text-[#011F4B] underline decoration-[#06C1A6]"
                >
                  advisory@veralica.com
                </a>
                .
              </p>
            </>
          ) : (
            <>
              <p>
                All frameworks, brand materials, editorial articles, and digital assets
                presented on this website are the intellectual property of Veralica unless
                otherwise noted.
              </p>
              <p>
                Advisory engagements, deliverables, and timelines are governed exclusively
                by executed Master Services Agreements (MSA) and mutually signed Statements
                of Work.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
