import React, { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ConsultationModal } from './components/ConsultationModal';
import { CookieBanner } from './components/CookieBanner';
import { LegalModal } from './components/LegalModal';
import { InsightReaderModal } from './components/InsightReaderModal';
import { HomePage } from './pages/HomePage';
import { InsightArticle } from './data/siteData';
import { LOCATIONS } from './data/locationsData';
import { clearArticleSeo, getArticleSlug, getServiceSlug } from './utils/blogSeo';

// Code-split all non-home pages & admin portal for ultra-fast initial homepage FCP/LCP
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })),
);
const ServicesPage = lazy(() =>
  import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage })),
);
const ServiceDetailPage = lazy(() =>
  import('./pages/ServiceDetailPage').then((m) => ({ default: m.ServiceDetailPage })),
);
const ProductsPage = lazy(() =>
  import('./pages/ProductsPage').then((m) => ({ default: m.ProductsPage })),
);
const WorkPage = lazy(() =>
  import('./pages/WorkPage').then((m) => ({ default: m.WorkPage })),
);
const InsightsPage = lazy(() =>
  import('./pages/InsightsPage').then((m) => ({ default: m.InsightsPage })),
);
const BlogArticlePage = lazy(() =>
  import('./pages/BlogArticlePage').then((m) => ({ default: m.BlogArticlePage })),
);
const LocationPage = lazy(() =>
  import('./pages/LocationPage').then((m) => ({ default: m.LocationPage })),
);
const AdminLoginPage = lazy(() =>
  import('./pages/AdminLoginPage').then((m) => ({ default: m.AdminLoginPage })),
);
const AdminDashboardPage = lazy(() =>
  import('./pages/AdminDashboardPage').then((m) => ({ default: m.AdminDashboardPage })),
);
import {
  clearAdminSession,
  CmsState,
  fetchLiveCmsContent,
  fetchLiveInquiries,
  getAdminSession,
  InquiryRecord,
  loadCmsState,
  publishLiveCmsContent,
  resetCmsState,
  saveCmsState,
  submitLiveInquiry,
} from './store/cmsStore';

const ADMIN_ROUTES = new Set(['/admin', '/login', '/cms-login']);

function normalizePath(rawPath: string): string {
  const cleaned = rawPath.replace(/\/+$/, '');
  return cleaned === '' ? '/' : cleaned.toLowerCase();
}

const ROUTE_TITLES: Record<string, string> = {
  '/': 'VERALICA — Digital Marketing, Brand Strategy & Growth',
  '/about': 'About — VERALICA',
  '/services': 'Services — VERALICA',
  '/products': 'Products (CRM & ERP) — VERALICA',
  '/work': 'Selected Work — VERALICA',
  '/blog': 'Blog — VERALICA',
  '/insights': 'Blog — VERALICA',
  '/admin': 'VERALICA CMS — Executive Command Portal',
  '/login': 'VERALICA CMS — Executive Command Portal',
  '/cms-login': 'VERALICA CMS — Executive Command Portal',
};

