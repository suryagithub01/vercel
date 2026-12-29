import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Calendar, CheckCircle2, Globe, Send, X } from 'lucide-react';
import { BUDGET_OPTIONS, SERVICES } from '../data/siteData';
import { InquiryRecord, sanitizeUrl } from '../store/cmsStore';
import { EASE_EDITORIAL } from './ui/MotionPrimitives';

interface ConsultationModalProps {
  open: boolean;
  presetService?: string;
  bookingUrl?: string;
  onClose: () => void;
  onSubmitInquiry?: (inquiry: Omit<InquiryRecord, 'id' | 'status' | 'createdAt'>) => void;
}

type Currency = 'USD' | 'INR' | 'AED' | 'GBP';

const CURRENCY_LABELS: Record<Currency, string> = {
  USD: 'USD ($)',
  INR: 'INR (₹)',
  AED: 'AED',
  GBP: 'GBP (£)',
};

const PHONE_PLACEHOLDERS: Record<Currency, string> = {
  USD: '+1 (555) 234-5678',
  INR: '+91 98765 43210',
  AED: '+971 50 123 4567',
  GBP: '+44 20 7946 0958',
};

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  open,
  presetService,
  bookingUrl,
  onClose,
  onSubmitInquiry,
}) => {
  const [currency, setCurrency] = useState<Currency>('USD');
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [website, setWebsite] = useState('');
  const [service, setService] = useState(presetService || SERVICES[0].title);
  const [budget, setBudget] = useState<string>(BUDGET_OPTIONS.USD[1]);
  const [goals, setGoals] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (presetService) {
      setService(presetService);
    }
  }, [presetService]);

  useEffect(() => {
    setBudget(BUDGET_OPTIONS[currency][1]);
  }, [currency]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    // Honeypot trap for automated spam bots
    if (honeypot.trim() !== '') {
      setSubmitted(true);
      return;
    }

    const cleanName = name.trim().slice(0, 120);
    const cleanCompany = company.trim().slice(0, 140);
    const cleanEmail = email.trim().slice(0, 160);
    const cleanPhone = phone.trim().slice(0, 40);
    const cleanGoals = goals.trim().slice(0, 2000);

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setFormError('Please enter a valid corporate email address.');
      return;
    }

    const safeWebsite = website.trim() ? sanitizeUrl(website.trim()) : '';
    if (website.trim() && !safeWebsite) {
      setFormError('Website URL must start with https:// or http://.');
      return;
    }

    onSubmitInquiry?.({
      name: cleanName,
      company: cleanCompany,
      email: cleanEmail,
      phone: cleanPhone,
      website: safeWebsite,
      service,
      currency,
      budget,
      goals: cleanGoals,
    });
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setName('');
    setCompany('');
    setEmail('');
    setPhone('');
    setWebsite('');
    setGoals('');
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#020C1F]/75 backdrop-blur-md p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="consultation-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) resetAndClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-[#011F4B]/12 bg-white shadow-[0_32px_80px_-20px_rgba(1,31,75,0.45)]"
          >
        {/* Sticky Modal Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[#011F4B]/8 bg-white/95 backdrop-blur-sm px-6 py-5">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#06C1A6]">
              Executive Advisory Inquiry
            </p>
            <h2
              id="consultation-modal-title"
              className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#011F4B]"
            >
              Start a Conversation With Veralica
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close conversation modal"
            onClick={resetAndClose}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#011F4B]/10 text-[#011F4B]/70 transition-colors hover:bg-[#011F4B]/5 hover:text-[#011F4B] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="py-10 text-center space-y-4">
              <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#06C1A6]/15 text-[#06C1A6]">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h3 className="font-display text-xl font-bold text-[#011F4B]">
                Advisory Brief Received
              </h3>
              <p className="mx-auto max-w-md text-sm leading-relaxed text-[#011F4B]/70">
                Thank you, <span className="font-semibold text-[#011F4B]">{name}</span>. We have
                logged your inquiry for{' '}
                <span className="font-semibold text-[#011F4B]">{service}</span> ({budget}) and
                sent a confirmation to{' '}
                <span className="font-semibold text-[#011F4B]">{email}</span>. A senior partner
                from our team will call or contact you within 24 hours.
              </p>
              <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
                {bookingUrl && sanitizeUrl(bookingUrl) && (
                  <a
                    href={sanitizeUrl(bookingUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#06C1A6] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#011F4B] transition-colors hover:bg-[#19d6ba]"
                  >
                    <Calendar className="h-4 w-4" />
                    <span>Book 15-Min Call Now</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="inline-flex items-center justify-center rounded-lg bg-[#011F4B] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#023877] cursor-pointer"
                >
                  Return to Veralica
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Hidden honeypot field to block automated bot submissions */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="company-fax">Leave this field empty</label>
                <input
                  id="company-fax"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              {formError && (
                <div
                  role="alert"
                  className="rounded-lg border border-red-500/25 bg-red-50 px-3.5 py-2.5 text-xs text-red-800"
                >
                  {formError}
                </div>
              )}
              {/* Global Currency Toggle */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#011F4B]/10 bg-[#F7F8FA] px-4 py-2.5">
                <div className="flex items-center gap-2 text-xs font-medium text-[#011F4B]/80">
                  <Globe className="h-4 w-4 text-[#06C1A6]" />
                  <span>Preferred Budget Currency</span>
                </div>
                <div className="inline-flex flex-wrap rounded-lg bg-white p-0.5 border border-[#011F4B]/10">
                  {(['USD', 'INR', 'AED', 'GBP'] as const).map((curr) => (
                    <button
                      key={curr}
                      type="button"
                      onClick={() => setCurrency(curr)}
                      className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                        currency === curr
                          ? 'bg-[#011F4B] text-white'
                          : 'text-[#011F4B]/65 hover:text-[#011F4B]'
                      }`}
                    >
                      {CURRENCY_LABELS[curr]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#011F4B]/80 mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="w-full rounded-lg border border-[#011F4B]/15 bg-white px-3.5 py-2.5 text-sm text-[#011F4B] placeholder:text-[#011F4B]/35 focus:border-[#06C1A6] focus:outline-none focus:ring-2 focus:ring-[#06C1A6]/20"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#011F4B]/80 mb-1.5">
                    Business Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Acme Advisory Group"
                    className="w-full rounded-lg border border-[#011F4B]/15 bg-white px-3.5 py-2.5 text-sm text-[#011F4B] placeholder:text-[#011F4B]/35 focus:border-[#06C1A6] focus:outline-none focus:ring-2 focus:ring-[#06C1A6]/20"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#011F4B]/80 mb-1.5">
                    Corporate Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full rounded-lg border border-[#011F4B]/15 bg-white px-3.5 py-2.5 text-sm text-[#011F4B] placeholder:text-[#011F4B]/35 focus:border-[#06C1A6] focus:outline-none focus:ring-2 focus:ring-[#06C1A6]/20"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#011F4B]/80 mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={PHONE_PLACEHOLDERS[currency]}
                    className="w-full rounded-lg border border-[#011F4B]/15 bg-white px-3.5 py-2.5 text-sm text-[#011F4B] placeholder:text-[#011F4B]/35 focus:border-[#06C1A6] focus:outline-none focus:ring-2 focus:ring-[#06C1A6]/20"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#011F4B]/80 mb-1.5">
                    Website URL
                  </label>
                  <input
                    type="url"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    placeholder="https://yourcompany.com"
                    className="w-full rounded-lg border border-[#011F4B]/15 bg-white px-3.5 py-2.5 text-sm text-[#011F4B] placeholder:text-[#011F4B]/35 focus:border-[#06C1A6] focus:outline-none focus:ring-2 focus:ring-[#06C1A6]/20"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#011F4B]/80 mb-1.5">
                    Service Interested In
                  </label>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full rounded-lg border border-[#011F4B]/15 bg-white px-3.5 py-2.5 text-sm text-[#011F4B] focus:border-[#06C1A6] focus:outline-none focus:ring-2 focus:ring-[#06C1A6]/20"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                    <option value="Full Partnership Advisory">
                      Full Partnership Advisory
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#011F4B]/80 mb-1.5">
                  Approximate Monthly Marketing Budget ({currency})
                </label>
                <select
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full rounded-lg border border-[#011F4B]/15 bg-white px-3.5 py-2.5 text-sm text-[#011F4B] focus:border-[#06C1A6] focus:outline-none focus:ring-2 focus:ring-[#06C1A6]/20"
                >
                  {BUDGET_OPTIONS[currency].map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#011F4B]/80 mb-1.5">
                  Tell Us About Your Goals *
                </label>
                <textarea
                  required
                  rows={3}
                  value={goals}
                  onChange={(e) => setGoals(e.target.value)}
                  placeholder="Share your market objectives, timeline, and key growth bottlenecks..."
                  className="w-full rounded-lg border border-[#011F4B]/15 bg-white px-3.5 py-2.5 text-sm text-[#011F4B] placeholder:text-[#011F4B]/35 focus:border-[#06C1A6] focus:outline-none focus:ring-2 focus:ring-[#06C1A6]/20"
                />
              </div>

              <div className="pt-2 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3">
                <p className="text-[11px] text-[#011F4B]/55">
                  Protected under strict mutual confidentiality. Response within 24 hours.
                </p>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#011F4B] px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white shadow-sm transition-all hover:bg-[#023877] cursor-pointer"
                >
                  <span>Submit Inquiry</span>
                  <Send className="h-3.5 w-3.5 text-[#06C1A6]" />
                </button>
              </div>
            </form>
          )}
        </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
