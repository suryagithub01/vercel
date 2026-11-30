import {
  HERO_METADATA,
  INSIGHTS,
  InsightArticle,
  SERVICES,
  ServiceItem,
  SOCIAL_LINKS,
  WORK_BRIEFINGS,
  WorkBriefing,
} from '../data/siteData';

export type InquiryStatus = 'New' | 'In Review' | 'Contacted' | 'Archived';

export interface InquiryRecord {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  website: string;
  service: string;
  currency: 'USD' | 'INR' | 'AED' | 'GBP';
  budget: string;
  goals: string;
  status: InquiryStatus;
  notes?: string;
  createdAt: string;
}

export interface BlogFaqItem {
  question: string;
  answer: string;
}

export interface ManagedInsight extends InsightArticle {
  published?: boolean;
  slug?: string;
  seoTitle?: string;
  metaDescription?: string;
  focusKeyword?: string;
  tags?: string[];
  canonicalUrl?: string;
  noIndex?: boolean;
  featuredImage?: string;
  featuredImageAlt?: string;
  authorName?: string;
  authorRole?: string;
  authorBio?: string;
  keyTakeaways?: string[];
  faqs?: BlogFaqItem[];
  publishedAt?: string;
  updatedAt?: string;
}

export interface SocialLinkItem {
  name: string;
  href: string;
}

export interface MetadataItem {
  label: string;
  value: string;
}

export interface SaasProductItem {
  id: string;
  name: string;
  badge: string;
  tagline: string;
  description: string;
  url: string;
  ctaLabel: string;
  features: string[];
}

export interface SiteSettings {
  // Hero
  heroEyebrow: string;
  heroTitleLine1: string;
  heroTitleLine2: string;
  heroSubheadline: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  heroMetadata: MetadataItem[];

  // Positioning & Bottom CTA
  positioningEyebrow: string;
  positioningTitle: string;
  positioningPara1: string;
  positioningPara2: string;
  ctaEyebrow: string;
  ctaTitle: string;
  ctaSubtitle: string;

  // About Page
  aboutEyebrow: string;
  aboutTitle: string;
  aboutSubtitle: string;
  storyTitle: string;
  storyBody: string;
  philosophyTitle: string;
  philosophyBody: string;
  groupTitle: string;
  groupSubtitle: string;

  // Footer & Contact Desk
  footerDescription: string;
  advisoryEmail: string;
  advisoryPhone: string;
  officeAddress: string;
  serviceRegions: string;

  // Branding, Social & SEO
  seoTitle: string;
  seoDescription: string;
  socialLinks: SocialLinkItem[];

  // SaaS Software Suite (CRM & ERP)
  saasProducts: SaasProductItem[];

  // Growth Integrations (WhatsApp, Call Booking, GA4 & Search Console)
  whatsappNumber?: string;
  whatsappMessage?: string;
  bookingUrl?: string;
  gaMeasurementId?: string;
  googleSiteVerification?: string;
}

export interface CmsState {
  settings: SiteSettings;
  services: ServiceItem[];
  work: WorkBriefing[];
  insights: ManagedInsight[];
  inquiries: InquiryRecord[];
  updatedAt?: string;
}

const CMS_STORAGE_KEY = 'veralica_cms_state_v3';
const AUTH_SESSION_KEY = 'veralica_admin_session_v3';
const AUTH_LOCKOUT_KEY = 'veralica_admin_lockout_v1';

