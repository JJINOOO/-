import React, { useState } from 'react';
import { Camera, Phone, MessageCircle, X, Plus } from 'lucide-react';
import { SiteConfig } from '../types';

interface FloatingQuickActionsProps {
  config: SiteConfig;
  onQuickQuote: () => void;
}

export const FloatingQuickActions: React.FC<FloatingQuickActionsProps> = ({
  config,
  onQuickQuote,
}) => {
  const [open, setOpen] = useState(false);
  const { social } = config;

  return (
    <div className="no-print fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
      {open && (
        <div
          className="flex flex-col gap-2 w-48 p-2 animate-fade-in shadow-2xl"
          style={{
            backgroundColor: 'var(--site-surface)',
            border: '1px solid var(--site-border)',
            borderRadius: 'var(--site-radius)',
          }}
        >
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              onQuickQuote();
            }}
            className="flex items-center gap-2.5 px-3 py-2.5 text-xs font-medium text-left transition-opacity hover:opacity-85 cursor-pointer"
            style={{
              backgroundColor: 'var(--site-accent)',
              color: 'var(--site-accent-fg)',
              borderRadius: 'var(--site-radius)',
            }}
          >
            <Camera className="w-4 h-4 shrink-0" />
            <span>사진 1분 견적</span>
          </button>

          {social.kakao.enabled && (
            <a
              href={social.kakao.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 px-3 py-2.5 text-xs font-medium transition-opacity hover:opacity-75"
              style={{
                color: 'var(--site-text)',
                border: '1px solid var(--site-border)',
                borderRadius: 'var(--site-radius)',
              }}
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>카카오톡 상담</span>
            </a>
          )}

          {social.phone.enabled && (
            <a
              href={social.phone.url || `tel:${social.phone.label.replace(/[^0-9]/g, '')}`}
              className="flex items-center gap-2.5 px-3 py-2.5 text-xs font-medium tabular-nums transition-opacity hover:opacity-75"
              style={{
                color: 'var(--site-text)',
                border: '1px solid var(--site-border)',
                borderRadius: 'var(--site-radius)',
              }}
            >
              <Phone className="w-4 h-4 shrink-0" />
              <span>{social.phone.label}</span>
            </a>
          )}
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? '빠른 상담 메뉴 닫기' : '빠른 상담 메뉴 열기'}
        className="inline-flex items-center gap-2 h-12 px-4 shadow-2xl transition-transform hover:scale-[1.03] cursor-pointer"
        style={{
          backgroundColor: 'var(--site-accent)',
          color: 'var(--site-accent-fg)',
          borderRadius: 'var(--site-radius)',
        }}
      >
        {open ? (
          <X className="w-4 h-4" />
        ) : (
          <>
            <Plus className="w-4 h-4" />
            <span className="text-xs font-medium whitespace-nowrap">빠른 상담</span>
          </>
        )}
      </button>
    </div>
  );
};
