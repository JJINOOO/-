import React from 'react';
import { Phone } from 'lucide-react';
import { SiteConfig } from '../types';

interface FooterProps {
  config: SiteConfig;
}

export const Footer: React.FC<FooterProps> = ({ config }) => {
  const { business, social } = config;

  return (
    <footer
      className="no-print py-16 md:py-20"
      style={{
        backgroundColor: 'var(--site-bg)',
        borderTop: '1px solid var(--site-border)',
      }}
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10">
        <div
          className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14"
          style={{ borderBottom: '1px solid var(--site-border)' }}
        >
          {/* Brand Column */}
          <div className="md:col-span-6">
            <h2 className="text-xl font-semibold tracking-tight mb-3" style={{ color: 'var(--site-text)' }}>
              {business.companyName}
            </h2>
            <p className="text-sm leading-relaxed mb-6 max-w-sm" style={{ color: 'var(--site-muted)' }}>
              {business.slogan}
            </p>
            {social.phone.enabled && (
              <a
                href={social.phone.url || `tel:${social.phone.label.replace(/[^0-9]/g, '')}`}
                className="inline-flex items-center gap-2.5 text-2xl font-semibold tracking-tight tabular-nums hover:opacity-80 transition-opacity"
                style={{ color: 'var(--site-text)' }}
              >
                <Phone className="w-5 h-5" />
                <span>{social.phone.label}</span>
              </a>
            )}
            <p className="text-xs mt-2.5" style={{ color: 'var(--site-muted)' }}>
              {business.hours}
            </p>
          </div>

          {/* Business Info */}
          <div className="md:col-span-6 md:justify-self-end">
            <h3 className="text-xs font-medium tracking-[0.06em] mb-4" style={{ color: 'var(--site-muted)' }}>
              사업자 정보
            </h3>
            <dl className="space-y-1.5 text-xs leading-relaxed" style={{ color: 'var(--site-muted)' }}>
              <div>
                대표자: {business.representative} · 사업자등록번호:{' '}
                <span className="tabular-nums">{business.businessNumber}</span>
              </div>
              <div>주소: {business.address}</div>
              <div>출동 지역: {business.serviceAreas}</div>
              <div>이메일: {business.email}</div>
            </dl>
          </div>
        </div>

        <div
          className="pt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
          style={{ color: 'var(--site-muted)' }}
        >
          <p>© {new Date().getFullYear()} {business.companyName}. All rights reserved.</p>
          <p>정밀 누수탐지 · 하수구 막힘 · 배관공사 · 위생설비</p>
        </div>
      </div>
    </footer>
  );
};
