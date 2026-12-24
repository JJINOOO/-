import React, { useState } from 'react';
import { X, ArrowLeftRight } from 'lucide-react';
import { PortfolioItem, ReviewItem } from '../types';
import { SafeImage } from './SafeImage';

interface PortfolioSectionProps {
  portfolios: PortfolioItem[];
  reviews: ReviewItem[];
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  portfolios,
  reviews,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('전체');
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const [viewModeMap, setViewModeMap] = useState<Record<string, 'before' | 'after'>>({});

  const categories = ['전체', ...Array.from(new Set(portfolios.map((p) => p.category)))];

  const filtered =
    activeCategory === '전체'
      ? portfolios
      : portfolios.filter((p) => p.category === activeCategory);

  const toggleView = (id: string, mode: 'before' | 'after', e: React.MouseEvent) => {
    e.stopPropagation();
    setViewModeMap((prev) => ({ ...prev, [id]: mode }));
  };

  if (portfolios.length === 0 && reviews.length === 0) {
    return null;
  }

  return (
    <section
      id="portfolio"
      className="py-24 md:py-32"
      style={{
        backgroundColor: 'var(--site-surface)',
        borderBottom: '1px solid var(--site-border)',
      }}
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10">
        {portfolios.length > 0 && (
          <>
            {/* Header + Interactive Filter Controls */}
            <div
              className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 mb-12"
              style={{ borderBottom: '1px solid var(--site-border)' }}
            >
              <div>
                <p
                  className="text-xs tracking-[0.08em] mb-3"
                  style={{ color: 'var(--site-muted)' }}
                >
                  시공사례 아카이브
                </p>
                <h2
                  className="text-2xl md:text-4xl font-semibold tracking-tight"
                  style={{ color: 'var(--site-text)' }}
                >
                  진단 전과 복구 후의 기록
                </h2>
              </div>

              <div
                className="flex items-center gap-1 p-1 overflow-x-auto"
                style={{
                  backgroundColor: 'var(--site-surface-alt)',
                  border: '1px solid var(--site-border)',
                  borderRadius: 'var(--site-radius)',
                }}
              >
                {categories.map((cat) => {
                  const active = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCategory(cat)}
                      className="px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                      style={{
                        backgroundColor: active ? 'var(--site-accent)' : 'transparent',
                        color: active ? 'var(--site-accent-fg)' : 'var(--site-muted)',
                        borderRadius: 'var(--site-radius)',
                      }}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Portfolio Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filtered.map((item) => {
                const currentMode = viewModeMap[item.id] || 'after';
                const displayImg = currentMode === 'before' ? item.beforeImageUrl : item.afterImageUrl;

                return (
                  <article
                    key={item.id}
                    onClick={() => setSelectedItem(item)}
                    className="group cursor-pointer flex flex-col"
                    style={{
                      backgroundColor: 'var(--site-bg)',
                      border: '1px solid var(--site-border)',
                      borderRadius: 'var(--site-radius)',
                    }}
                  >
                    {/* Image with interactive Before / After switch */}
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <SafeImage
                        src={displayImg}
                        alt={`${item.title} ${currentMode === 'before' ? '시공 전' : '시공 후'}`}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                        fallbackLabel={item.title}
                      />
                      <div
                        className="absolute bottom-3 left-3 flex items-center p-0.5 bg-black/80 backdrop-blur-sm border border-white/20"
                        style={{ borderRadius: 'var(--site-radius)' }}
                      >
                        <button
                          type="button"
                          onClick={(e) => toggleView(item.id, 'before', e)}
                          className={`px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                            currentMode === 'before' ? 'bg-white text-black' : 'text-neutral-300 hover:text-white'
                          }`}
                          style={{ borderRadius: 'var(--site-radius)' }}
                        >
                          진단 전
                        </button>
                        <button
                          type="button"
                          onClick={(e) => toggleView(item.id, 'after', e)}
                          className={`px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                            currentMode === 'after' ? 'bg-white text-black' : 'text-neutral-300 hover:text-white'
                          }`}
                          style={{ borderRadius: 'var(--site-radius)' }}
                        >
                          복구 후
                        </button>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 md:p-7 flex flex-col flex-1">
                      <div
                        className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs mb-2.5"
                        style={{ color: 'var(--site-muted)' }}
                      >
                        <span>{item.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.location}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{item.date}</span>
                      </div>

                      <h3
                        className="text-lg md:text-xl font-semibold tracking-tight mb-3"
                        style={{ color: 'var(--site-text)' }}
                      >
                        {item.title}
                      </h3>

                      <p
                        className="text-sm leading-relaxed mb-5"
                        style={{ color: 'var(--site-muted)' }}
                      >
                        {item.summary}
                      </p>

                      <div
                        className="mt-auto pt-4 flex items-center justify-between gap-4 text-xs"
                        style={{ borderTop: '1px solid var(--site-border)' }}
                      >
                        <span className="font-medium" style={{ color: 'var(--site-text)' }}>
                          {item.outcomeMetric}
                        </span>
                        <span style={{ color: 'var(--site-muted)' }} className="whitespace-nowrap shrink-0">
                          {item.duration}
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </>
        )}

        {/* Attributable Customer Reviews */}
        {reviews.length > 0 && (
          <div
            className={portfolios.length > 0 ? 'mt-24 pt-16' : ''}
            style={portfolios.length > 0 ? { borderTop: '1px solid var(--site-border)' } : undefined}
          >
          <div className="mb-10">
            <p
              className="text-xs tracking-[0.08em] mb-2"
              style={{ color: 'var(--site-muted)' }}
            >
              고객 후기
            </p>
            <h3
              className="text-xl md:text-2xl font-semibold tracking-tight"
              style={{ color: 'var(--site-text)' }}
            >
              시공을 경험한 고객들의 기록
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((review) => (
              <blockquote
                key={review.id}
                className="flex flex-col justify-between p-6 md:p-7"
                style={{
                  backgroundColor: 'var(--site-bg)',
                  border: '1px solid var(--site-border)',
                  borderRadius: 'var(--site-radius)',
                }}
              >
                <p
                  className="text-sm md:text-[15px] leading-relaxed mb-6"
                  style={{ color: 'var(--site-text)' }}
                >
                  “{review.content}”
                </p>
                <footer
                  className="pt-4 text-xs flex flex-wrap items-center gap-x-2 gap-y-1"
                  style={{
                    color: 'var(--site-muted)',
                    borderTop: '1px solid var(--site-border)',
                  }}
                >
                  <span className="font-semibold" style={{ color: 'var(--site-text)' }}>
                    {review.author} 고객님
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{review.location}</span>
                  <span aria-hidden="true">·</span>
                  <span>{review.service}</span>
                </footer>
              </blockquote>
            ))}
          </div>
          </div>
        )}
      </div>

      {/* Portfolio Detail Modal (Side-by-side Before & After) */}
      {selectedItem && (
        <div
          className="no-print fixed inset-0 z-[90] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="w-full max-w-4xl max-h-[90vh] overflow-y-auto p-6 md:p-8 animate-fade-in"
            style={{
              backgroundColor: 'var(--site-surface)',
              border: '1px solid var(--site-border)',
              borderRadius: 'var(--site-radius)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-6 mb-6" style={{ borderBottom: '1px solid var(--site-border)' }}>
              <div>
                <div className="text-xs mb-2 flex items-center gap-2" style={{ color: 'var(--site-muted)' }}>
                  <span>{selectedItem.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedItem.location}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{selectedItem.date}</span>
                </div>
                <h3 className="text-xl md:text-2xl font-semibold" style={{ color: 'var(--site-text)' }}>
                  {selectedItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="상세 창 닫기"
                className="p-2 cursor-pointer opacity-75 hover:opacity-100"
                style={{ color: 'var(--site-text)' }}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium mb-2.5" style={{ color: 'var(--site-muted)' }}>
                  <ArrowLeftRight className="w-3.5 h-3.5" />
                  <span>진단 전 (Before)</span>
                </div>
                <div className="aspect-[4/3] overflow-hidden mb-3" style={{ border: '1px solid var(--site-border)', borderRadius: 'var(--site-radius)' }}>
                  <SafeImage
                    src={selectedItem.beforeImageUrl}
                    alt={`${selectedItem.title} 진단 전`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-xs md:text-sm leading-relaxed" style={{ color: 'var(--site-muted)' }}>
                  {selectedItem.beforeNote}
                </p>
              </div>
              <div>
                <div className="flex items-center gap-2 text-xs font-medium mb-2.5" style={{ color: 'var(--site-text)' }}>
                  <ArrowLeftRight className="w-3.5 h-3.5" />
                  <span>복구 후 (After)</span>
                </div>
                <div className="aspect-[4/3] overflow-hidden mb-3" style={{ border: '1px solid var(--site-border)', borderRadius: 'var(--site-radius)' }}>
                  <SafeImage
                    src={selectedItem.afterImageUrl}
                    alt={`${selectedItem.title} 복구 후`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-xs md:text-sm leading-relaxed" style={{ color: 'var(--site-text)' }}>
                  {selectedItem.afterNote}
                </p>
              </div>
            </div>

            <div className="pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4" style={{ borderTop: '1px solid var(--site-border)' }}>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--site-muted)' }}>
                {selectedItem.summary}
              </p>
              <div className="text-right shrink-0">
                <p className="text-xs" style={{ color: 'var(--site-muted)' }}>{selectedItem.duration}</p>
                <p className="text-sm font-semibold mt-0.5" style={{ color: 'var(--site-text)' }}>{selectedItem.outcomeMetric}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
