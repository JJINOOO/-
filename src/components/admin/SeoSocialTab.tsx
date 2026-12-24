import React from 'react';
import { Phone, MessageCircle, ExternalLink, Instagram, Youtube } from 'lucide-react';
import { SiteConfig, SocialConfig } from '../../types';
import { SafeImage } from '../SafeImage';

interface SeoSocialTabProps {
  config: SiteConfig;
  onUpdateConfig: (next: SiteConfig) => void;
  onToast: (type: 'success' | 'error' | 'info', message: string) => void;
}

export const SeoSocialTab: React.FC<SeoSocialTabProps> = ({
  config,
  onUpdateConfig,
  onToast,
}) => {
  const { seo, social } = config;
  const currentUrl =
    typeof window !== 'undefined' ? `${window.location.origin}${window.location.pathname}` : 'https://hanhae-water.kr';

  const updateSocial = (key: keyof SocialConfig, patch: Partial<SocialConfig[keyof SocialConfig]>) => {
    onUpdateConfig({
      ...config,
      social: {
        ...social,
        [key]: { ...social[key], ...patch },
      },
    });
  };

  const socialRows: Array<{
    key: keyof SocialConfig;
    title: string;
    icon: React.ComponentType<{ className?: string }>;
    urlPlaceholder: string;
    labelPlaceholder: string;
  }> = [
    {
      key: 'phone',
      title: '직통 대표전화',
      icon: Phone,
      urlPlaceholder: 'tel:01040858941',
      labelPlaceholder: '010-4085-8941',
    },
    {
      key: 'kakao',
      title: '카카오톡 채널 / 오픈채팅',
      icon: MessageCircle,
      urlPlaceholder: 'https://pf.kakao.com/...',
      labelPlaceholder: '카카오톡 채널 상담',
    },
    {
      key: 'naverBlog',
      title: '네이버 블로그',
      icon: ExternalLink,
      urlPlaceholder: 'https://blog.naver.com/...',
      labelPlaceholder: '네이버 블로그',
    },
    {
      key: 'instagram',
      title: '인스타그램',
      icon: Instagram,
      urlPlaceholder: 'https://instagram.com/...',
      labelPlaceholder: '인스타그램',
    },
    {
      key: 'youtube',
      title: '유튜브',
      icon: Youtube,
      urlPlaceholder: 'https://youtube.com/...',
      labelPlaceholder: '유튜브',
    },
  ];

  return (
    <div className="space-y-8">
      {/* SEO Editor + Live Search Previews */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 border border-white/15 bg-neutral-950 p-6 space-y-4">
          <div className="pb-3 border-b border-white/10">
            <h3 className="text-sm font-semibold text-white">SEO 검색 최적화 설정</h3>
            <p className="text-xs text-neutral-400 mt-1">
              수정 내용은 문서의 &lt;title&gt;, 메타 태그, Open Graph 태그에 즉시 반영됩니다.
            </p>
          </div>

          <div>
            <div className="flex justify-between text-[11px] mb-1">
              <label className="text-neutral-300">페이지 제목 (Title Tag)</label>
              <span className="tabular-nums text-neutral-500">{seo.title.length}자</span>
            </div>
            <input
              type="text"
              value={seo.title}
              onChange={(e) => onUpdateConfig({ ...config, seo: { ...seo, title: e.target.value } })}
              className="w-full px-3 py-2.5 text-xs bg-black border border-white/15 text-white focus:border-white focus:outline-none"
            />
          </div>

          <div>
            <div className="flex justify-between text-[11px] mb-1">
              <label className="text-neutral-300">메타 설명 (Meta Description)</label>
              <span className="tabular-nums text-neutral-500">{seo.description.length}자</span>
            </div>
            <textarea
              rows={3}
              value={seo.description}
              onChange={(e) =>
                onUpdateConfig({ ...config, seo: { ...seo, description: e.target.value } })
              }
              className="w-full px-3 py-2.5 text-xs bg-black border border-white/15 text-white leading-relaxed focus:border-white focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] text-neutral-300 mb-1">핵심 키워드 (쉼표로 구분)</label>
            <input
              type="text"
              value={seo.keywords}
              onChange={(e) =>
                onUpdateConfig({ ...config, seo: { ...seo, keywords: e.target.value } })
              }
              className="w-full px-3 py-2.5 text-xs bg-black border border-white/15 text-white focus:border-white focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] text-neutral-300 mb-1">OG 공유 이미지 URL</label>
            <input
              type="text"
              value={seo.ogImage}
              onChange={(e) =>
                onUpdateConfig({ ...config, seo: { ...seo, ogImage: e.target.value } })
              }
              className="w-full px-3 py-2.5 text-xs bg-black border border-white/15 text-neutral-300 focus:border-white focus:outline-none"
            />
          </div>

          <button
            type="button"
            onClick={() => onToast('success', 'SEO 메타 태그가 브라우저 <head>에 즉시 반영되었습니다.')}
            className="px-4 py-2 text-xs font-medium bg-white text-black hover:bg-neutral-200 cursor-pointer"
          >
            메타 태그 적용 확인
          </button>
        </div>

        {/* Live Google & Naver Search Previews */}
        <div className="lg:col-span-6 space-y-5">
          {/* Google Preview */}
          <div className="border border-white/15 bg-white text-neutral-900 p-5">
            <p className="text-[11px] font-semibold text-neutral-500 mb-3">Google 검색 결과 미리보기</p>
            <p className="text-xs text-neutral-600 truncate mb-0.5">{currentUrl}</p>
            <p className="text-lg font-medium text-[#1a0dab] leading-snug line-clamp-1 mb-1">
              {seo.title || config.business.companyName}
            </p>
            <p className="text-xs text-neutral-700 leading-relaxed line-clamp-2">
              {seo.description}
            </p>
          </div>

          {/* Naver Preview */}
          <div className="border border-white/15 bg-white text-neutral-900 p-5">
            <p className="text-[11px] font-semibold text-neutral-500 mb-3">NAVER 검색 결과 미리보기</p>
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-neutral-800 mb-1">
                  {config.business.companyName}
                </p>
                <p className="text-base font-semibold text-[#00c73c] leading-snug line-clamp-1 mb-1">
                  {seo.title || config.business.companyName}
                </p>
                <p className="text-xs text-neutral-600 leading-relaxed line-clamp-2">
                  {seo.description}
                </p>
              </div>
              <div className="w-20 h-20 shrink-0 overflow-hidden border border-neutral-200 bg-neutral-100">
                <SafeImage src={seo.ogImage} alt="OG 미리보기" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Social Media & Direct Contact Channels */}
      <div className="border border-white/15 bg-neutral-950 p-6">
        <div className="pb-4 mb-5 border-b border-white/10">
          <h3 className="text-sm font-semibold text-white">소셜 미디어 · 상담 채널 연동</h3>
          <p className="text-xs text-neutral-400 mt-1">
            활성화(ON)된 채널만 푸터와 우측 하단 빠른 상담 버튼에 표시됩니다.
          </p>
        </div>

        <div className="space-y-3">
          {socialRows.map((row) => {
            const Icon = row.icon;
            const item = social[row.key];
            return (
              <div
                key={row.key}
                className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center p-4 bg-black border border-white/10"
              >
                <div className="md:col-span-3 flex items-center gap-2.5">
                  <Icon className="w-4 h-4 text-neutral-300 shrink-0" />
                  <span className="text-xs font-medium text-white">{row.title}</span>
                </div>

                <input
                  type="text"
                  value={item.label}
                  onChange={(e) => updateSocial(row.key, { label: e.target.value })}
                  placeholder={row.labelPlaceholder}
                  className="md:col-span-3 px-3 py-2 text-xs bg-neutral-950 border border-white/15 text-white focus:border-white focus:outline-none"
                />

                <input
                  type="text"
                  value={item.url}
                  onChange={(e) => updateSocial(row.key, { url: e.target.value })}
                  placeholder={row.urlPlaceholder}
                  className="md:col-span-4 px-3 py-2 text-xs bg-neutral-950 border border-white/15 text-neutral-300 focus:border-white focus:outline-none"
                />

                <div className="md:col-span-2 flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      updateSocial(row.key, { enabled: !item.enabled });
                      onToast(
                        'info',
                        `${row.title} 표시가 ${!item.enabled ? '활성화(ON)' : '숨김(OFF)'} 되었습니다.`
                      );
                    }}
                    className={`px-4 py-2 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                      item.enabled
                        ? 'bg-white text-black border-white'
                        : 'bg-transparent text-neutral-500 border-white/15 hover:text-white'
                    }`}
                  >
                    {item.enabled ? '표시 ON' : '표시 OFF'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Formspree Data Collection Endpoint */}
      <div className="border border-white/15 bg-neutral-950 p-6">
        <div className="pb-4 mb-4 border-b border-white/10">
          <h3 className="text-sm font-semibold text-white">견적 접수 데이터 수집 (Formspree 연동)</h3>
          <p className="text-xs text-neutral-400 mt-1">
            고객이 간편 사진 견적을 신청하면 아래 Formspree 주소로 즉시 전송됩니다.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="url"
            value={config.formspreeUrl || ''}
            onChange={(e) => onUpdateConfig({ ...config, formspreeUrl: e.target.value })}
            placeholder="https://formspree.io/f/..."
            className="flex-1 px-3.5 py-2.5 text-xs bg-black border border-white/15 text-white focus:border-white focus:outline-none"
          />
          <button
            type="button"
            onClick={() => onToast('success', 'Formspree 전송 주소가 저장되었습니다.')}
            className="px-4 py-2.5 text-xs font-medium bg-white text-black hover:bg-neutral-200 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            연동 주소 저장
          </button>
        </div>
      </div>
    </div>
  );
};
