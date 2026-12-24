import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SiteConfig } from '../types';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  config: SiteConfig;
  onQuoteClick: () => void;
  onPortfolioClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  config,
  onQuoteClick,
  onPortfolioClick,
}) => {
  const { hero } = config;

  return (
    <section
      id="top"
      className="relative overflow-hidden"
      style={{
        backgroundColor: 'var(--site-bg)',
        borderBottom: '1px solid var(--site-border)',
      }}
    >
      {/* Full-bleed architectural hero image subtly layered with monochrome dark scrim */}
      <div className="relative min-h-[76vh] md:min-h-[82vh] flex flex-col justify-end bg-black">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <SafeImage
            src={hero.imageUrl}
            alt={`${config.business.companyName} 메인 공간`}
            className="w-full h-full object-cover object-center grayscale contrast-[1.08] brightness-[0.72] opacity-40 scale-[1.02]"
            fallbackLabel={config.business.companyName}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 80% 70% at 70% 42%, rgba(0,0,0,0.22) 0%, rgba(0,0,0,0.72) 65%, rgba(0,0,0,0.95) 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(0,0,0,0.52) 0%, rgba(0,0,0,0.34) 48%, rgba(0,0,0,0.94) 100%)',
            }}
          />
        </div>

        {/* Hero Typography & CTAs */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 md:px-10 pt-28 pb-16 md:pb-24">
          <div className="max-w-3xl">
            <p className="text-xs md:text-sm tracking-[0.08em] text-neutral-300 mb-5 font-medium">
              {hero.kicker}
            </p>
            <h1
              className="font-semibold tracking-tight text-white whitespace-pre-line leading-[1.18]"
              style={{
                fontSize: 'clamp(2.2rem, 4.4vw, 4rem)',
                textWrap: 'balance',
              }}
            >
              {hero.headline}
            </h1>
            <p className="mt-6 text-base md:text-lg text-neutral-300 leading-relaxed max-w-2xl">
              {hero.subheadline}
            </p>

            <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={onQuoteClick}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 text-sm font-medium bg-white text-black hover:bg-neutral-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                style={{ borderRadius: 'var(--site-radius)' }}
              >
                <span>{hero.primaryCta}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              {config.portfolios.length > 0 && (
                <button
                  type="button"
                  onClick={onPortfolioClick}
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 text-sm font-medium text-white border border-white/30 hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  style={{ borderRadius: 'var(--site-radius)' }}
                >
                  <span>{hero.secondaryCta}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Full-width 4-column proof strip directly below hero */}
      <div
        className="w-full"
        style={{
          backgroundColor: 'var(--site-surface)',
          borderTop: '1px solid var(--site-border)',
        }}
      >
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 grid grid-cols-2 lg:grid-cols-4">
          {hero.stats.slice(0, 4).map((stat, idx) => (
            <div
              key={stat.label}
              className={`py-7 md:py-9 ${
                idx > 0 ? 'lg:pl-8' : ''
              } ${idx % 2 === 1 ? 'pl-6' : ''}`}
              style={{
                borderRight:
                  idx < 3 ? '1px solid var(--site-border)' : 'none',
              }}
            >
              <p
                className="text-2xl md:text-3xl font-semibold tracking-tight tabular-nums"
                style={{ color: 'var(--site-text)' }}
              >
                {stat.value}
              </p>
              <p
                className="mt-1.5 text-xs md:text-sm"
                style={{ color: 'var(--site-muted)' }}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