export const App: React.FC = () => {
  const [path, setPath] = useState<string>(() => normalizePath(window.location.pathname));
  const [routePulseKey, setRoutePulseKey] = useState(0);
  const [contactOpen, setContactOpen] = useState(false);
  const [presetService, setPresetService] = useState<string | undefined>(undefined);
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);
  const [activeInsight, setActiveInsight] = useState<InsightArticle | null>(null);

  const [cms, setCms] = useState<CmsState>(() => loadCmsState());
  const [adminEmail, setAdminEmail] = useState<string | null>(() => getAdminSession());

  useEffect(() => {
    const onPopState = () => {
      setPath(normalizePath(window.location.pathname));
      setRoutePulseKey((k) => k + 1);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Hydrate live CMS content from Netlify Blobs on initial load
  useEffect(() => {
    let active = true;
    fetchLiveCmsContent(loadCmsState()).then(({ state }) => {
      if (active) setCms(state);
    });
    return () => {
      active = false;
    };
  }, []);

  // Hydrate live inquiries when admin is signed in
  useEffect(() => {
    if (!adminEmail) return;
    let active = true;
    fetchLiveInquiries().then((liveInquiries) => {
      if (active && liveInquiries) {
        setCms((prev) => {
          const next = { ...prev, inquiries: liveInquiries };
          saveCmsState(next);
          return next;
        });
      }
    });
    return () => {
      active = false;
    };
  }, [adminEmail]);

  useEffect(() => {
    // Dedicated blog, service & regional location pages manage their own SEO tags & JSON-LD
    if (
      path.startsWith('/blog/') ||
      path.startsWith('/insights/') ||
      path.startsWith('/services/') ||
      path.startsWith('/locations/')
    ) {
      return;
    }
    const baseTitle = cms.settings.seoTitle || ROUTE_TITLES['/'];
    const title = path === '/' ? baseTitle : ROUTE_TITLES[path] || baseTitle;
    clearArticleSeo(title, cms.settings.seoDescription);
  }, [path, cms.settings.seoTitle, cms.settings.seoDescription]);

  const updateCms = useCallback(async (next: CmsState) => {
    setCms(next);
    return publishLiveCmsContent(next);
  }, []);

  const handleResetDefaults = useCallback(async () => {
    const fresh = resetCmsState();
    setCms(fresh);
    return publishLiveCmsContent(fresh);
  }, []);

  const handleSubmitInquiry = useCallback(
    async (payload: Omit<InquiryRecord, 'id' | 'status' | 'createdAt'>) => {
      const record = await submitLiveInquiry(payload);
      setCms((prev) => {
        const next: CmsState = {
          ...prev,
          inquiries: [record, ...prev.inquiries],
        };
        saveCmsState(next);
        return next;
      });
    },
    [],
  );

  const navigate = useCallback(
    (nextPath: string) => {
      const normalized = normalizePath(nextPath);
      if (normalized !== path) {
        window.history.pushState({}, '', normalized);
        setPath(normalized);
        setRoutePulseKey((k) => k + 1);
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [path],
  );

  const openContact = useCallback((service?: string) => {
    setPresetService(service);
    setContactOpen(true);
  }, []);

  const handleSignOut = useCallback(() => {
    clearAdminSession();
    setAdminEmail(null);
  }, []);

  // Direct-access admin/login routes (/admin, /login, /cms-login)
  if (ADMIN_ROUTES.has(path)) {
    if (adminEmail) {
      return (
        <Suspense
          fallback={
            <div className="min-h-screen bg-[#F7F8FA] flex items-center justify-center text-xs font-mono uppercase tracking-[0.16em] text-[#011F4B]/60">
              Loading Command Portal...
            </div>
          }
        >
          <AdminDashboardPage
            adminEmail={adminEmail}
            cms={cms}
            onUpdateCms={updateCms}
            onResetDefaults={handleResetDefaults}
            onSignOut={handleSignOut}
            onNavigate={navigate}
          />
        </Suspense>
      );
    }
    return (
      <Suspense
        fallback={
          <div className="min-h-screen bg-[#011F4B] flex items-center justify-center text-xs font-mono uppercase tracking-[0.16em] text-white/60">
            Loading Portal...
          </div>
        }
      >
        <AdminLoginPage
          onNavigate={navigate}
          onLoginSuccess={(email) => setAdminEmail(email)}
        />
      </Suspense>
    );
  }

  const publishedInsights = cms.insights.filter((a) => a.published !== false);

  const openArticlePage = useCallback(
    (article: InsightArticle) => {
      navigate(`/blog/${getArticleSlug(article)}`);
    },
    [navigate],
  );

  const renderPage = () => {
    if (path.startsWith('/locations/')) {
      const regionSlug = path.slice('/locations/'.length);
      const matchedLoc = LOCATIONS.find((l) => l.slug === regionSlug);
      if (matchedLoc) {
        return (
          <LocationPage
            location={matchedLoc}
            services={cms.services}
            onNavigate={navigate}
            onOpenContact={openContact}
          />
        );
      }
    }

    if (path.startsWith('/services/')) {
      const targetSlug = path.slice('/services/'.length);
      const matchedService = cms.services.find(
        (s) => getServiceSlug(s) === targetSlug || s.id.toLowerCase() === targetSlug,
      );
      if (matchedService) {
        return (
          <ServiceDetailPage
            service={matchedService}
            allServices={cms.services}
            onNavigate={navigate}
            onOpenContact={openContact}
          />
        );
      }
    }

    if (path.startsWith('/blog/') || path.startsWith('/insights/')) {
      const targetSlug = path.startsWith('/blog/')
        ? path.slice('/blog/'.length)
        : path.slice('/insights/'.length);
      const matched = publishedInsights.find(
        (a) => getArticleSlug(a) === targetSlug || a.id.toLowerCase() === targetSlug,
      );
      if (matched) {
        return (
          <BlogArticlePage
            article={matched}
            allArticles={publishedInsights}
            onNavigate={navigate}
            onOpenContact={openContact}
          />
        );
      }
    }

    switch (path) {
      case '/about':
        return <AboutPage settings={cms.settings} onOpenContact={openContact} />;
      case '/services':
        return (
          <ServicesPage
            services={cms.services}
            onNavigate={navigate}
            onOpenContact={openContact}
          />
        );
      case '/products':
        return (
          <ProductsPage
            products={cms.settings.saasProducts}
            onOpenContact={openContact}
          />
        );
      case '/work':
        return <WorkPage work={cms.work} onOpenContact={openContact} />;
      case '/blog':
      case '/insights':
        return (
          <InsightsPage
            insights={publishedInsights}
            onOpenContact={openContact}
            onReadInsight={openArticlePage}
          />
        );
      default:
        return (
          <HomePage
            settings={cms.settings}
            services={cms.services}
            work={cms.work}
            insights={publishedInsights}
            onNavigate={navigate}
            onOpenContact={openContact}
            onReadInsight={openArticlePage}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8FA] text-[#0F172A]">
      {routePulseKey > 0 && (
        <div
          key={routePulseKey}
          aria-hidden="true"
          className="fixed top-0 inset-x-0 z-50 h-[2.5px] bg-gradient-to-r from-[#011F4B] via-[#06C1A6] to-[#2AE8C8] animate-route-bar pointer-events-none"
        />
      )}

      <Navbar
        currentPath={path}
        onNavigate={navigate}
        onOpenContact={openContact}
      />

      <main className="flex-1">
        <Suspense
          fallback={
            <div className="min-h-[60vh] flex items-center justify-center text-xs font-mono uppercase tracking-[0.16em] text-[#011F4B]/50">
              Loading...
            </div>
          }
        >
          {renderPage()}
        </Suspense>
      </main>

      <Footer
        settings={cms.settings}
        services={cms.services}
        onNavigate={navigate}
        onOpenContact={openContact}
        onOpenLegal={(type) => setLegalModal(type)}
      />

      <ConsultationModal
        open={contactOpen}
        presetService={presetService}
        onClose={() => setContactOpen(false)}
        onSubmitInquiry={handleSubmitInquiry}
      />

      <InsightReaderModal
        article={activeInsight}
        onClose={() => setActiveInsight(null)}
        onOpenContact={openContact}
      />

      <LegalModal type={legalModal} onClose={() => setLegalModal(null)} />

      <CookieBanner />
    </div>
  );
};

export default App;