const SESSION_TTL_MS = 2 * 60 * 60 * 1000; // 2 hours
const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_DURATION_MS = 5 * 60 * 1000; // 5 minutes

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  heroEyebrow: 'Global Strategy · Brand Architecture · Performance Growth',
  heroTitleLine1: 'Driven by Vision.',
  heroTitleLine2: 'Built for Growth.',
  heroSubheadline:
    'Veralica combines strategy, creativity, and performance marketing to help ambitious businesses build stronger brands, reach the right audiences, and create measurable growth.',
  heroPrimaryCta: 'Start a Conversation',
  heroSecondaryCta: 'Explore Our Services',
  heroMetadata: HERO_METADATA.map((m) => ({ ...m })),

  positioningEyebrow: 'More Than Marketing',
  positioningTitle: 'We Turn Vision Into Meaningful Growth.',
  positioningPara1:
    'Successful marketing starts with clarity. Veralica brings strategy, creativity, technology, and performance together to build a stronger digital presence and sustainable business growth.',
  positioningPara2:
    'Most agencies jump straight to tactics—spending money on ad inventory without solving the central question of differentiation. We build marketing systems that command trust and produce compound enterprise value.',

  ctaEyebrow: 'Executive Advisory',
  ctaTitle: 'Ready to Build Compound Brand & Revenue Equity?',
  ctaSubtitle:
    'Speak directly with Veralica strategy partners to evaluate your positioning, search architecture, and acquisition economics.',

  aboutEyebrow: 'About Veralica',
  aboutTitle: 'Vision Gives Growth Direction.',
  aboutSubtitle:
    'Veralica was founded on a straightforward premise: marketing performance cannot outrun unclear positioning. We partner with founders and executive teams to build institutional brand equity and disciplined commercial pipelines.',
  storyTitle: 'Built as an Antidote to Tactical Noise',
  storyBody:
    'Too many ambitious organizations cycle through agencies that chase vanity impressions, publish generic filler, and burn media budgets without improving market preference. Veralica integrates boardroom strategy with precision digital execution under one roof.',
  philosophyTitle: 'Clarity First. Compounding Execution Second.',
  philosophyBody:
    'We treat brand architecture, organic search, flagship web engineering, and paid acquisition as interconnected levers. When every touchpoint speaks with institutional authority, acquisition costs decline and deal velocity accelerates.',
  groupTitle: 'Built to Evolve Into Veralica Group.',
  groupSubtitle:
    'Our architecture is structured around three enduring advisory pillars designed to scale alongside our clients.',

  footerDescription:
    'Strategy-led digital marketing, brand architecture, and performance growth advisory partnering with ambitious mid-market and enterprise businesses worldwide.',
  advisoryEmail: 'advisory@veralica.com',
  advisoryPhone: '+1 (800) 837-2542',
  officeAddress: 'One World Trade Center, Suite 8500, New York, NY 10007',
  serviceRegions: 'Serving clients across India, USA, UAE & UK (INR / USD / AED / GBP)',

  seoTitle: 'VERALICA — Digital Marketing, Brand Strategy & Growth',
  seoDescription:
    'Veralica combines strategy, creativity, and performance marketing to help ambitious businesses build stronger brands, reach the right audiences, and create measurable growth.',
  socialLinks: SOCIAL_LINKS.map((s) => ({ ...s })),
  saasProducts: [
    {
      id: 'veralica-crm',
      name: 'Veralica CRM',
      badge: 'SaaS · Revenue & Client Operations',
      tagline: 'Pipeline, client portal, invoicing, and team collaboration in one platform.',
      description:
        'Purpose-built for agencies and growth-focused enterprises. Manage leads, sales pipelines, client portals, invoices, expenses, tasks, and WhatsApp/email outreach from a unified workspace.',
      url: 'https://veralica-crm1.vercel.app',
      ctaLabel: 'Launch Veralica CRM',
      features: [
        'Visual Deal Pipeline & Contact Management',
        'Dedicated Client Portal & File Vault',
        'Automated Invoicing, Expenses & Time Tracking',
        'Integrated Email, WhatsApp & Task Workflows',
      ],
    },
    {
      id: 'veralica-erp',
      name: 'Veralica ERP',
      badge: 'SaaS · Enterprise Resource Planning',
      tagline: 'End-to-end operations, finance, inventory, and executive reporting.',
      description:
        'Streamline multi-department operations with real-time financial visibility, inventory and procurement tracking, HR workflows, and executive dashboards engineered for scale.',
      url: 'https://veralica-erp.vercel.app',
      ctaLabel: 'Launch Veralica ERP',
      features: [
        'Centralized Operations & Resource Control',
        'Real-Time Financial & Margin Telemetry',
        'Role-Based Access & Multi-Branch Governance',
        'Executive KPI Dashboards & Exportable Reports',
      ],
    },
    {
      id: 'veralica-whatsapp',
      name: 'Veralica WhatsApp',
      badge: 'SaaS · WhatsApp Business Automation',
      tagline: 'Automated WhatsApp campaigns, instant lead replies, and team inbox.',
      description:
        'Turn WhatsApp into a high-converting revenue and support channel. Automate lead follow-ups, broadcast targeted campaigns, manage shared team conversations, and sync directly with your CRM.',
      url: 'https://veralica-whatsapp.ai.studio/',
      ctaLabel: 'Launch Veralica WhatsApp',
      features: [
        'Automated Lead Replies & Drip Follow-Ups',
        'Targeted Broadcast Campaigns & Templates',
        'Shared Multi-Agent WhatsApp Team Inbox',
        'Real-Time Delivery Analytics & CRM Sync',
      ],
    },
  ],
  whatsappNumber: '',
  whatsappMessage: 'Hi Veralica team, I would like to discuss a growth strategy for my business.',
  bookingUrl: '',
  gaMeasurementId: '',
  googleSiteVerification: '',
};

