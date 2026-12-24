import { useCallback, useEffect, useState } from 'react';
import { DEFAULT_QUOTES, DEFAULT_SITE_CONFIG, FONT_STACKS, RADIUS_VALUES } from './data/defaults';
import { QuoteRequest, SiteConfig } from './types';
import {
  clearSiteStorage,
  generateNextQuoteCode,
  loadQuotes,
  loadSiteConfig,
  saveQuotes,
  saveSiteConfig,
} from './utils/storage';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { QuoteFormSection } from './components/QuoteFormSection';
import { Footer } from './components/Footer';
import { FloatingQuickActions } from './components/FloatingQuickActions';
import { AdminLoginModal } from './components/AdminLoginModal';
import { AdminDashboard } from './components/AdminDashboard';
import { ToastContainer, ToastMessage } from './components/Toast';

function upsertMetaTag(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(selector) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attribute, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export default function App() {
  const [siteConfig, setSiteConfig] = useState<SiteConfig>(() => loadSiteConfig(DEFAULT_SITE_CONFIG));
  const [quotes, setQuotes] = useState<QuoteRequest[]>(() => loadQuotes(DEFAULT_QUOTES));
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [preselectedService, setPreselectedService] = useState('');
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const pushToast = useCallback((type: ToastMessage['type'], message: string) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-2), { id, type, message }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Persist SiteConfig & Quotes to LocalStorage
  useEffect(() => {
    const ok = saveSiteConfig(siteConfig);
    if (!ok) {
      pushToast('error', '브라우저 저장 공간이 부족하여 일부 변경사항을 저장하지 못했습니다.');
    }
  }, [siteConfig, pushToast]);

  useEffect(() => {
    const ok = saveQuotes(quotes);
    if (!ok) {
      pushToast('error', '사진 용량이 커서 저장에 실패했습니다. 사진 수를 줄여 주세요.');
    }
  }, [quotes, pushToast]);

  // Apply live Theme CSS Variables to :root
  useEffect(() => {
    const root = document.documentElement;
    const { theme } = siteConfig;
    const fontCss = FONT_STACKS[theme.fontFamily]?.css || FONT_STACKS.pretendard.css;
    const radiusCss = RADIUS_VALUES[theme.radiusPreset]?.css || '0px';

    root.style.setProperty('--site-bg', theme.background);
    root.style.setProperty('--site-surface', theme.surface);
    root.style.setProperty('--site-surface-alt', theme.surfaceAlt);
    root.style.setProperty('--site-text', theme.text);
    root.style.setProperty('--site-muted', theme.muted);
    root.style.setProperty('--site-border', theme.border);
    root.style.setProperty('--site-accent', theme.accent);
    root.style.setProperty('--site-accent-fg', theme.accentForeground);
    root.style.setProperty('--site-font', fontCss);
    root.style.setProperty('--site-radius', radiusCss);
    root.style.fontSize = `${Math.round(16 * (theme.fontScale || 1))}px`;
  }, [siteConfig.theme]);

  // Sync dynamic SEO meta tags into <head>
  useEffect(() => {
    const { seo } = siteConfig;
    if (seo.title) {
      document.title = seo.title;
      upsertMetaTag('meta[property="og:title"]', 'property', 'og:title', seo.title);
      upsertMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', seo.title);
    }
    if (seo.description) {
      upsertMetaTag('meta[name="description"]', 'name', 'description', seo.description);
      upsertMetaTag('meta[property="og:description"]', 'property', 'og:description', seo.description);
      upsertMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', seo.description);
    }
    if (seo.keywords) {
      upsertMetaTag('meta[name="keywords"]', 'name', 'keywords', seo.keywords);
    }
    if (seo.ogImage) {
      upsertMetaTag('meta[property="og:image"]', 'property', 'og:image', seo.ogImage);
    }
  }, [siteConfig.seo]);

  const scrollToSection = useCallback((id: string) => {
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectServiceForQuote = useCallback(
    (serviceTitle: string) => {
      setPreselectedService(serviceTitle);
      scrollToSection('quote');
    },
    [scrollToSection]
  );

  const handleSubmitQuote = useCallback(
    (payload: Omit<QuoteRequest, 'id' | 'code' | 'createdAt' | 'status'>): QuoteRequest => {
      const created: QuoteRequest = {
        ...payload,
        id: `q-${Date.now()}`,
        code: generateNextQuoteCode(quotes),
        createdAt: new Date().toISOString(),
        status: 'pending',
      };
      setQuotes((prev) => [created, ...prev]);
      return created;
    },
    [quotes]
  );

  const handleUpdateQuote = useCallback((updated: QuoteRequest) => {
    setQuotes((prev) => prev.map((q) => (q.id === updated.id ? updated : q)));
  }, []);

  const handleDeleteQuote = useCallback((id: string) => {
    setQuotes((prev) => prev.filter((q) => q.id !== id));
  }, []);

  const handleResetDefaults = useCallback(() => {
    clearSiteStorage();
    setSiteConfig(DEFAULT_SITE_CONFIG);
    setQuotes(DEFAULT_QUOTES);
    pushToast('info', '모든 디자인 설정과 샘플 데이터가 기본 상태로 초기화되었습니다.');
  }, [pushToast]);

  return (
    <>
      {isAdminMode ? (
        <AdminDashboard
          config={siteConfig}
          quotes={quotes}
          onUpdateConfig={setSiteConfig}
          onResetDefaults={handleResetDefaults}
          onUpdateQuote={handleUpdateQuote}
          onDeleteQuote={handleDeleteQuote}
          onExitAdmin={() => setIsAdminMode(false)}
          onToast={pushToast}
        />
      ) : (
        <div
          className="min-h-screen transition-colors duration-200"
          style={{
            backgroundColor: 'var(--site-bg)',
            color: 'var(--site-text)',
            fontFamily: 'var(--site-font)',
          }}
        >
          <Header
            config={siteConfig}
            onNavigate={scrollToSection}
            onOpenAdmin={() => setShowAdminLogin(true)}
          />

          <main>
            <HeroSection
              config={siteConfig}
              onQuoteClick={() => scrollToSection('quote')}
              onPortfolioClick={() => scrollToSection('portfolio')}
            />
            <ServicesSection
              services={siteConfig.services}
              onSelectServiceForQuote={handleSelectServiceForQuote}
            />
            <PortfolioSection
              portfolios={siteConfig.portfolios}
              reviews={siteConfig.reviews}
            />
            <QuoteFormSection
              services={siteConfig.services}
              preselectedService={preselectedService}
              formspreeUrl={siteConfig.formspreeUrl || ''}
              onSubmitQuote={handleSubmitQuote}
              onToast={pushToast}
            />
          </main>

          <Footer config={siteConfig} />

          <FloatingQuickActions
            config={siteConfig}
            onQuickQuote={() => scrollToSection('quote')}
          />

          {showAdminLogin && (
            <AdminLoginModal
              companyName={siteConfig.business.companyName}
              onClose={() => setShowAdminLogin(false)}
              onLoginSuccess={() => {
                setShowAdminLogin(false);
                setIsAdminMode(true);
                window.scrollTo({ top: 0 });
                pushToast('success', '관리자 대시보드에 접속했습니다.');
              }}
            />
          )}
        </div>
      )}

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </>
  );
}
