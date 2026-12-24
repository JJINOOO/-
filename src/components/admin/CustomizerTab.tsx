import React, { useState } from 'react';
import { RotateCcw, Plus, Trash2, Upload } from 'lucide-react';
import { FontFamilyKey, PortfolioItem, RadiusPreset, SiteConfig } from '../../types';
import { FONT_STACKS, GENERATED_IMAGES, RADIUS_VALUES, THEME_PRESETS } from '../../data/defaults';
import { compressImageFile } from '../../utils/storage';

interface CustomizerTabProps {
  config: SiteConfig;
  onUpdateConfig: (next: SiteConfig) => void;
  onResetDefaults: () => void;
  onToast: (type: 'success' | 'error' | 'info', message: string) => void;
}

type EditorSection = 'theme' | 'brand' | 'services' | 'portfolio';

export const CustomizerTab: React.FC<CustomizerTabProps> = ({
  config,
  onUpdateConfig,
  onResetDefaults,
  onToast,
}) => {
  const [section, setSection] = useState<EditorSection>('theme');
  const [confirmReset, setConfirmReset] = useState(false);

  const handleImageUpload = async (
    file: File | undefined,
    onDone: (dataUrl: string) => void
  ) => {
    if (!file) return;
    try {
      const dataUrl = await compressImageFile(file, 1400, 0.8);
      onDone(dataUrl);
      onToast('success', '이미지가 적용되었습니다.');
    } catch {
      onToast('error', '이미지 업로드에 실패했습니다.');
    }
  };

  const addPortfolioItem = () => {
    const newItem: PortfolioItem = {
      id: `pf-${Date.now()}`,
      title: '신규 시공사례 제목',
      category: config.services[0]?.title || '정밀 누수탐지',
      location: '서울특별시',
      duration: '당일 완료',
      date: '2026.12',
      summary: '현장 진단 내용과 복구 과정을 간략히 입력하세요.',
      beforeNote: '시공 전 발견된 증상 및 원인 설명',
      afterNote: '시공 완료 후 점검 및 마감 결과',
      beforeImageUrl: GENERATED_IMAGES.inspection,
      afterImageUrl: GENERATED_IMAGES.ceiling,
      outcomeMetric: '2년 무상 보증',
    };
    onUpdateConfig({ ...config, portfolios: [newItem, ...config.portfolios] });
    onToast('success', '새 시공사례 카드가 추가되었습니다.');
  };

  const updatePortfolio = (id: string, patch: Partial<PortfolioItem>) => {
    onUpdateConfig({
      ...config,
      portfolios: config.portfolios.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    });
  };

  const deletePortfolio = (id: string) => {
    onUpdateConfig({
      ...config,
      portfolios: config.portfolios.filter((p) => p.id !== id),
    });
    onToast('info', '시공사례가 삭제되었습니다.');
  };

  return (
    <div className="space-y-6">
      {/* Sub-navigation + Reset button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/15 pb-4">
        <div className="flex flex-wrap gap-1 bg-black p-1 border border-white/10">
          {[
            { key: 'theme', label: '테마 · 컬러 · 폰트' },
            { key: 'brand', label: '브랜드 · 히어로' },
            { key: 'services', label: '서비스 항목' },
            { key: 'portfolio', label: '시공사례 · 후기' },
          ].map((tab) => {
            const active = section === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setSection(tab.key as EditorSection)}
                className={`px-3.5 py-2 text-xs font-medium cursor-pointer transition-colors whitespace-nowrap ${
                  active ? 'bg-white text-black' : 'text-neutral-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setConfirmReset(true)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs text-neutral-300 border border-white/20 hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>기본값 초기화</span>
        </button>
      </div>

      {/* SECTION 1: Theme, Colors & Typography */}
      {section === 'theme' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 space-y-6">
            {/* Presets */}
            <div className="border border-white/15 bg-neutral-950 p-6">
              <h3 className="text-sm font-semibold text-white mb-4">원클릭 테마 프리셋</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {THEME_PRESETS.map((preset) => {
                  const active = config.theme.presetId === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => {
                        onUpdateConfig({
                          ...config,
                          theme: {
                            ...preset.theme,
                            fontFamily: config.theme.fontFamily,
                            fontScale: config.theme.fontScale,
                            radiusPreset: preset.theme.radiusPreset,
                          },
                        });
                        onToast('success', `'${preset.name}' 테마가 실시간 적용되었습니다.`);
                      }}
                      className={`text-left p-4 border transition-colors cursor-pointer ${
                        active ? 'border-white bg-white/10' : 'border-white/15 bg-black hover:border-white/40'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 mb-3">
                        <span className="w-5 h-5 border border-white/20" style={{ backgroundColor: preset.theme.background }} />
                        <span className="w-5 h-5 border border-white/20" style={{ backgroundColor: preset.theme.surface }} />
                        <span className="w-5 h-5 border border-white/20" style={{ backgroundColor: preset.theme.accent }} />
                      </div>
                      <p className="text-xs font-semibold text-white mb-1">{preset.name}</p>
                      <p className="text-[11px] text-neutral-400 leading-snug">{preset.description}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Color Pickers */}
            <div className="border border-white/15 bg-neutral-950 p-6">
              <h3 className="text-sm font-semibold text-white mb-1">세부 컬러 커스터마이저</h3>
              <p className="text-xs text-neutral-400 mb-5">변경 즉시 실제 웹사이트 화면에 반영됩니다.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { key: 'background', label: '전체 배경색' },
                  { key: 'surface', label: '섹션/카드 배경색' },
                  { key: 'surfaceAlt', label: '보조 표면 배경색' },
                  { key: 'text', label: '기본 텍스트 색상' },
                  { key: 'muted', label: '보조 텍스트 색상' },
                  { key: 'accent', label: '포인트/버튼 배경색' },
                  { key: 'accentForeground', label: '버튼 텍스트 색상' },
                ].map((c) => (
                  <label key={c.key} className="flex items-center justify-between p-3 bg-black border border-white/10 cursor-pointer">
                    <div>
                      <p className="text-xs font-medium text-white">{c.label}</p>
                      <p className="text-[11px] font-mono text-neutral-500 uppercase">
                        {config.theme[c.key as keyof typeof config.theme] as string}
                      </p>
                    </div>
                    <input
                      type="color"
                      value={
                        String(config.theme[c.key as keyof typeof config.theme]).startsWith('#')
                          ? String(config.theme[c.key as keyof typeof config.theme])
                          : '#000000'
                      }
                      onChange={(e) =>
                        onUpdateConfig({
                          ...config,
                          theme: {
                            ...config.theme,
                            presetId: 'custom',
                            [c.key]: e.target.value,
                          },
                        })
                      }
                      className="w-9 h-9 bg-transparent border border-white/20 cursor-pointer"
                    />
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Typography & Radius + Live Mini Preview */}
          <div className="lg:col-span-5 space-y-6">
            <div className="border border-white/15 bg-neutral-950 p-6 space-y-5">
              <div>
                <h3 className="text-sm font-semibold text-white mb-3">한국어 웹폰트</h3>
                <div className="space-y-2">
                  {(Object.keys(FONT_STACKS) as FontFamilyKey[]).map((key) => {
                    const f = FONT_STACKS[key];
                    const active = config.theme.fontFamily === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() =>
                          onUpdateConfig({ ...config, theme: { ...config.theme, fontFamily: key } })
                        }
                        className={`w-full text-left p-3 border transition-colors cursor-pointer ${
                          active ? 'border-white bg-white/10' : 'border-white/10 bg-black hover:border-white/30'
                        }`}
                      >
                        <p className="text-sm font-semibold text-white" style={{ fontFamily: f.css }}>
                          {f.label}
                        </p>
                        <p className="text-[11px] text-neutral-400 mt-0.5">{f.description}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10">
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="text-white font-medium">본문/제목 크기 비율</span>
                  <span className="font-mono tabular-nums text-neutral-300">
                    {Math.round(config.theme.fontScale * 100)}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0.9}
                  max={1.12}
                  step={0.02}
                  value={config.theme.fontScale}
                  onChange={(e) =>
                    onUpdateConfig({
                      ...config,
                      theme: { ...config.theme, fontScale: Number(e.target.value) },
                    })
                  }
                  className="w-full accent-white cursor-pointer"
                />
              </div>

              <div className="pt-4 border-t border-white/10">
                <h4 className="text-xs font-medium text-white mb-2.5">버튼 · 카드 모서리 둥글기</h4>
                <div className="grid grid-cols-3 gap-2">
                  {(Object.keys(RADIUS_VALUES) as RadiusPreset[]).map((rKey) => {
                    const active = config.theme.radiusPreset === rKey;
                    return (
                      <button
                        key={rKey}
                        type="button"
                        onClick={() =>
                          onUpdateConfig({ ...config, theme: { ...config.theme, radiusPreset: rKey } })
                        }
                        className={`py-2.5 px-2 text-[11px] border cursor-pointer transition-colors ${
                          active ? 'bg-white text-black border-white font-medium' : 'border-white/15 text-neutral-300 hover:border-white/40'
                        }`}
                      >
                        {RADIUS_VALUES[rKey].label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Live Preview Card */}
            <div
              className="p-6 border"
              style={{
                backgroundColor: config.theme.surface,
                borderColor: config.theme.border,
                color: config.theme.text,
                fontFamily: FONT_STACKS[config.theme.fontFamily].css,
                borderRadius: RADIUS_VALUES[config.theme.radiusPreset].css,
              }}
            >
              <p className="text-xs mb-2" style={{ color: config.theme.muted }}>
                실시간 스타일 미리보기
              </p>
              <h4 className="text-xl font-semibold mb-2">
                {config.business.companyName}
              </h4>
              <p className="text-xs leading-relaxed mb-5" style={{ color: config.theme.muted }}>
                {config.business.slogan}
              </p>
              <span
                className="inline-block px-4 py-2 text-xs font-medium"
                style={{
                  backgroundColor: config.theme.accent,
                  color: config.theme.accentForeground,
                  borderRadius: RADIUS_VALUES[config.theme.radiusPreset].css,
                }}
              >
                {config.hero.primaryCta}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 2: Brand & Hero Content */}
      {section === 'brand' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="border border-white/15 bg-neutral-950 p-6 space-y-4">
            <h3 className="text-sm font-semibold text-white pb-3 border-b border-white/10">회사 및 사업자 정보</h3>
            {[
              { key: 'companyName', label: '회사명' },
              { key: 'slogan', label: '슬로건' },
              { key: 'representative', label: '대표자명' },
              { key: 'businessNumber', label: '사업자등록번호' },
              { key: 'licenseNumber', label: '면허·등록번호' },
              { key: 'address', label: '사업장 주소' },
              { key: 'email', label: '대표 이메일' },
              { key: 'hours', label: '운영 시간 안내' },
              { key: 'serviceAreas', label: '주요 출동 지역' },
            ].map((field) => (
              <div key={field.key}>
                <label className="block text-[11px] text-neutral-400 mb-1">{field.label}</label>
                <input
                  type="text"
                  value={config.business[field.key as keyof typeof config.business]}
                  onChange={(e) =>
                    onUpdateConfig({
                      ...config,
                      business: { ...config.business, [field.key]: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 text-xs bg-black border border-white/15 text-white focus:border-white focus:outline-none"
                />
              </div>
            ))}
          </div>

          <div className="border border-white/15 bg-neutral-950 p-6 space-y-4">
            <h3 className="text-sm font-semibold text-white pb-3 border-b border-white/10">메인 히어로 영역</h3>
            <div>
              <label className="block text-[11px] text-neutral-400 mb-1">상단 보조 문구</label>
              <input
                type="text"
                value={config.hero.kicker}
                onChange={(e) =>
                  onUpdateConfig({ ...config, hero: { ...config.hero, kicker: e.target.value } })
                }
                className="w-full px-3 py-2 text-xs bg-black border border-white/15 text-white focus:border-white focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] text-neutral-400 mb-1">메인 카피 (줄바꿈 지원)</label>
              <textarea
                rows={2}
                value={config.hero.headline}
                onChange={(e) =>
                  onUpdateConfig({ ...config, hero: { ...config.hero, headline: e.target.value } })
                }
                className="w-full px-3 py-2 text-xs bg-black border border-white/15 text-white focus:border-white focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] text-neutral-400 mb-1">서브 카피</label>
              <textarea
                rows={3}
                value={config.hero.subheadline}
                onChange={(e) =>
                  onUpdateConfig({ ...config, hero: { ...config.hero, subheadline: e.target.value } })
                }
                className="w-full px-3 py-2 text-xs bg-black border border-white/15 text-white focus:border-white focus:outline-none"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] text-neutral-400 mb-1">기본 CTA 버튼</label>
                <input
                  type="text"
                  value={config.hero.primaryCta}
                  onChange={(e) =>
                    onUpdateConfig({ ...config, hero: { ...config.hero, primaryCta: e.target.value } })
                  }
                  className="w-full px-3 py-2 text-xs bg-black border border-white/15 text-white focus:border-white focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] text-neutral-400 mb-1">보조 CTA 버튼</label>
                <input
                  type="text"
                  value={config.hero.secondaryCta}
                  onChange={(e) =>
                    onUpdateConfig({ ...config, hero: { ...config.hero, secondaryCta: e.target.value } })
                  }
                  className="w-full px-3 py-2 text-xs bg-black border border-white/15 text-white focus:border-white focus:outline-none"
                />
              </div>
            </div>
            <div>
              <label className="block text-[11px] text-neutral-400 mb-1">히어로 배경 이미지 URL</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={config.hero.imageUrl}
                  onChange={(e) =>
                    onUpdateConfig({ ...config, hero: { ...config.hero, imageUrl: e.target.value } })
                  }
                  className="flex-1 px-3 py-2 text-xs bg-black border border-white/15 text-white focus:border-white focus:outline-none"
                />
                <label className="inline-flex items-center gap-1.5 px-3 py-2 text-xs border border-white/25 text-white hover:bg-white/10 cursor-pointer whitespace-nowrap">
                  <Upload className="w-3.5 h-3.5" />
                  <span>파일</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      handleImageUpload(e.target.files?.[0], (dataUrl) =>
                        onUpdateConfig({ ...config, hero: { ...config.hero, imageUrl: dataUrl } })
                      )
                    }
                  />
                </label>
              </div>
            </div>

            <div className="pt-3 border-t border-white/10">
              <p className="text-[11px] text-neutral-400 mb-2.5">핵심 수치 지표 (4개)</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {config.hero.stats.map((stat, idx) => (
                  <div key={idx} className="p-2.5 bg-black border border-white/10 space-y-1.5">
                    <input
                      type="text"
                      value={stat.value}
                      onChange={(e) => {
                        const nextStats = [...config.hero.stats];
                        nextStats[idx] = { ...stat, value: e.target.value };
                        onUpdateConfig({ ...config, hero: { ...config.hero, stats: nextStats } });
                      }}
                      className="w-full px-2 py-1 text-xs font-semibold bg-neutral-950 border border-white/10 text-white"
                    />
                    <input
                      type="text"
                      value={stat.label}
                      onChange={(e) => {
                        const nextStats = [...config.hero.stats];
                        nextStats[idx] = { ...stat, label: e.target.value };
                        onUpdateConfig({ ...config, hero: { ...config.hero, stats: nextStats } });
                      }}
                      className="w-full px-2 py-1 text-[11px] bg-neutral-950 border border-white/10 text-neutral-400"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 3: Services */}
      {section === 'services' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {config.services.map((srv, idx) => (
            <div key={srv.id} className="border border-white/15 bg-neutral-950 p-5 space-y-3">
              <div className="flex items-center justify-between pb-2.5 border-b border-white/10">
                <span className="text-xs font-mono text-neutral-400">서비스 {srv.number}</span>
                <label className="inline-flex items-center gap-1 text-[11px] text-neutral-300 border border-white/20 px-2.5 py-1 hover:bg-white/10 cursor-pointer">
                  <Upload className="w-3 h-3" />
                  <span>사진 변경</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      handleImageUpload(e.target.files?.[0], (dataUrl) => {
                        const next = [...config.services];
                        next[idx] = { ...srv, imageUrl: dataUrl };
                        onUpdateConfig({ ...config, services: next });
                      })
                    }
                  />
                </label>
              </div>
              <input
                type="text"
                value={srv.title}
                onChange={(e) => {
                  const next = [...config.services];
                  next[idx] = { ...srv, title: e.target.value };
                  onUpdateConfig({ ...config, services: next });
                }}
                placeholder="서비스명"
                className="w-full px-3 py-2 text-xs font-semibold bg-black border border-white/15 text-white"
              />
              <input
                type="text"
                value={srv.subtitle}
                onChange={(e) => {
                  const next = [...config.services];
                  next[idx] = { ...srv, subtitle: e.target.value };
                  onUpdateConfig({ ...config, services: next });
                }}
                placeholder="부제목"
                className="w-full px-3 py-2 text-xs bg-black border border-white/15 text-neutral-300"
              />
              <textarea
                rows={3}
                value={srv.description}
                onChange={(e) => {
                  const next = [...config.services];
                  next[idx] = { ...srv, description: e.target.value };
                  onUpdateConfig({ ...config, services: next });
                }}
                className="w-full px-3 py-2 text-xs bg-black border border-white/15 text-neutral-300 leading-relaxed"
              />
              <input
                type="text"
                value={srv.imageUrl}
                onChange={(e) => {
                  const next = [...config.services];
                  next[idx] = { ...srv, imageUrl: e.target.value };
                  onUpdateConfig({ ...config, services: next });
                }}
                placeholder="이미지 URL"
                className="w-full px-3 py-2 text-[11px] bg-black border border-white/15 text-neutral-400"
              />
            </div>
          ))}
        </div>
      )}

      {/* SECTION 4: Portfolio & Reviews */}
      {section === 'portfolio' && (
        <div className="space-y-8">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-white">시공사례 관리 ({config.portfolios.length}건)</h3>
              <button
                type="button"
                onClick={addPortfolioItem}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-white text-black hover:bg-neutral-200 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>시공사례 추가</span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {config.portfolios.map((pf) => (
                <div key={pf.id} className="border border-white/15 bg-neutral-950 p-5 space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-white/10">
                    <span className="text-xs text-neutral-400">{pf.category}</span>
                    <button
                      type="button"
                      onClick={() => deletePortfolio(pf.id)}
                      className="inline-flex items-center gap-1 text-xs text-neutral-400 hover:text-white cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>삭제</span>
                    </button>
                  </div>
                  <input
                    type="text"
                    value={pf.title}
                    onChange={(e) => updatePortfolio(pf.id, { title: e.target.value })}
                    className="w-full px-3 py-2 text-xs font-semibold bg-black border border-white/15 text-white"
                  />
                  <div className="grid grid-cols-3 gap-2">
                    <input
                      type="text"
                      value={pf.location}
                      onChange={(e) => updatePortfolio(pf.id, { location: e.target.value })}
                      placeholder="지역"
                      className="px-2.5 py-1.5 text-xs bg-black border border-white/15 text-neutral-300"
                    />
                    <input
                      type="text"
                      value={pf.duration}
                      onChange={(e) => updatePortfolio(pf.id, { duration: e.target.value })}
                      placeholder="소요 시간"
                      className="px-2.5 py-1.5 text-xs bg-black border border-white/15 text-neutral-300"
                    />
                    <input
                      type="text"
                      value={pf.date}
                      onChange={(e) => updatePortfolio(pf.id, { date: e.target.value })}
                      placeholder="날짜"
                      className="px-2.5 py-1.5 text-xs bg-black border border-white/15 text-neutral-300 tabular-nums"
                    />
                  </div>
                  <textarea
                    rows={2}
                    value={pf.summary}
                    onChange={(e) => updatePortfolio(pf.id, { summary: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-black border border-white/15 text-neutral-300"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] text-neutral-500 mb-1">진단 전 이미지 URL</label>
                      <input
                        type="text"
                        value={pf.beforeImageUrl}
                        onChange={(e) => updatePortfolio(pf.id, { beforeImageUrl: e.target.value })}
                        className="w-full px-2 py-1.5 text-[11px] bg-black border border-white/15 text-neutral-400"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-neutral-500 mb-1">복구 후 이미지 URL</label>
                      <input
                        type="text"
                        value={pf.afterImageUrl}
                        onChange={(e) => updatePortfolio(pf.id, { afterImageUrl: e.target.value })}
                        className="w-full px-2 py-1.5 text-[11px] bg-black border border-white/15 text-neutral-400"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4 pt-6 border-t border-white/15">
            <h3 className="text-sm font-semibold text-white">고객 후기 관리</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {config.reviews.map((rev, idx) => (
                <div key={rev.id} className="border border-white/15 bg-neutral-950 p-4 space-y-2.5">
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={rev.author}
                      onChange={(e) => {
                        const next = [...config.reviews];
                        next[idx] = { ...rev, author: e.target.value };
                        onUpdateConfig({ ...config, reviews: next });
                      }}
                      placeholder="고객명"
                      className="px-2.5 py-1.5 text-xs bg-black border border-white/15 text-white"
                    />
                    <input
                      type="text"
                      value={rev.location}
                      onChange={(e) => {
                        const next = [...config.reviews];
                        next[idx] = { ...rev, location: e.target.value };
                        onUpdateConfig({ ...config, reviews: next });
                      }}
                      placeholder="지역"
                      className="px-2.5 py-1.5 text-xs bg-black border border-white/15 text-neutral-300"
                    />
                  </div>
                  <textarea
                    rows={3}
                    value={rev.content}
                    onChange={(e) => {
                      const next = [...config.reviews];
                      next[idx] = { ...rev, content: e.target.value };
                      onUpdateConfig({ ...config, reviews: next });
                    }}
                    className="w-full px-2.5 py-2 text-xs bg-black border border-white/15 text-neutral-300 leading-relaxed"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Reset Confirm Modal */}
      {confirmReset && (
        <div
          className="no-print fixed inset-0 z-[115] bg-black/80 flex items-center justify-center p-4"
          onClick={() => setConfirmReset(false)}
        >
          <div className="bg-neutral-950 border border-white/20 p-6 max-w-sm w-full" onClick={(e) => e.stopPropagation()}>
            <h4 className="text-base font-semibold text-white mb-2">모든 설정과 샘플을 초기화할까요?</h4>
            <p className="text-xs text-neutral-400 mb-6">
              커스터마이징한 컬러·문구·이미지 및 견적 데이터가 최초 기본 샘플 상태로 복구됩니다.
            </p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-4 py-2 text-xs border border-white/20 text-neutral-200 hover:bg-white/10 cursor-pointer"
              >
                취소
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetDefaults();
                  setConfirmReset(false);
                }}
                className="px-4 py-2 text-xs font-medium bg-white text-black hover:bg-neutral-200 cursor-pointer"
              >
                초기화 실행
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
