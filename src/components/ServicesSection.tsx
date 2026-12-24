import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ServiceItem } from '../types';

interface ServicesSectionProps {
  services: ServiceItem[];
  onSelectServiceForQuote: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  services,
  onSelectServiceForQuote,
}) => {
  return (
    <section
      id="services"
      className="py-24 md:py-32"
      style={{
        backgroundColor: 'var(--site-bg)',
        borderBottom: '1px solid var(--site-border)',
      }}
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10">
        {/* Section Heading */}
        <div
          className="pb-8 mb-12"
          style={{ borderBottom: '1px solid var(--site-border)' }}
        >
          <h2
            className="text-xl md:text-2xl font-semibold tracking-[0.12em]"
            style={{ color: 'var(--site-text)' }}
          >
            SERVICE CATEGORY
          </h2>
        </div>

        {/* Text-Only 2x2 Architectural Grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-2"
          style={{
            borderTop: '1px solid var(--site-border)',
            borderLeft: '1px solid var(--site-border)',
          }}
        >
          {services.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col p-7 md:p-10 transition-colors duration-200"
              style={{
                backgroundColor: 'var(--site-bg)',
                borderRight: '1px solid var(--site-border)',
                borderBottom: '1px solid var(--site-border)',
              }}
            >
              <div className="flex items-baseline gap-3.5 mb-3">
                <span
                  className="text-sm font-mono tabular-nums"
                  style={{ color: 'var(--site-muted)' }}
                >
                  {service.number}.
                </span>
                <h3
                  className="text-xl md:text-2xl font-semibold tracking-tight"
                  style={{ color: 'var(--site-text)' }}
                >
                  {service.title}
                </h3>
              </div>

              <p
                className="text-sm mb-4 font-medium"
                style={{ color: 'var(--site-muted)' }}
              >
                {service.subtitle}
              </p>

              <p
                className="text-sm md:text-[15px] leading-relaxed mb-8"
                style={{ color: 'var(--site-muted)' }}
              >
                {service.description}
              </p>

              {/* Unboxed methods list separated by dot separators */}
              <div
                className="mt-auto flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs mb-6 pt-5"
                style={{
                  color: 'var(--site-muted)',
                  borderTop: '1px solid var(--site-border)',
                }}
              >
                {service.methods.map((method, idx) => (
                  <React.Fragment key={method}>
                    {idx > 0 && <span aria-hidden="true">·</span>}
                    <span>{method}</span>
                  </React.Fragment>
                ))}
              </div>

              <div className="flex items-center justify-end gap-4 pt-1">
                <button
                  type="button"
                  onClick={() => onSelectServiceForQuote(service.title)}
                  className="inline-flex items-center gap-1.5 text-xs md:text-sm font-medium whitespace-nowrap shrink-0 transition-opacity hover:opacity-70 cursor-pointer pb-0.5"
                  style={{
                    color: 'var(--site-text)',
                    borderBottom: '1px solid var(--site-border)',
                  }}
                >
                  <span>이 분야 견적 문의</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
