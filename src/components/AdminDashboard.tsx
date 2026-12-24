import React, { useState } from 'react';
import {
  Camera,
  Palette,
  Search,
  ExternalLink,
  Menu,
  X,
  LogOut,
} from 'lucide-react';
import { AdminTab, QuoteRequest, SiteConfig } from '../types';
import { QuoteManagerTab } from './admin/QuoteManagerTab';
import { CustomizerTab } from './admin/CustomizerTab';
import { SeoSocialTab } from './admin/SeoSocialTab';

interface AdminDashboardProps {
  config: SiteConfig;
  quotes: QuoteRequest[];
  onUpdateConfig: (next: SiteConfig) => void;
  onResetDefaults: () => void;
  onUpdateQuote: (updated: QuoteRequest) => void;
  onDeleteQuote: (id: string) => void;
  onExitAdmin: () => void;
  onToast: (type: 'success' | 'error' | 'info', message: string) => void;
}

const MENU_ITEMS: Array<{
  id: AdminTab;
  label: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'quotes', label: '사진 견적 · 발송', subtitle: '접수 검토 및 공식 견적서', icon: Camera },
  { id: 'customizer', label: '디자인 · 콘텐츠 편집', subtitle: '컬러, 폰트, 텍스트 실시간', icon: Palette },
  { id: 'seo', label: 'SEO · 소셜 연동', subtitle: '검색 노출 및 상담 채널', icon: Search },
];

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  config,
  quotes,
  onUpdateConfig,
  onResetDefaults,
  onUpdateQuote,
  onDeleteQuote,
  onExitAdmin,
  onToast,
}) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('quotes');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const pendingCount = quotes.filter((q) => q.status === 'pending').length;
  const currentMenu = MENU_ITEMS.find((m) => m.id === activeTab)!;

  return (
    <div className="min-h-screen bg-black text-white flex flex-col lg:flex-row">
      {/* Mobile Header */}
      <div className="no-print lg:hidden sticky top-0 z-40 h-14 px-4 bg-neutral-950 border-b border-white/15 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="관리자 메뉴 열기"
            className="p-1.5 text-white cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <span className="text-sm font-semibold">{config.business.companyName} 관리자</span>
        </div>
        <button
          type="button"
          onClick={onExitAdmin}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs border border-white/25 text-white cursor-pointer"
        >
          <ExternalLink className="w-3 h-3" />
          <span>사이트 보기</span>
        </button>
      </div>

      {/* Left Sidebar */}
      <aside
        className={`no-print ${
          mobileMenuOpen ? 'flex' : 'hidden'
        } lg:flex flex-col w-full lg:w-[270px] shrink-0 bg-neutral-950 border-b lg:border-b-0 lg:border-r border-white/15 lg:min-h-screen lg:sticky lg:top-0 lg:h-screen justify-between`}
      >
        <div>
          <div className="hidden lg:block px-6 py-7 border-b border-white/10">
            <p className="text-[11px] tracking-[0.12em] text-neutral-500 mb-1.5">ADMIN STUDIO</p>
            <h1 className="text-lg font-semibold tracking-tight text-white">
              {config.business.companyName}
            </h1>
          </div>

          <nav className="p-3 space-y-1">
            {MENU_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full text-left flex items-start gap-3 px-3.5 py-3 transition-colors cursor-pointer ${
                    active ? 'bg-white text-black' : 'text-neutral-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4 mt-0.5 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold truncate">{item.label}</span>
                      {item.id === 'quotes' && pendingCount > 0 && (
                        <span
                          className={`text-[11px] font-mono tabular-nums ${
                            active ? 'text-black' : 'text-white'
                          }`}
                        >
                          {pendingCount}
                        </span>
                      )}
                    </div>
                    <p className={`text-[11px] mt-0.5 truncate ${active ? 'text-neutral-600' : 'text-neutral-500'}`}>
                      {item.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-white/10 space-y-2">
          <button
            type="button"
            onClick={onExitAdmin}
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-medium bg-white text-black hover:bg-neutral-200 transition-colors cursor-pointer"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>공식 웹사이트로 돌아가기</span>
          </button>
          <button
            type="button"
            onClick={onExitAdmin}
            className="w-full inline-flex items-center justify-center gap-2 py-2 px-4 text-xs text-neutral-400 hover:text-white transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>관리자 모드 종료</span>
          </button>
        </div>
      </aside>

      {/* Main Content Viewport */}
      <main className="flex-1 min-w-0">
        <div className="no-print px-5 md:px-8 py-6 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-black">
          <div>
            <p className="text-xs text-neutral-500 mb-1">
              관리자 / {currentMenu.label}
            </p>
            <h2 className="text-xl md:text-2xl font-semibold tracking-tight text-white">
              {currentMenu.label}
            </h2>
          </div>
          <p className="text-xs text-neutral-500">
            모든 변경 사항은 브라우저에 자동 저장됩니다.
          </p>
        </div>

        <div className="p-5 md:p-8">
          {activeTab === 'quotes' && (
            <QuoteManagerTab
              quotes={quotes}
              config={config}
              onUpdateQuote={onUpdateQuote}
              onDeleteQuote={onDeleteQuote}
              onToast={onToast}
            />
          )}
          {activeTab === 'customizer' && (
            <CustomizerTab
              config={config}
              onUpdateConfig={onUpdateConfig}
              onResetDefaults={onResetDefaults}
              onToast={onToast}
            />
          )}
          {activeTab === 'seo' && (
            <SeoSocialTab
              config={config}
              onUpdateConfig={onUpdateConfig}
              onToast={onToast}
            />
          )}
        </div>
      </main>
    </div>
  );
};
