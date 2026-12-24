import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SiteConfig } from '../types';

interface HeaderProps {
  config: SiteConfig;
  onNavigate: (sectionId: string) => void;
  onOpenAdmin: () => void;
}

const NAV_ITEMS = [
  { id: 'services', label: '서비스 소개' },
  { id: 'quote', label: '간편 사진 견적' },
];

export const Header: React.FC<HeaderProps> = ({ config, onNavigate, onOpenAdmin }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className="no-print sticky top-0 z-40 backdrop-blur-md transition-colors duration-200"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--site-bg) 88%, transparent)',
        borderBottom: '1px solid var(--site-border)',
      }}
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 h-16 md:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('top')}
          className="text-lg md:text-xl font-semibold tracking-tight whitespace-nowrap shrink-0 cursor-pointer"
          style={{ color: 'var(--site-text)' }}
        >
          {config.business.companyName}
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className="text-sm font-normal whitespace-nowrap shrink-0 transition-opacity hover:opacity-100 opacity-75 cursor-pointer py-1 border-b border-transparent hover:border-current"
              style={{ color: 'var(--site-text)' }}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Single primary action (Admin Mode) + Mobile Menu Button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenAdmin}
            className="hidden md:inline-flex items-center justify-center px-4 py-2 text-xs font-medium tracking-wide whitespace-nowrap shrink-0 transition-opacity hover:opacity-85 cursor-pointer"
            style={{
              backgroundColor: 'var(--site-accent)',
              color: 'var(--site-accent-fg)',
              borderRadius: 'var(--site-radius)',
            }}
          >
            관리자 모드
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? '메뉴 닫기' : '메뉴 열기'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 cursor-pointer"
            style={{ color: 'var(--site-text)' }}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="md:hidden px-5 pt-2 pb-6 animate-fade-in"
          style={{
            backgroundColor: 'var(--site-surface)',
            borderTop: '1px solid var(--site-border)',
          }}
        >
          <nav className="flex flex-col">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className="text-left py-3.5 text-base font-medium cursor-pointer"
                style={{
                  color: 'var(--site-text)',
                  borderBottom: '1px solid var(--site-border)',
                }}
              >
                {item.label}
              </button>
            ))}
          </nav>
          <div className="pt-5 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigate('quote');
              }}
              className="w-full py-3 text-sm font-medium cursor-pointer"
              style={{
                backgroundColor: 'var(--site-accent)',
                color: 'var(--site-accent-fg)',
                borderRadius: 'var(--site-radius)',
              }}
            >
              사진으로 1분 견적받기
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenAdmin();
              }}
              className="w-full py-3 text-sm font-medium cursor-pointer"
              style={{
                backgroundColor: 'transparent',
                color: 'var(--site-text)',
                border: '1px solid var(--site-border)',
                borderRadius: 'var(--site-radius)',
              }}
            >
              관리자 모드 진입
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