export const DEFAULT_CMS_STATE: CmsState = {
  settings: DEFAULT_SITE_SETTINGS,
  services: SERVICES,
  work: WORK_BRIEFINGS,
  insights: INSIGHTS.map((a) => ({ ...a, published: true })),
  inquiries: [],
};

/**
 * Validates that a URL uses only http:, https:, or safe local /api/media or /images paths
 * (blocks javascript:, data:, etc.).
 */
export function sanitizeUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (
    trimmed.startsWith('/api/media?path=media') ||
    /^\/images\/[a-zA-Z0-9._-]+$/.test(trimmed)
  ) {
    return trimmed;
  }
  const candidate =
    !/^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(trimmed) && /^[\w.-]+\.[a-z]{2,}(\/|$)/i.test(trimmed)
      ? `https://${trimmed}`
      : trimmed;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return '';
  } catch {
    return '';
  }
}

function mergeCmsPartial(base: CmsState, parsed: Partial<CmsState>): CmsState {
  const rawSettings = (parsed.settings || {}) as Partial<SiteSettings>;
  return {
    settings: {
      ...DEFAULT_SITE_SETTINGS,
      ...base.settings,
      ...rawSettings,
      heroMetadata:
        Array.isArray(rawSettings.heroMetadata) && rawSettings.heroMetadata.length > 0
          ? rawSettings.heroMetadata
          : base.settings.heroMetadata,
      socialLinks:
        Array.isArray(rawSettings.socialLinks) && rawSettings.socialLinks.length > 0
          ? rawSettings.socialLinks
          : base.settings.socialLinks,
      saasProducts:
        Array.isArray(rawSettings.saasProducts) && rawSettings.saasProducts.length > 0
          ? [
              ...rawSettings.saasProducts,
              ...DEFAULT_SITE_SETTINGS.saasProducts.filter(
                (def) => !rawSettings.saasProducts!.some((saved) => saved.id === def.id),
              ),
            ]
          : base.settings.saasProducts,
    },
    services:
      Array.isArray(parsed.services) && parsed.services.length > 0
        ? parsed.services
        : base.services,
    work:
      Array.isArray(parsed.work) && parsed.work.length > 0
        ? parsed.work
        : base.work,
    insights:
      Array.isArray(parsed.insights) && parsed.insights.length > 0
        ? parsed.insights.map((a) => ({ ...a, published: a.published !== false }))
        : base.insights,
    inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : base.inquiries,
    updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : base.updatedAt,
  };
}

export function loadCmsState(): CmsState {
  try {
    const raw = window.localStorage.getItem(CMS_STORAGE_KEY);
    if (!raw) return DEFAULT_CMS_STATE;
    const parsed = JSON.parse(raw) as Partial<CmsState>;
    return mergeCmsPartial(DEFAULT_CMS_STATE, parsed);
  } catch {
    return DEFAULT_CMS_STATE;
  }
}

export function saveCmsState(state: CmsState): void {
  try {
    window.localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota issues
  }
}

export function resetCmsState(): CmsState {
  try {
    window.localStorage.removeItem(CMS_STORAGE_KEY);
  } catch {
    // ignore
  }
  return DEFAULT_CMS_STATE;
}

