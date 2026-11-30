import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Briefcase,
  CheckCircle2,
  Cloud,
  Download,
  ExternalLink,
  FileText,
  FolderKanban,
  Globe,
  Inbox,
  LayoutDashboard,
  LogOut,
  Plus,
  RotateCcw,
  Save,
  Search,
  Settings,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { BrandLogo, BrandName } from '../components/BrandLogo';
import { AdminBlogManager } from '../components/AdminBlogManager';
import {
  CmsState,
  deleteLiveInquiry,
  InquiryStatus,
  ManagedInsight,
  sanitizeUrl,
  SiteSettings,
  updateLiveInquiry,
} from '../store/cmsStore';
import { ServiceItem, WorkBriefing } from '../data/siteData';

interface PublishResult {
  mode: 'live' | 'local';
  updatedAt: string;
  error?: string;
}

interface AdminDashboardPageProps {
  adminEmail: string;
  cms: CmsState;
  onUpdateCms: (next: CmsState) => Promise<PublishResult>;
  onResetDefaults: () => Promise<PublishResult>;
  onSignOut: () => void;
  onNavigate: (path: string) => void;
}

type AdminTab =
  | 'overview'
  | 'inquiries'
  | 'content'
  | 'services'
  | 'work'
  | 'insights'
  | 'branding'
  | 'security';

const STATUS_BADGE: Record<InquiryStatus, string> = {
  New: 'bg-[#06C1A6]/15 text-[#025682] border-[#06C1A6]/40',
  'In Review': 'bg-amber-50 text-amber-800 border-amber-200',
  Contacted: 'bg-blue-50 text-blue-800 border-blue-200',
  Archived: 'bg-slate-100 text-slate-600 border-slate-200',
};

function csvEscape(value: string): string {
  const safe = /^[=+\-@]/.test(value) ? `'${value}` : value;
  return `"${safe.replace(/"/g, '""')}"`;
}

function moveItem<T>(list: T[], from: number, to: number): T[] {
  if (to < 0 || to >= list.length) return list;
  const copy = [...list];
  const [item] = copy.splice(from, 1);
  copy.splice(to, 0, item);
  return copy;
}

