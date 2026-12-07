import React, { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { Modals } from './components/Modals';
import { BackToTop } from './components/BackToTop';
import { Toast } from './components/Toast';
import { ToastMessage } from './types';
import { PageRoute, SeoRouteKey } from './types/navigation';
import { supabase, isSupabaseConfigured } from './utils/supabase';
import { applyRouteSeo, buildAppRouteUrl, getBasePath, pageToSeoKey } from './utils/seo';

const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const SolutionsPage = lazy(() => import('./pages/SolutionsPage').then((m) => ({ default: m.SolutionsPage })));
const SectorsPage = lazy(() => import('./pages/SectorsPage').then((m) => ({ default: m.SectorsPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const AdminLogin = lazy(() => import('./components/admin/AdminLogin').then((m) => ({ default: m.AdminLogin })));
const AdminDashboard = lazy(() =>
  import('./components/admin/AdminDashboard').then((m) => ({ default: m.AdminDashboard }))
);

interface ParsedRoute {
  page: PageRoute;
  section?: string;
  modal?: 'brochure' | 'privacy' | 'terms';
}

function stripBasePath(pathname: string): string {
  const baseNoTrail = getBasePath().replace(/\/+$/, '');
  if (baseNoTrail && (pathname === baseNoTrail || pathname.startsWith(`${baseNoTrail}/`))) {
    return pathname.slice(baseNoTrail.length).replace(/^\/+|\/+$/g, '');
  }
  return pathname.replace(/^\/+|\/+$/g, '');
}

function parseRoute(): ParsedRoute {
  const hash = window.location.hash.replace(/^#/, '').replace(/^\/+/, '');
  const path = stripBasePath(window.location.pathname);

  const identifier = (hash || path).toLowerCase();

  if (identifier.startsWith('brochure')) return { page: 'home', modal: 'brochure' };
  if (identifier.startsWith('privacy')) return { page: 'home', modal: 'privacy' };
  if (identifier.startsWith('terms')) return { page: 'home', modal: 'terms' };
  if (identifier.startsWith('about')) return { page: 'about' };
  if (identifier.startsWith('solutions')) return { page: 'solutions' };
  if (
    identifier.startsWith('industries') ||
    identifier.startsWith('sectors') ||
    identifier.startsWith('projects')
  ) {
    return { page: 'sectors' };
  }
  if (identifier.startsWith('contact') || identifier.startsWith('consultation')) {
    return { page: 'contact' };
  }
  if (
    identifier.startsWith('press') ||
    identifier.startsWith('furnace') ||
    identifier.startsWith('trouble') ||
    identifier.startsWith('toolroom') ||
    identifier.startsWith('manpower')
  ) {
    return { page: 'solutions', section: identifier };
  }

  return { page: 'home' };
}

export const App: React.FC = () => {
  const [initialParsed] = useState<ParsedRoute>(() => parseRoute());
  const [currentPage, setCurrentPage] = useState<PageRoute>(initialParsed.page);
  const [targetSection, setTargetSection] = useState<string | undefined>(initialParsed.section);

  const [brochureOpen, setBrochureOpen] = useState(initialParsed.modal === 'brochure');
  const [privacyOpen, setPrivacyOpen] = useState(initialParsed.modal === 'privacy');
  const [termsOpen, setTermsOpen] = useState(initialParsed.modal === 'terms');

  // Admin Dashboard State
  const [adminEmail, setAdminEmail] = useState<string>('');
  const [adminLoginOpen, setAdminLoginOpen] = useState(false);
  const [adminDashboardOpen, setAdminDashboardOpen] = useState(false);

  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [selectedService, setSelectedService] = useState<string>('Aluminium extrusion press solutions');
  const [estimatedRequirement] = useState<string>('');

  const addToast = useCallback((title: string, message: string, isSuccess = true) => {
    const id = Date.now().toString() + Math.random().toString(36).substring(2, 5);
    setToasts((prev) => [...prev, { id, title, message, isSuccess }]);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const syncBrowserUrl = useCallback((slug: string, pageState: PageRoute, section?: string) => {
    const routeUrl = buildAppRouteUrl(slug);
    try {
      window.history.pushState({ page: pageState, section }, '', routeUrl);
    } catch {
      window.location.hash = slug ? `#${slug}` : '';
    }
  }, []);

  // Dynamically sync title, meta description, keywords, canonical URL, OpenGraph, and Twitter tags
  useEffect(() => {
    const activeSeoKey: SeoRouteKey = brochureOpen
      ? 'brochure'
      : privacyOpen
      ? 'privacy'
      : termsOpen
      ? 'terms'
      : pageToSeoKey(currentPage);

    applyRouteSeo(activeSeoKey);
  }, [currentPage, brochureOpen, privacyOpen, termsOpen]);

  // Handle route change
  const handleNavigate = (page: PageRoute, section?: string) => {
    setBrochureOpen(false);
    setPrivacyOpen(false);
    setTermsOpen(false);
    setCurrentPage(page);
    setTargetSection(section);

    if (page === 'contact' && section) {
      setSelectedService(section);
    }

    const slug = page === 'home' ? '' : page === 'sectors' ? 'industries' : page;
    syncBrowserUrl(slug, page, section);

    // Smooth scroll to top or target section
    if (!section) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setTimeout(() => {
        const el = document.getElementById(section);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 80);
    }
  };

  const openRouteModal = (modal: 'brochure' | 'privacy' | 'terms') => {
    setBrochureOpen(modal === 'brochure');
    setPrivacyOpen(modal === 'privacy');
    setTermsOpen(modal === 'terms');
    syncBrowserUrl(modal, currentPage, targetSection);
  };

  const closeRouteModal = () => {
    setBrochureOpen(false);
    setPrivacyOpen(false);
    setTermsOpen(false);
    const slug = currentPage === 'home' ? '' : currentPage === 'sectors' ? 'industries' : currentPage;
    syncBrowserUrl(slug, currentPage, targetSection);
  };

  // Listen to browser Back/Forward (popstate) and hashchange
  useEffect(() => {
    const handlePopState = () => {
      const parsed = parseRoute();
      setCurrentPage(parsed.page);
      setTargetSection(parsed.section);
      setBrochureOpen(parsed.modal === 'brochure');
      setPrivacyOpen(parsed.modal === 'privacy');
      setTermsOpen(parsed.modal === 'terms');
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handlePopState);
    };
  }, []);

  // Listen for Supabase Auth state change
  useEffect(() => {
    if (isSupabaseConfigured() && supabase) {
      supabase.auth.getSession().then(({ data: { session } }) => {
        if (session?.user?.email) {
          setAdminEmail(session.user.email);
        }
      });

      const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
        if (session?.user?.email) {
          setAdminEmail(session.user.email);
        } else {
          setAdminEmail('');
        }
      });

      return () => subscription.unsubscribe();
    }
  }, []);

  // Listen for Admin Portal triggers
  useEffect(() => {
    const checkHash = () => {
      const hash = window.location.hash;
      if (hash === '#admin') {
        if (adminEmail) {
          setAdminDashboardOpen(true);
        } else {
          setAdminLoginOpen(true);
        }
      } else if (hash === '#admin-login') {
        setAdminLoginOpen(true);
      }
    };
    checkHash();
    window.addEventListener('hashchange', checkHash);
    return () => window.removeEventListener('hashchange', checkHash);
  }, [adminEmail]);

  const handleOpenAdmin = () => {
    if (adminEmail) {
      setAdminDashboardOpen(true);
    } else {
      setAdminLoginOpen(true);
    }
  };

  const handleAdminLoginSuccess = (email: string) => {
    setAdminEmail(email);
    setAdminLoginOpen(false);
    setAdminDashboardOpen(true);
    addToast('Admin Authenticated', `Welcome, ${email}. Executive portal active.`);
  };

  const handleLogout = async () => {
    if (isSupabaseConfigured() && supabase) {
      await supabase.auth.signOut();
    }
    setAdminEmail('');
    setAdminDashboardOpen(false);
    addToast('Logged Out', 'Admin session terminated.');
    if (window.location.hash === '#admin') {
      window.location.hash = '';
    }
  };

  // If Admin Dashboard is active, render executive portal
  if (adminDashboardOpen) {
    return (
      <div className="site-wrapper admin-active-wrapper">
        <Suspense fallback={<div className="container" style={{ padding: '120px 24px', minHeight: '60vh' }} />}>
          <AdminDashboard
            adminEmail={adminEmail || 'admin@vssalutech.com'}
            onLogout={handleLogout}
            onClose={() => {
              setAdminDashboardOpen(false);
              if (window.location.hash === '#admin') {
                window.location.hash = '';
              }
            }}
            onNotify={addToast}
          />
        </Suspense>
        <Toast toasts={toasts} onDismiss={dismissToast} />
      </div>
    );
  }

  return (
    <div className="site-wrapper">
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenBrochure={() => openRouteModal('brochure')}
        onOpenAdmin={handleOpenAdmin}
      />

      {/* Main Multi-Page Routed View */}
      <main id="main-content" tabIndex={-1}>
        <Suspense fallback={<div className="container" style={{ padding: '120px 24px', minHeight: '60vh' }} />}>
          {currentPage === 'home' && (
            <HomePage onNavigate={handleNavigate} />
          )}
          {currentPage === 'about' && (
            <AboutPage onNavigate={handleNavigate} />
          )}
          {currentPage === 'solutions' && (
            <SolutionsPage
              initialSection={targetSection}
              onNavigate={handleNavigate}
              onNotify={addToast}
            />
          )}
          {currentPage === 'sectors' && (
            <SectorsPage onNavigate={handleNavigate} />
          )}
          {currentPage === 'contact' && (
            <ContactPage
              selectedService={selectedService}
              estimatedRequirement={estimatedRequirement}
              onNotify={addToast}
            />
          )}
        </Suspense>
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenBrochure={() => openRouteModal('brochure')}
        onOpenPrivacy={() => openRouteModal('privacy')}
        onOpenTerms={() => openRouteModal('terms')}
        onOpenAdmin={handleOpenAdmin}
      />

      <Modals
        brochureOpen={brochureOpen}
        privacyOpen={privacyOpen}
        termsOpen={termsOpen}
        onCloseBrochure={closeRouteModal}
        onClosePrivacy={closeRouteModal}
        onCloseTerms={closeRouteModal}
      />

      {adminLoginOpen && (
        <Suspense fallback={null}>
          <AdminLogin
            onSuccess={handleAdminLoginSuccess}
            onClose={() => {
              setAdminLoginOpen(false);
              if (window.location.hash === '#admin-login' || window.location.hash === '#admin') {
                window.location.hash = '';
              }
            }}
          />
        </Suspense>
      )}

      <BackToTop />
      <Toast toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
};

export default App;
