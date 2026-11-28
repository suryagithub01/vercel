import React from 'react';
import { MessageCircle } from 'lucide-react';

interface WhatsAppWidgetProps {
  phoneNumber?: string;
  defaultMessage?: string;
}

/**
 * Clean floating WhatsApp quick-chat button (bottom-left so it never collides
 * with the bottom-right CookieBanner). Renders only when a valid phone number
 * is configured in Admin -> Products, Social & SEO.
 */
export const WhatsAppWidget: React.FC<WhatsAppWidgetProps> = ({
  phoneNumber,
  defaultMessage,
}) => {
  const digits = (phoneNumber || '').replace(/[^\d]/g, '');
  if (digits.length < 7) return null;

  const text = encodeURIComponent(
    (defaultMessage || '').trim() ||
      'Hi Veralica team, I would like to discuss a growth strategy for my business.',
  );
  const href = `https://wa.me/${digits}?text=${text}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Veralica on WhatsApp"
      className="fixed bottom-4 left-4 z-30 inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-[#011F4B] px-4 py-2.5 text-xs font-semibold text-white shadow-[0_12px_30px_-10px_rgba(1,31,75,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#023877]"
    >
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#25D366] text-white shrink-0">
        <MessageCircle className="h-3.5 w-3.5" />
      </span>
      <span className="hidden sm:inline tracking-[0.02em]">WhatsApp Advisory</span>
    </a>
  );
};