/**
 * Fetches live published CMS content from Netlify Blobs (/.netlify/functions/cms).
 * Falls back gracefully to local state when running locally without Netlify CLI.
 */
export async function fetchLiveCmsContent(current: CmsState): Promise<{
  state: CmsState;
  source: 'live' | 'local';
}> {
  try {
    const res = await fetch('/api/cms', {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return { state: current, source: 'local' };
    const data = (await res.json()) as Partial<CmsState> & { empty?: boolean };
    if (data.empty) return { state: current, source: 'live' };
    const merged = mergeCmsPartial(current, data);
    saveCmsState(merged);
    return { state: merged, source: 'live' };
  } catch {
    return { state: current, source: 'local' };
  }
}

/**
 * Publishes CMS changes to Netlify Blobs (/.netlify/functions/cms) for all live visitors,
 * and caches locally. Returns whether changes went live or saved locally (dev mode).
 */
export async function publishLiveCmsContent(state: CmsState): Promise<{
  mode: 'live' | 'local';
  updatedAt: string;
  error?: string;
}> {
  const stamped: CmsState = { ...state, updatedAt: new Date().toISOString() };
  saveCmsState(stamped);

  try {
    const res = await fetch('/api/cms', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify({
        settings: stamped.settings,
        services: stamped.services,
        work: stamped.work,
        insights: stamped.insights,
      }),
    });

    if (res.ok) {
      const data = (await res.json()) as { updatedAt?: string };
      return { mode: 'live', updatedAt: data.updatedAt || stamped.updatedAt! };
    }
    if (res.status === 401) {
      return {
        mode: 'local',
        updatedAt: stamped.updatedAt!,
        error: 'Session expired on server. Please sign in again to publish live.',
      };
    }
  } catch {
    // Local Vite dev server fallback
  }

  return { mode: 'local', updatedAt: stamped.updatedAt! };
}

/**
 * Submits a public consultation inquiry to Netlify Blobs (/.netlify/functions/inquiries).
 */
export async function submitLiveInquiry(
  payload: Omit<InquiryRecord, 'id' | 'status' | 'createdAt'>,
): Promise<InquiryRecord> {
  const fallback: InquiryRecord = {
    ...payload,
    id: `inq-${Date.now()}`,
    status: 'New',
    notes: '',
    createdAt: new Date().toISOString(),
  };

  try {
    const res = await fetch('/api/inquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      const data = (await res.json()) as { inquiry?: InquiryRecord };
      if (data.inquiry) return data.inquiry;
    }
  } catch {
    // fallback to local record
  }

  return fallback;
}

export async function fetchLiveInquiries(): Promise<InquiryRecord[] | null> {
  try {
    const res = await fetch('/api/inquiries', {
      method: 'GET',
      credentials: 'same-origin',
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { inquiries?: InquiryRecord[] };
    return Array.isArray(data.inquiries) ? data.inquiries : null;
  } catch {
    return null;
  }
}

export async function updateLiveInquiry(
  id: string,
  patch: { status?: InquiryStatus; notes?: string },
): Promise<boolean> {
  try {
    const res = await fetch('/api/inquiries', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify({ id, ...patch }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function deleteLiveInquiry(id: string): Promise<boolean> {
  try {
    const res = await fetch(
      `/api/inquiries?id=${encodeURIComponent(id)}`,
      {
        method: 'DELETE',
        credentials: 'same-origin',
      },
    );
    return res.ok;
  } catch {
    return false;
  }
}

interface AdminSessionPayload {
  email: string;
  expiresAt: number;
}

export function getAdminSession(): string | null {
  try {
    const raw = window.sessionStorage.getItem(AUTH_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<AdminSessionPayload>;
    if (
      typeof parsed.email !== 'string' ||
      typeof parsed.expiresAt !== 'number' ||
      Date.now() > parsed.expiresAt
    ) {
      window.sessionStorage.removeItem(AUTH_SESSION_KEY);
      return null;
    }
    return parsed.email;
  } catch {
    return null;
  }
}

export function setAdminSession(email: string): void {
  try {
    const payload: AdminSessionPayload = {
      email,
      expiresAt: Date.now() + SESSION_TTL_MS,
    };
    window.sessionStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(payload));
  } catch {
    // ignore
  }
}

export function clearAdminSession(): void {
  try {
    window.sessionStorage.removeItem(AUTH_SESSION_KEY);
  } catch {
    // ignore
  }
  fetch('/api/admin-auth', {
    method: 'DELETE',
    credentials: 'same-origin',
  }).catch(() => {});
}

interface LockoutState {
  attempts: number;
  lockedUntil: number;
}

function readLockoutState(): LockoutState {
  try {
    const raw = window.sessionStorage.getItem(AUTH_LOCKOUT_KEY);
    if (!raw) return { attempts: 0, lockedUntil: 0 };
    const parsed = JSON.parse(raw) as Partial<LockoutState>;
    return {
      attempts: typeof parsed.attempts === 'number' ? parsed.attempts : 0,
      lockedUntil: typeof parsed.lockedUntil === 'number' ? parsed.lockedUntil : 0,
    };
  } catch {
    return { attempts: 0, lockedUntil: 0 };
  }
}

function writeLockoutState(state: LockoutState): void {
  try {
    window.sessionStorage.setItem(AUTH_LOCKOUT_KEY, JSON.stringify(state));
  } catch {
    // ignore
  }
}

function clearLockoutState(): void {
  try {
    window.sessionStorage.removeItem(AUTH_LOCKOUT_KEY);
  } catch {
    // ignore
  }
}

async function sha256Hex(value: string): Promise<string> {
  const bytes = new TextEncoder().encode(value);
  const digest = await window.crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

function recordFailedAttempt(): string {
  const state = readLockoutState();
  const nextAttempts = state.attempts + 1;
  if (nextAttempts >= MAX_FAILED_ATTEMPTS) {
    writeLockoutState({
      attempts: nextAttempts,
      lockedUntil: Date.now() + LOCKOUT_DURATION_MS,
    });
    return 'Too many failed sign-in attempts. Please wait 5 minutes before trying again.';
  }
  writeLockoutState({ attempts: nextAttempts, lockedUntil: 0 });
  return 'Invalid email or password. Please verify your credentials and try again.';
}

/**
 * Verifies admin credentials:
 * 1. Enforces client-side brute-force lockout protection.
 * 2. In production, authenticates against /.netlify/functions/admin-auth (HttpOnly cookie).
 * 3. In local dev only, falls back to SHA-256 hash verification via VITE_ADMIN_PASSWORD_HASH.
 */
export async function verifyAdminCredentials(
  email: string,
  password: string,
): Promise<{ ok: boolean; error?: string }> {
  const lockout = readLockoutState();
  if (lockout.lockedUntil > Date.now()) {
    const remainingSec = Math.ceil((lockout.lockedUntil - Date.now()) / 1000);
    return {
      ok: false,
      error: `Account temporarily locked due to repeated failed attempts. Try again in ${remainingSec}s.`,
    };
  }

  const cleanEmail = email.trim().toLowerCase();

  try {
    const response = await fetch('/api/admin-auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify({ email: cleanEmail, password }),
    });

    if (response.ok) {
      clearLockoutState();
      return { ok: true };
    }
    if (response.status === 401 || response.status === 403 || response.status === 429) {
      return { ok: false, error: recordFailedAttempt() };
    }
  } catch {
    // Local dev fallback below
  }

  if (import.meta.env.DEV) {
    const configuredEmail = (import.meta.env.VITE_ADMIN_EMAIL || '').trim().toLowerCase();
    const configuredHash = (import.meta.env.VITE_ADMIN_PASSWORD_HASH || '').trim().toLowerCase();

    if (!configuredEmail || !configuredHash) {
      return {
        ok: false,
        error: 'Administrative authentication is not configured for this environment.',
      };
    }

    const inputHash = await sha256Hex(password);
    if (timingSafeEqual(cleanEmail, configuredEmail) && timingSafeEqual(inputHash, configuredHash)) {
      clearLockoutState();
      return { ok: true };
    }

    return { ok: false, error: recordFailedAttempt() };
  }

  return {
    ok: false,
    error: 'Authentication service is unavailable. Please contact your system administrator.',
  };
}