export const AdminDashboardPage: React.FC<AdminDashboardPageProps> = ({
  adminEmail,
  cms,
  onUpdateCms,
  onResetDefaults,
  onSignOut,
  onNavigate,
}) => {
  const [tab, setTab] = useState<AdminTab>('overview');
  const [settingsDraft, setSettingsDraft] = useState<SiteSettings>(cms.settings);
  const [servicesDraft, setServicesDraft] = useState<ServiceItem[]>(cms.services);
  const [workDraft, setWorkDraft] = useState<WorkBriefing[]>(cms.work);
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState('');
  const [lastSyncMode, setLastSyncMode] = useState<'live' | 'local' | null>(null);

  // Inquiries CRM filters
  const [inquirySearch, setInquirySearch] = useState('');
  const [inquiryStatusFilter, setInquiryStatusFilter] = useState<'All' | InquiryStatus>('All');

  useEffect(() => {
    setSettingsDraft(cms.settings);
  }, [cms.settings]);

  useEffect(() => {
    setServicesDraft(cms.services);
  }, [cms.services]);

  useEffect(() => {
    setWorkDraft(cms.work);
  }, [cms.work]);

  const flashNotice = (msg: string, mode?: 'live' | 'local') => {
    if (mode) setLastSyncMode(mode);
    setSavedNotice(msg);
    window.setTimeout(() => setSavedNotice(''), 3400);
  };

  const publish = async (next: CmsState, label: string) => {
    setSaving(true);
    try {
      const res = await onUpdateCms(next);
      if (res.error) {
        flashNotice(res.error, res.mode);
      } else {
        flashNotice(
          res.mode === 'live'
            ? `${label} — published live to Vercel Blob.`
            : `${label} — saved locally (deploy on Vercel for global live sync).`,
          res.mode,
        );
      }
    } finally {
      setSaving(false);
    }
  };

  // Settings save (Website Copy or Branding/Social/SEO)
  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedSocial = settingsDraft.socialLinks
      .map((s) => ({ name: s.name.trim(), href: sanitizeUrl(s.href) }))
      .filter((s) => s.name && s.href);
    const cleanedSettings: SiteSettings = {
      ...settingsDraft,
      socialLinks: cleanedSocial.length > 0 ? cleanedSocial : settingsDraft.socialLinks,
    };
    await publish({ ...cms, settings: cleanedSettings }, 'Website settings updated');
  };

  // Services CRUD + Reorder
  const handleAddService = () => {
    const nextNum = String(servicesDraft.length + 1).padStart(2, '0');
    setServicesDraft([
      ...servicesDraft,
      {
        id: `service-${Date.now()}`,
        number: nextNum,
        title: 'New Advisory Practice',
        shortDescription: 'Concise summary of this strategic capability.',
        fullDescription: 'Detailed explanation of methodology, execution, and commercial outcomes.',
        deliverables: ['Strategic Audit', 'Implementation Roadmap', 'Performance Reporting'],
      },
    ]);
  };

  const handleSaveServices = async () => {
    const renumbered = servicesDraft.map((s, idx) => ({
      ...s,
      number: String(idx + 1).padStart(2, '0'),
    }));
    setServicesDraft(renumbered);
    await publish({ ...cms, services: renumbered }, 'Services updated');
  };

  // Work / Case Studies CRUD + Reorder
  const handleAddWork = () => {
    setWorkDraft([
      {
        id: `work-${Date.now()}`,
        client: 'New Enterprise Engagement',
        sector: 'Professional Services',
        practice: 'Brand Strategy',
        statusLabel: 'Confidential NDA',
        mandate: 'Describe the strategic mandate and commercial objective.',
        scope: 'Positioning · Web Architecture · Demand Capture',
        architecture: 'Strategic Growth & Demand Architecture',
      },
      ...workDraft,
    ]);
  };

  const handleSaveWork = async () => {
    await publish({ ...cms, work: workDraft }, 'Selected work updated');
  };

  const handleSaveInsightsList = async (nextInsights: ManagedInsight[], label: string) => {
    await publish({ ...cms, insights: nextInsights }, label);
  };

  // Inquiries CRM actions
  const handleUpdateInquiry = async (
    id: string,
    patch: { status?: InquiryStatus; notes?: string },
  ) => {
    const nextInquiries = cms.inquiries.map((inq) =>
      inq.id === id ? { ...inq, ...patch } : inq,
    );
    await onUpdateCms({ ...cms, inquiries: nextInquiries });
    await updateLiveInquiry(id, patch);
  };

  const handleDeleteInquiry = async (id: string) => {
    const nextInquiries = cms.inquiries.filter((inq) => inq.id !== id);
    await onUpdateCms({ ...cms, inquiries: nextInquiries });
    await deleteLiveInquiry(id);
    flashNotice('Inquiry deleted.');
  };

  const handleExportCsv = () => {
    const headers = [
      'ID',
      'Date',
      'Status',
      'Name',
      'Company',
      'Email',
      'Phone',
      'Website',
      'Service',
      'Currency',
      'Budget',
      'Goals',
      'Notes',
    ];
    const rows = filteredInquiries.map((i) =>
      [
        i.id,
        i.createdAt,
        i.status,
        i.name,
        i.company,
        i.email,
        i.phone,
        i.website,
        i.service,
        i.currency,
        i.budget,
        i.goals,
        i.notes || '',
      ]
        .map(csvEscape)
        .join(','),
    );
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `veralica-inquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const filteredInquiries = useMemo(() => {
    const q = inquirySearch.trim().toLowerCase();
    return cms.inquiries.filter((inq) => {
      if (inquiryStatusFilter !== 'All' && inq.status !== inquiryStatusFilter) {
        return false;
      }
      if (!q) return true;
      return (
        inq.name.toLowerCase().includes(q) ||
        inq.company.toLowerCase().includes(q) ||
        inq.email.toLowerCase().includes(q) ||
        inq.service.toLowerCase().includes(q) ||
        inq.goals.toLowerCase().includes(q)
      );
    });
  }, [cms.inquiries, inquirySearch, inquiryStatusFilter]);

  const newLeadsCount = cms.inquiries.filter((i) => i.status === 'New').length;
  const publishedInsightsCount = cms.insights.filter((a) => a.published !== false).length;

  const NAV_ITEMS: { id: AdminTab; label: string; icon: React.ElementType; badge?: number }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'inquiries', label: 'Inquiries CRM', icon: Inbox, badge: newLeadsCount },
    { id: 'content', label: 'Website Copy', icon: Settings },
    { id: 'services', label: 'Services', icon: Briefcase },
    { id: 'work', label: 'Case Studies', icon: FolderKanban },
    { id: 'insights', label: 'Blog & SEO', icon: FileText },
    { id: 'branding', label: 'Products, Social & SEO', icon: Globe },
    { id: 'security', label: 'Sync & Security', icon: ShieldCheck },
  ];

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-[#011F4B] flex flex-col lg:flex-row animate-page-in">
      {/* Sidebar */}
      <aside className="w-full lg:w-64 shrink-0 bg-[#011F4B] text-white flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/10">
        <div>
          <div className="px-5 py-5 border-b border-white/10 flex items-center justify-between">
            <BrandLogo variant="dark" size="sm" />
          </div>

          <div className="px-4 py-3 border-b border-white/10">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#06C1A6]">
              Executive Command Portal
            </p>
            <p className="mt-0.5 text-xs text-white/70 truncate">{adminEmail}</p>
          </div>

          <nav className="p-3 flex lg:flex-col gap-1 overflow-x-auto no-scrollbar">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`shrink-0 flex items-center justify-between gap-2.5 rounded-lg px-3.5 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#06C1A6] text-[#011F4B]'
                      : 'text-white/75 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </span>
                  {item.badge !== undefined && item.badge > 0 && (
                    <span
                      className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                        active ? 'bg-[#011F4B] text-white' : 'bg-[#06C1A6] text-[#011F4B]'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-3 border-t border-white/10 flex lg:flex-col gap-2">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs font-medium text-white/85 hover:bg-white/10 cursor-pointer"
          >
            <ExternalLink className="h-3.5 w-3.5 text-[#06C1A6]" />
            <span>View Live Site</span>
          </button>
          <button
            type="button"
            onClick={onSignOut}
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 px-3 py-2 text-xs font-medium text-white/70 hover:border-red-400/50 hover:bg-red-500/15 hover:text-white cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-5 sm:p-8 lg:p-10 max-w-6xl w-full mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#011F4B]/10 pb-5">
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#06C1A6]">
              <BrandName /> CMS
            </p>
            <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#011F4B]">
              {NAV_ITEMS.find((n) => n.id === tab)?.label}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {lastSyncMode && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#011F4B]/12 bg-white px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#011F4B]/70">
                <Cloud className="h-3.5 w-3.5 text-[#06C1A6]" />
                {lastSyncMode === 'live' ? 'Vercel Blob Live' : 'Local Dev Storage'}
              </span>
            )}
            {savedNotice && (
              <div className="inline-flex items-center gap-2 rounded-lg border border-[#06C1A6]/40 bg-[#06C1A6]/12 px-3.5 py-2 text-xs font-semibold text-[#025682]">
                <CheckCircle2 className="h-4 w-4 text-[#06C1A6] shrink-0" />
                <span>{savedNotice}</span>
              </div>
            )}
          </div>
        </div>

        {/* 1. OVERVIEW TAB */}
        {tab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
              {[
                { label: 'Total Inquiries', value: cms.inquiries.length },
                { label: 'New Leads', value: newLeadsCount },
                { label: 'Active Services', value: cms.services.length },
                { label: 'Case Studies', value: cms.work.length },
                { label: 'Live Insights', value: publishedInsightsCount },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-[#011F4B]/10 bg-white p-5 shadow-xs"
                >
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#011F4B]/50">
                    {stat.label}
                  </p>
                  <p className="mt-2 font-display text-3xl font-extrabold text-[#011F4B]">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {[
                {
                  title: 'Customize Website Copy',
                  desc: 'Edit Hero headlines, metadata strip, About page, and CTA copy live.',
                  target: 'content' as AdminTab,
                },
                {
                  title: 'Manage Services & Work',
                  desc: 'Add, reorder, or update advisory practices and NDA case studies.',
                  target: 'services' as AdminTab,
                },
                {
                  title: 'Publish Insights & SEO',
                  desc: 'Write full multi-paragraph essays, toggle drafts, and update SEO metadata.',
                  target: 'insights' as AdminTab,
                },
              ].map((card) => (
                <button
                  key={card.title}
                  type="button"
                  onClick={() => setTab(card.target)}
                  className="text-left rounded-2xl border border-[#011F4B]/10 bg-white p-5 transition-all hover:border-[#06C1A6]/60 hover:shadow-sm cursor-pointer"
                >
                  <h3 className="font-display text-sm font-bold text-[#011F4B]">{card.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#011F4B]/65">{card.desc}</p>
                </button>
              ))}
            </div>

            <div className="rounded-2xl border border-[#011F4B]/10 bg-white p-6">
              <div className="flex items-center justify-between pb-4 border-b border-[#011F4B]/8">
                <h2 className="font-display text-base font-bold">Recent Advisory Inquiries</h2>
                <button
                  type="button"
                  onClick={() => setTab('inquiries')}
                  className="text-xs font-semibold text-[#025682] hover:text-[#06C1A6] cursor-pointer"
                >
                  Open Inquiries CRM →
                </button>
              </div>
              {cms.inquiries.length === 0 ? (
                <p className="py-8 text-center text-sm text-[#011F4B]/55">
                  No inquiries submitted yet. Submissions from the public &ldquo;Start a
                  Conversation&rdquo; modal appear here automatically.
                </p>
              ) : (
                <div className="divide-y divide-[#011F4B]/8">
                  {cms.inquiries.slice(0, 5).map((inq) => (
                    <div
                      key={inq.id}
                      className="py-3.5 flex flex-wrap items-center justify-between gap-3"
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#011F4B]">
                          {inq.name} ·{' '}
                          <span className="font-normal text-[#011F4B]/65">{inq.company}</span>
                        </p>
                        <p className="text-xs text-[#011F4B]/55">
                          {inq.service} · {inq.budget}
                        </p>
                      </div>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${STATUS_BADGE[inq.status]}`}
                      >
                        {inq.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* 2. INQUIRIES CRM TAB */}
        {tab === 'inquiries' && (
          <div className="space-y-4">
            <div className="rounded-2xl border border-[#011F4B]/10 bg-white p-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="h-4 w-4 text-[#011F4B]/40 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={inquirySearch}
                  onChange={(e) => setInquirySearch(e.target.value)}
                  placeholder="Search name, company, email, service..."
                  className="w-full rounded-lg border border-[#011F4B]/15 pl-9 pr-3 py-2 text-xs text-[#011F4B]"
                />
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {(['All', 'New', 'In Review', 'Contacted', 'Archived'] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setInquiryStatusFilter(st)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      inquiryStatusFilter === st
                        ? 'bg-[#011F4B] text-white'
                        : 'bg-[#F7F8FA] text-[#011F4B]/70 hover:bg-[#011F4B]/8'
                    }`}
                  >
                    {st}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={handleExportCsv}
                  disabled={filteredInquiries.length === 0}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#011F4B]/15 bg-white px-3 py-1.5 text-xs font-semibold text-[#011F4B] hover:bg-[#F7F8FA] disabled:opacity-40 cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5 text-[#06C1A6]" />
                  <span>Export CSV</span>
                </button>
              </div>
            </div>

            {filteredInquiries.length === 0 ? (
              <div className="rounded-2xl border border-[#011F4B]/10 bg-white p-10 text-center space-y-2">
                <Inbox className="mx-auto h-8 w-8 text-[#011F4B]/30" />
                <p className="font-display text-base font-bold text-[#011F4B]">
                  No Matching Inquiries
                </p>
                <p className="text-xs text-[#011F4B]/60">
                  Submissions from the public &ldquo;Start a Conversation&rdquo; modal will appear
                  here.
                </p>
              </div>
            ) : (
              filteredInquiries.map((inq) => (
                <div
                  key={inq.id}
                  className="rounded-2xl border border-[#011F4B]/10 bg-white p-5 space-y-3 shadow-xs"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-base font-bold text-[#011F4B]">
                        {inq.name} — {inq.company}
                      </h3>
                      <p className="text-xs text-[#011F4B]/60">
                        {inq.email}
                        {inq.phone ? ` · ${inq.phone}` : ''}
                        {inq.website ? ` · ${inq.website}` : ''}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <select
                        value={inq.status}
                        onChange={(e) =>
                          handleUpdateInquiry(inq.id, { status: e.target.value as InquiryStatus })
                        }
                        className="rounded-lg border border-[#011F4B]/15 bg-[#F7F8FA] px-2.5 py-1.5 text-xs font-semibold text-[#011F4B]"
                      >
                        {(['New', 'In Review', 'Contacted', 'Archived'] as const).map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        aria-label="Delete inquiry"
                        onClick={() => handleDeleteInquiry(inq.id)}
                        className="rounded-lg border border-[#011F4B]/10 p-1.5 text-[#011F4B]/45 hover:border-red-300 hover:bg-red-50 hover:text-red-700 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 font-mono text-[11px]">
                    <span className="rounded-md bg-[#011F4B]/6 px-2.5 py-1 font-semibold text-[#011F4B]">
                      {inq.service}
                    </span>
                    <span className="rounded-md bg-[#06C1A6]/15 px-2.5 py-1 font-semibold text-[#025682]">
                      {inq.budget}
                    </span>
                    <span className="rounded-md bg-[#F7F8FA] px-2.5 py-1 text-[#011F4B]/55">
                      {new Date(inq.createdAt).toLocaleString()}
                    </span>
                  </div>

                  <p className="text-sm leading-relaxed text-[#011F4B]/80 bg-[#F7F8FA] rounded-lg p-3.5">
                    {inq.goals}
                  </p>

                  <div>
                    <label className="block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#011F4B]/50 mb-1">
                      Internal Partner Notes
                    </label>
                    <input
                      type="text"
                      defaultValue={inq.notes || ''}
                      onBlur={(e) => handleUpdateInquiry(inq.id, { notes: e.target.value })}
                      placeholder="Add follow-up notes (auto-saves on blur)..."
                      className="w-full rounded-lg border border-[#011F4B]/12 px-3 py-2 text-xs text-[#011F4B]"
                    />
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* 3. WEBSITE COPY TAB */}
        {tab === 'content' && (
          <form onSubmit={handleSaveSettings} className="space-y-6">
            {/* Hero Section */}
            <section className="rounded-2xl border border-[#011F4B]/10 bg-white p-6 space-y-4">
              <h2 className="font-display text-base font-bold text-[#011F4B]">
                Hero Section &amp; Buttons
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#011F4B]/75 mb-1.5">
                    Hero Eyebrow Pill
                  </label>
                  <input
                    type="text"
                    value={settingsDraft.heroEyebrow}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, heroEyebrow: e.target.value })
                    }
                    className="w-full rounded-lg border border-[#011F4B]/15 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#011F4B]/75 mb-1.5">
                    Hero Headline Line 1
                  </label>
                  <input
                    type="text"
                    value={settingsDraft.heroTitleLine1}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, heroTitleLine1: e.target.value })
                    }
                    className="w-full rounded-lg border border-[#011F4B]/15 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#011F4B]/75 mb-1.5">
                    Hero Headline Line 2
                  </label>
                  <input
                    type="text"
                    value={settingsDraft.heroTitleLine2}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, heroTitleLine2: e.target.value })
                    }
                    className="w-full rounded-lg border border-[#011F4B]/15 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#011F4B]/75 mb-1.5">
                    Hero Subheadline
                  </label>
                  <textarea
                    rows={3}
                    value={settingsDraft.heroSubheadline}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, heroSubheadline: e.target.value })
                    }
                    className="w-full rounded-lg border border-[#011F4B]/15 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#011F4B]/75 mb-1.5">
                    Primary Button Label
                  </label>
                  <input
                    type="text"
                    value={settingsDraft.heroPrimaryCta}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, heroPrimaryCta: e.target.value })
                    }
                    className="w-full rounded-lg border border-[#011F4B]/15 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#011F4B]/75 mb-1.5">
                    Secondary Button Label
                  </label>
                  <input
                    type="text"
                    value={settingsDraft.heroSecondaryCta}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, heroSecondaryCta: e.target.value })
                    }
                    className="w-full rounded-lg border border-[#011F4B]/15 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>
            </section>

            {/* Hero Metadata Strip */}
            <section className="rounded-2xl border border-[#011F4B]/10 bg-white p-6 space-y-4">
              <h2 className="font-display text-base font-bold text-[#011F4B]">
                Hero Metadata Strip (4 Highlights)
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {settingsDraft.heroMetadata.map((meta, idx) => (
                  <div key={idx} className="rounded-xl border border-[#011F4B]/10 p-3.5 space-y-2">
                    <input
                      type="text"
                      value={meta.label}
                      onChange={(e) => {
                        const next = settingsDraft.heroMetadata.map((m, i) =>
                          i === idx ? { ...m, label: e.target.value } : m,
                        );
                        setSettingsDraft({ ...settingsDraft, heroMetadata: next });
                      }}
                      placeholder="Label"
                      className="w-full rounded-md border border-[#011F4B]/15 px-2.5 py-1.5 font-mono text-xs uppercase"
                    />
                    <input
                      type="text"
                      value={meta.value}
                      onChange={(e) => {
                        const next = settingsDraft.heroMetadata.map((m, i) =>
                          i === idx ? { ...m, value: e.target.value } : m,
                        );
                        setSettingsDraft({ ...settingsDraft, heroMetadata: next });
                      }}
                      placeholder="Value"
                      className="w-full rounded-md border border-[#011F4B]/15 px-2.5 py-1.5 text-sm font-semibold"
                    />
                  </div>
                ))}
              </div>
            </section>

            {/* Positioning & Bottom CTA */}
            <section className="rounded-2xl border border-[#011F4B]/10 bg-white p-6 space-y-4">
              <h2 className="font-display text-base font-bold text-[#011F4B]">
                Positioning &amp; Bottom Call-to-Action
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#011F4B]/75 mb-1.5">
                    Positioning Eyebrow
                  </label>
                  <input
                    type="text"
                    value={settingsDraft.positioningEyebrow}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, positioningEyebrow: e.target.value })
                    }
                    className="w-full rounded-lg border border-[#011F4B]/15 px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#011F4B]/75 mb-1.5">
                    Positioning Heading
                  </label>
                  <input
                    type="text"
                    value={settingsDraft.positioningTitle}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, positioningTitle: e.target.value })
                    }
                    className="w-full rounded-lg border border-[#011F4B]/15 px-3.5 py-2 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#011F4B]/75 mb-1.5">
                    Positioning Paragraph 1
                  </label>
                  <textarea
                    rows={2}
                    value={settingsDraft.positioningPara1}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, positioningPara1: e.target.value })
                    }
                    className="w-full rounded-lg border border-[#011F4B]/15 px-3.5 py-2 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#011F4B]/75 mb-1.5">
                    Positioning Paragraph 2
                  </label>
                  <textarea
                    rows={2}
                    value={settingsDraft.positioningPara2}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, positioningPara2: e.target.value })
                    }
                    className="w-full rounded-lg border border-[#011F4B]/15 px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#011F4B]/75 mb-1.5">
                    Bottom CTA Eyebrow
                  </label>
                  <input
                    type="text"
                    value={settingsDraft.ctaEyebrow}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, ctaEyebrow: e.target.value })
                    }
                    className="w-full rounded-lg border border-[#011F4B]/15 px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#011F4B]/75 mb-1.5">
                    Bottom CTA Heading
                  </label>
                  <input
                    type="text"
                    value={settingsDraft.ctaTitle}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, ctaTitle: e.target.value })
                    }
                    className="w-full rounded-lg border border-[#011F4B]/15 px-3.5 py-2 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#011F4B]/75 mb-1.5">
                    Bottom CTA Subtitle
                  </label>
                  <textarea
                    rows={2}
                    value={settingsDraft.ctaSubtitle}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, ctaSubtitle: e.target.value })
                    }
                    className="w-full rounded-lg border border-[#011F4B]/15 px-3.5 py-2 text-sm"
                  />
                </div>
              </div>
            </section>

            {/* About Page Copy */}
            <section className="rounded-2xl border border-[#011F4B]/10 bg-white p-6 space-y-4">
              <h2 className="font-display text-base font-bold text-[#011F4B]">About Page Copy</h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#011F4B]/75 mb-1.5">
                    About Heading
                  </label>
                  <input
                    type="text"
                    value={settingsDraft.aboutTitle}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, aboutTitle: e.target.value })
                    }
                    className="w-full rounded-lg border border-[#011F4B]/15 px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#011F4B]/75 mb-1.5">
                    Group Horizon Heading
                  </label>
                  <input
                    type="text"
                    value={settingsDraft.groupTitle}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, groupTitle: e.target.value })
                    }
                    className="w-full rounded-lg border border-[#011F4B]/15 px-3.5 py-2 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#011F4B]/75 mb-1.5">
                    About Intro Subtitle
                  </label>
                  <textarea
                    rows={2}
                    value={settingsDraft.aboutSubtitle}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, aboutSubtitle: e.target.value })
                    }
                    className="w-full rounded-lg border border-[#011F4B]/15 px-3.5 py-2 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#011F4B]/75 mb-1.5">
                    Our Story Body
                  </label>
                  <textarea
                    rows={2}
                    value={settingsDraft.storyBody}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, storyBody: e.target.value })
                    }
                    className="w-full rounded-lg border border-[#011F4B]/15 px-3.5 py-2 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#011F4B]/75 mb-1.5">
                    Our Philosophy Body
                  </label>
                  <textarea
                    rows={2}
                    value={settingsDraft.philosophyBody}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, philosophyBody: e.target.value })
                    }
                    className="w-full rounded-lg border border-[#011F4B]/15 px-3.5 py-2 text-sm"
                  />
                </div>
              </div>
            </section>

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-xl bg-[#011F4B] px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white hover:bg-[#023877] disabled:opacity-60 cursor-pointer"
              >
                <Save className="h-4 w-4 text-[#06C1A6]" />
                <span>{saving ? 'Publishing...' : 'Publish Live Changes'}</span>
              </button>
            </div>
          </form>
        )}

        {/* 4. SERVICES MANAGER TAB */}
        {tab === 'services' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-[#011F4B]/65">
                Add, edit, reorder, or remove services shown on the Home and Services pages.
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleAddService}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#011F4B]/15 bg-white px-4 py-2 text-xs font-semibold text-[#011F4B] hover:bg-[#F7F8FA] cursor-pointer"
                >
                  <Plus className="h-4 w-4 text-[#06C1A6]" />
                  <span>Add Service</span>
                </button>
                <button
                  type="button"
                  onClick={handleSaveServices}
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#011F4B] px-5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-white hover:bg-[#023877] disabled:opacity-60 cursor-pointer"
                >
                  <Save className="h-4 w-4 text-[#06C1A6]" />
                  <span>{saving ? 'Publishing...' : 'Publish Services'}</span>
                </button>
              </div>
            </div>

            {servicesDraft.map((service, idx) => (
              <div
                key={service.id}
                className="rounded-2xl border border-[#011F4B]/10 bg-white p-5 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-[#06C1A6]">
                    SERVICE {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      aria-label="Move up"
                      disabled={idx === 0}
                      onClick={() => setServicesDraft(moveItem(servicesDraft, idx, idx - 1))}
                      className="rounded-md border border-[#011F4B]/12 p-1.5 text-[#011F4B]/60 hover:bg-[#F7F8FA] disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Move down"
                      disabled={idx === servicesDraft.length - 1}
                      onClick={() => setServicesDraft(moveItem(servicesDraft, idx, idx + 1))}
                      className="rounded-md border border-[#011F4B]/12 p-1.5 text-[#011F4B]/60 hover:bg-[#F7F8FA] disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Delete service"
                      onClick={() =>
                        setServicesDraft(servicesDraft.filter((s) => s.id !== service.id))
                      }
                      className="rounded-md border border-[#011F4B]/12 p-1.5 text-[#011F4B]/50 hover:border-red-300 hover:bg-red-50 hover:text-red-700 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                <input
                  type="text"
                  value={service.title}
                  onChange={(e) =>
                    setServicesDraft(
                      servicesDraft.map((s, i) => (i === idx ? { ...s, title: e.target.value } : s)),
                    )
                  }
                  placeholder="Service Title"
                  className="w-full rounded-lg border border-[#011F4B]/15 px-3.5 py-2 font-display text-sm font-bold text-[#011F4B]"
                />
                <textarea
                  rows={2}
                  value={service.shortDescription}
                  onChange={(e) =>
                    setServicesDraft(
                      servicesDraft.map((s, i) =>
                        i === idx ? { ...s, shortDescription: e.target.value } : s,
                      ),
                    )
                  }
                  placeholder="Short card description"
                  className="w-full rounded-lg border border-[#011F4B]/15 px-3.5 py-2 text-xs text-[#011F4B]/80"
                />
                <textarea
                  rows={2}
                  value={service.fullDescription}
                  onChange={(e) =>
                    setServicesDraft(
                      servicesDraft.map((s, i) =>
                        i === idx ? { ...s, fullDescription: e.target.value } : s,
                      ),
                    )
                  }
                  placeholder="Full Services page description"
                  className="w-full rounded-lg border border-[#011F4B]/15 px-3.5 py-2 text-xs text-[#011F4B]/80"
                />
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#011F4B]/50 mb-1">
                      SEO URL Slug (/services/...)
                    </label>
                    <input
                      type="text"
                      value={service.slug || ''}
                      onChange={(e) =>
                        setServicesDraft(
                          servicesDraft.map((s, i) =>
                            i === idx ? { ...s, slug: e.target.value } : s,
                          ),
                        )
                      }
                      placeholder="e.g. brand-strategy"
                      className="w-full rounded-lg border border-[#011F4B]/15 px-3 py-1.5 font-mono text-xs"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#011F4B]/50 mb-1">
                      SEO Keywords (comma-separated)
                    </label>
                    <input
                      type="text"
                      value={(service.keywords || []).join(', ')}
                      onChange={(e) =>
                        setServicesDraft(
                          servicesDraft.map((s, i) =>
                            i === idx
                              ? {
                                  ...s,
                                  keywords: e.target.value
                                    .split(',')
                                    .map((k) => k.trim())
                                    .filter(Boolean),
                                }
                              : s,
                          ),
                        )
                      }
                      placeholder="brand strategy agency, B2B positioning"
                      className="w-full rounded-lg border border-[#011F4B]/15 px-3 py-1.5 text-xs"
                    />
                  </div>
                </div>
                <div>
                  <label className="block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#011F4B]/50 mb-1">
                    Deliverables (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={service.deliverables.join(', ')}
                    onChange={(e) =>
                      setServicesDraft(
                        servicesDraft.map((s, i) =>
                          i === idx
                            ? {
                                ...s,
                                deliverables: e.target.value
                                  .split(',')
                                  .map((d) => d.trim())
                                  .filter(Boolean),
                              }
                            : s,
                        ),
                      )
                    }
                    className="w-full rounded-lg border border-[#011F4B]/15 px-3 py-1.5 text-xs"
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 5. CASE STUDIES / WORK MANAGER TAB */}
        {tab === 'work' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-[#011F4B]/65">
                Manage NDA briefings and case studies displayed on Home and Selected Work pages.
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleAddWork}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#011F4B]/15 bg-white px-4 py-2 text-xs font-semibold text-[#011F4B] hover:bg-[#F7F8FA] cursor-pointer"
                >
                  <Plus className="h-4 w-4 text-[#06C1A6]" />
                  <span>Add Case Study</span>
                </button>
                <button
                  type="button"
                  onClick={handleSaveWork}
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#011F4B] px-5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-white hover:bg-[#023877] disabled:opacity-60 cursor-pointer"
                >
                  <Save className="h-4 w-4 text-[#06C1A6]" />
                  <span>{saving ? 'Publishing...' : 'Publish Work'}</span>
                </button>
              </div>
            </div>

            {workDraft.map((item, idx) => (
              <div
                key={item.id}
                className="rounded-2xl border border-[#011F4B]/10 bg-white p-5 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-[#06C1A6]">
                    BRIEFING {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => setWorkDraft(moveItem(workDraft, idx, idx - 1))}
                      className="rounded-md border border-[#011F4B]/12 p-1.5 text-[#011F4B]/60 hover:bg-[#F7F8FA] disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === workDraft.length - 1}
                      onClick={() => setWorkDraft(moveItem(workDraft, idx, idx + 1))}
                      className="rounded-md border border-[#011F4B]/12 p-1.5 text-[#011F4B]/60 hover:bg-[#F7F8FA] disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setWorkDraft(workDraft.filter((w) => w.id !== item.id))}
                      className="rounded-md border border-[#011F4B]/12 p-1.5 text-[#011F4B]/50 hover:border-red-300 hover:bg-red-50 hover:text-red-700 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    value={item.client}
                    onChange={(e) =>
                      setWorkDraft(
                        workDraft.map((w, i) => (i === idx ? { ...w, client: e.target.value } : w)),
                      )
                    }
                    placeholder="Client / Engagement Title"
                    className="rounded-lg border border-[#011F4B]/15 px-3 py-2 font-display text-sm font-bold"
                  />
                  <input
                    type="text"
                    value={item.statusLabel}
                    onChange={(e) =>
                      setWorkDraft(
                        workDraft.map((w, i) =>
                          i === idx ? { ...w, statusLabel: e.target.value } : w,
                        ),
                      )
                    }
                    placeholder="Status Badge (e.g. Confidential NDA)"
                    className="rounded-lg border border-[#011F4B]/15 px-3 py-2 text-xs"
                  />
                  <input
                    type="text"
                    value={item.sector}
                    onChange={(e) =>
                      setWorkDraft(
                        workDraft.map((w, i) => (i === idx ? { ...w, sector: e.target.value } : w)),
                      )
                    }
                    placeholder="Sector (e.g. Healthcare)"
                    className="rounded-lg border border-[#011F4B]/15 px-3 py-2 text-xs"
                  />
                  <input
                    type="text"
                    value={item.practice}
                    onChange={(e) =>
                      setWorkDraft(
                        workDraft.map((w, i) =>
                          i === idx ? { ...w, practice: e.target.value } : w,
                        ),
                      )
                    }
                    placeholder="Practice (e.g. Brand Strategy)"
                    className="rounded-lg border border-[#011F4B]/15 px-3 py-2 text-xs"
                  />
                </div>
                <textarea
                  rows={2}
                  value={item.mandate}
                  onChange={(e) =>
                    setWorkDraft(
                      workDraft.map((w, i) => (i === idx ? { ...w, mandate: e.target.value } : w)),
                    )
                  }
                  placeholder="Engagement mandate & outcome"
                  className="w-full rounded-lg border border-[#011F4B]/15 px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  value={item.scope}
                  onChange={(e) =>
                    setWorkDraft(
                      workDraft.map((w, i) => (i === idx ? { ...w, scope: e.target.value } : w)),
                    )
                  }
                  placeholder="Scope (e.g. Brand Architecture · SEO · Paid Acquisition)"
                  className="w-full rounded-lg border border-[#011F4B]/15 px-3 py-2 font-mono text-xs"
                />
              </div>
            ))}
          </div>
        )}

        {/* 6. INSIGHTS / SEO BLOG EDITOR TAB */}
        {tab === 'insights' && (
          <AdminBlogManager
            insights={cms.insights}
            saving={saving}
            onSaveInsights={handleSaveInsightsList}
            onOpenArticle={(slug) => onNavigate(`/blog/${slug}`)}
          />
        )}

        {/* 7. BRANDING, SOCIAL & SEO TAB */}
        {tab === 'branding' && (
          <form onSubmit={handleSaveSettings} className="space-y-6">
            <section className="rounded-2xl border border-[#011F4B]/10 bg-white p-6 space-y-4">
              <h2 className="font-display text-base font-bold text-[#011F4B]">
                SEO &amp; Browser Metadata
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#011F4B]/75 mb-1.5">
                    Homepage Title Tag
                  </label>
                  <input
                    type="text"
                    value={settingsDraft.seoTitle}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, seoTitle: e.target.value })
                    }
                    className="w-full rounded-lg border border-[#011F4B]/15 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#011F4B]/75 mb-1.5">
                    Meta Description
                  </label>
                  <textarea
                    rows={2}
                    value={settingsDraft.seoDescription}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, seoDescription: e.target.value })
                    }
                    className="w-full rounded-lg border border-[#011F4B]/15 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-[#011F4B]/10 bg-white p-6 space-y-4">
              <h2 className="font-display text-base font-bold text-[#011F4B]">
                Footer &amp; Global Advisory Contact Desk
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#011F4B]/75 mb-1.5">
                    Footer Brand Description
                  </label>
                  <textarea
                    rows={2}
                    value={settingsDraft.footerDescription}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, footerDescription: e.target.value })
                    }
                    className="w-full rounded-lg border border-[#011F4B]/15 px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#011F4B]/75 mb-1.5">
                    Advisory Email
                  </label>
                  <input
                    type="email"
                    value={settingsDraft.advisoryEmail}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, advisoryEmail: e.target.value })
                    }
                    className="w-full rounded-lg border border-[#011F4B]/15 px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#011F4B]/75 mb-1.5">
                    Advisory Phone
                  </label>
                  <input
                    type="text"
                    value={settingsDraft.advisoryPhone}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, advisoryPhone: e.target.value })
                    }
                    className="w-full rounded-lg border border-[#011F4B]/15 px-3.5 py-2 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#011F4B]/75 mb-1.5">
                    Office Address
                  </label>
                  <input
                    type="text"
                    value={settingsDraft.officeAddress}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, officeAddress: e.target.value })
                    }
                    className="w-full rounded-lg border border-[#011F4B]/15 px-3.5 py-2 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#011F4B]/75 mb-1.5">
                    Service Regions Line
                  </label>
                  <input
                    type="text"
                    value={settingsDraft.serviceRegions}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, serviceRegions: e.target.value })
                    }
                    className="w-full rounded-lg border border-[#011F4B]/15 px-3.5 py-2 text-sm"
                  />
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-[#011F4B]/10 bg-white p-6 space-y-4">
              <h2 className="font-display text-base font-bold text-[#011F4B]">
                Growth Integrations (WhatsApp, Call Booking, GA4 &amp; Search Console)
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#011F4B]/75 mb-1.5">
                    WhatsApp Number (with country code)
                  </label>
                  <input
                    type="text"
                    value={settingsDraft.whatsappNumber || ''}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, whatsappNumber: e.target.value })
                    }
                    placeholder="+91 98765 43210 (leave blank to hide)"
                    className="w-full rounded-lg border border-[#011F4B]/15 px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#011F4B]/75 mb-1.5">
                    Strategy Call Booking URL (Calendly / Cal.com)
                  </label>
                  <input
                    type="url"
                    value={settingsDraft.bookingUrl || ''}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, bookingUrl: e.target.value })
                    }
                    placeholder="https://cal.com/veralica/strategy"
                    className="w-full rounded-lg border border-[#011F4B]/15 px-3.5 py-2 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#011F4B]/75 mb-1.5">
                    Default WhatsApp Pre-Filled Message
                  </label>
                  <input
                    type="text"
                    value={settingsDraft.whatsappMessage || ''}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, whatsappMessage: e.target.value })
                    }
                    placeholder="Hi Veralica team, I would like to discuss a growth strategy..."
                    className="w-full rounded-lg border border-[#011F4B]/15 px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#011F4B]/75 mb-1.5">
                    Google Analytics 4 ID (GA4)
                  </label>
                  <input
                    type="text"
                    value={settingsDraft.gaMeasurementId || ''}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, gaMeasurementId: e.target.value })
                    }
                    placeholder="G-XXXXXXXXXX"
                    className="w-full rounded-lg border border-[#011F4B]/15 px-3.5 py-2 font-mono text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#011F4B]/75 mb-1.5">
                    Google Search Console Verification Token
                  </label>
                  <input
                    type="text"
                    value={settingsDraft.googleSiteVerification || ''}
                    onChange={(e) =>
                      setSettingsDraft({
                        ...settingsDraft,
                        googleSiteVerification: e.target.value,
                      })
                    }
                    placeholder="HTML tag content value from Search Console"
                    className="w-full rounded-lg border border-[#011F4B]/15 px-3.5 py-2 font-mono text-sm"
                  />
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-[#011F4B]/10 bg-white p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="font-display text-base font-bold text-[#011F4B]">
                    Connected SaaS Software (CRM, ERP &amp; WhatsApp)
                  </h2>
                  <p className="text-xs text-[#011F4B]/65">
                    Shown on the Homepage and <code>/products</code> menu page with direct launch links.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setSettingsDraft({
                      ...settingsDraft,
                      saasProducts: [
                        ...settingsDraft.saasProducts,
                        {
                          id: `veralica-app-${Date.now()}`,
                          name: 'New Veralica App',
                          badge: 'SaaS · Cloud Platform',
                          tagline: 'Short value proposition for this software.',
                          description: 'Detailed overview of capabilities and outcomes.',
                          url: 'https://',
                          ctaLabel: 'Launch App',
                          features: ['Cloud-Native Architecture', 'Real-Time Analytics'],
                        },
                      ],
                    })
                  }
                  className="inline-flex items-center gap-1 rounded-lg border border-[#011F4B]/15 px-3 py-1.5 text-xs font-semibold text-[#011F4B] hover:bg-[#F7F8FA] cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5 text-[#06C1A6]" />
                  <span>Add Product</span>
                </button>
              </div>
              <div className="space-y-4">
                {settingsDraft.saasProducts.map((prod, idx) => (
                  <div
                    key={prod.id}
                    className="rounded-xl border border-[#011F4B]/10 bg-[#F7F8FA] p-4 space-y-3"
                  >
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <input
                        type="text"
                        value={prod.name}
                        onChange={(e) =>
                          setSettingsDraft({
                            ...settingsDraft,
                            saasProducts: settingsDraft.saasProducts.map((p, i) =>
                              i === idx ? { ...p, name: e.target.value } : p,
                            ),
                          })
                        }
                        placeholder="Product Name (e.g. Veralica CRM)"
                        className="rounded-lg border border-[#011F4B]/15 bg-white px-3 py-2 text-xs font-bold"
                      />
                      <input
                        type="url"
                        value={prod.url}
                        onChange={(e) =>
                          setSettingsDraft({
                            ...settingsDraft,
                            saasProducts: settingsDraft.saasProducts.map((p, i) =>
                              i === idx ? { ...p, url: e.target.value } : p,
                            ),
                          })
                        }
                        placeholder="https://veralica-crm1.vercel.app"
                        className="rounded-lg border border-[#011F4B]/15 bg-white px-3 py-2 font-mono text-xs"
                      />
                    </div>
                    <input
                      type="text"
                      value={prod.tagline}
                      onChange={(e) =>
                        setSettingsDraft({
                          ...settingsDraft,
                          saasProducts: settingsDraft.saasProducts.map((p, i) =>
                            i === idx ? { ...p, tagline: e.target.value } : p,
                          ),
                        })
                      }
                      placeholder="Short tagline"
                      className="w-full rounded-lg border border-[#011F4B]/15 bg-white px-3 py-2 text-xs"
                    />
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-[#011F4B]/10 bg-white p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-base font-bold text-[#011F4B]">Social Links</h2>
                <button
                  type="button"
                  onClick={() =>
                    setSettingsDraft({
                      ...settingsDraft,
                      socialLinks: [
                        ...settingsDraft.socialLinks,
                        { name: 'LinkedIn', href: 'https://' },
                      ],
                    })
                  }
                  className="inline-flex items-center gap-1 rounded-lg border border-[#011F4B]/15 px-3 py-1.5 text-xs font-semibold text-[#011F4B] hover:bg-[#F7F8FA] cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5 text-[#06C1A6]" />
                  <span>Add Link</span>
                </button>
              </div>
              <div className="space-y-2.5">
                {settingsDraft.socialLinks.map((link, idx) => (
                  <div key={idx} className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      value={link.name}
                      onChange={(e) =>
                        setSettingsDraft({
                          ...settingsDraft,
                          socialLinks: settingsDraft.socialLinks.map((s, i) =>
                            i === idx ? { ...s, name: e.target.value } : s,
                          ),
                        })
                      }
                      placeholder="Platform"
                      className="sm:w-40 rounded-lg border border-[#011F4B]/15 px-3 py-2 text-xs font-semibold"
                    />
                    <input
                      type="url"
                      value={link.href}
                      onChange={(e) =>
                        setSettingsDraft({
                          ...settingsDraft,
                          socialLinks: settingsDraft.socialLinks.map((s, i) =>
                            i === idx ? { ...s, href: e.target.value } : s,
                          ),
                        })
                      }
                      placeholder="https://..."
                      className="flex-1 rounded-lg border border-[#011F4B]/15 px-3 py-2 text-xs"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setSettingsDraft({
                          ...settingsDraft,
                          socialLinks: settingsDraft.socialLinks.filter((_, i) => i !== idx),
                        })
                      }
                      className="rounded-lg border border-[#011F4B]/12 px-2.5 py-2 text-[#011F4B]/50 hover:border-red-300 hover:bg-red-50 hover:text-red-700 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </section>

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-xl bg-[#011F4B] px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white hover:bg-[#023877] disabled:opacity-60 cursor-pointer"
              >
                <Save className="h-4 w-4 text-[#06C1A6]" />
                <span>{saving ? 'Publishing...' : 'Publish Branding & SEO'}</span>
              </button>
            </div>
          </form>
        )}

        {/* 8. SYNC & SECURITY TAB */}
        {tab === 'security' && (
          <div className="rounded-2xl border border-[#011F4B]/10 bg-white p-6 space-y-5">
            <div>
              <h2 className="font-display text-base font-bold text-[#011F4B]">
                Live Vercel Blob Sync &amp; Server Authentication
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#011F4B]/70">
                Signed in as <span className="font-semibold text-[#011F4B]">{adminEmail}</span>.
                All CMS edits publish directly to <strong>Vercel Blob (Private)</strong> via{' '}
                <code>/api/cms</code> and all lead submissions store in{' '}
                <code>/api/inquiries</code>, protected by HttpOnly HMAC-signed session cookies.
              </p>
              <div className="mt-4 rounded-xl bg-[#F7F8FA] border border-[#011F4B]/10 p-4 text-xs text-[#011F4B]/75 space-y-1.5">
                <p className="font-semibold text-[#011F4B]">
                  Configured Vercel Environment Variables:
                </p>
                <ul className="list-disc pl-5 space-y-1 font-mono text-[11px]">
                  <li>BLOB_READ_WRITE_TOKEN — auto-connected private Vercel Blob store</li>
                  <li>ADMIN_EMAIL — your corporate admin email</li>
                  <li>ADMIN_PASSWORD_HASH — SHA-256 hex digest of your password</li>
                  <li>ADMIN_SESSION_SECRET — random 64-character secret for cookie signing</li>
                  <li>RESEND_API_KEY — Resend API key (enables instant client auto-reply &amp; team lead alerts)</li>
                  <li>EMAIL_FROM — sender address (e.g. Veralica Advisory &lt;advisory@yourdomain.com&gt;)</li>
                  <li>NOTIFY_EMAIL — team email receiving instant lead alerts</li>
                  <li>CRM_WEBHOOK_URL — optional Veralica CRM endpoint to auto-sync website leads</li>
                  <li>CRM_WEBHOOK_SECRET — optional HMAC-SHA256 secret for X-Veralica-Signature</li>
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-[#011F4B]/8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={async () => {
                  await onResetDefaults();
                  flashNotice('Site content reset to defaults.');
                }}
                className="inline-flex items-center gap-2 rounded-xl border border-[#011F4B]/15 px-4 py-2.5 text-xs font-semibold text-[#011F4B] hover:bg-[#011F4B]/5 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset Site Content to Defaults</span>
              </button>
              <button
                type="button"
                onClick={onSignOut}
                className="inline-flex items-center gap-2 rounded-xl bg-[#011F4B] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white hover:bg-[#023877] cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5 text-[#06C1A6]" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
