import React, { useEffect, useState } from 'react';
import {
  Plus,
  Trash2,
  Send,
  Link2,
  MessageSquareText,
  Printer,
  X,
  Search,
  Maximize2,
  Check,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { OfficialQuotation, QuoteLineItem, QuoteRequest, QuoteStatus, SiteConfig } from '../../types';
import {
  calculateQuotationTotals,
  copyToClipboard,
  formatDateKorean,
  formatKRW,
  getStatusLabel,
} from '../../utils/storage';
import { OfficialSeal } from '../OfficialSeal';
import { QuotationDocument } from '../QuotationDocument';

interface QuoteManagerTabProps {
  quotes: QuoteRequest[];
  config: SiteConfig;
  onUpdateQuote: (updated: QuoteRequest) => void;
  onDeleteQuote: (id: string) => void;
  onToast: (type: 'success' | 'error' | 'info', message: string) => void;
}

const DEFAULT_DRAFT_QUOTATION = (): OfficialQuotation => {
  const validDate = new Date();
  validDate.setDate(validDate.getDate() + 14);
  return {
    issuedAt: new Date().toISOString(),
    validUntil: validDate.toISOString().slice(0, 10),
    includeVat: true,
    estimatedDuration: '약 2~3시간 (당일 완료)',
    warrantyPeriod: '시공일로부터 2년 무상 A/S 보증',
    discountAmount: 0,
    directorNote:
      '첨부해 주신 현장 사진과 증상을 바탕으로 산출한 사전 견적입니다. 현장 정밀 진단 후 작업 범위 변동이 필요한 경우 반드시 고객님께 먼저 안내하고 동의를 얻은 뒤 시공합니다.',
    items: [
      { id: `item-${Date.now()}-1`, name: '정밀 누수 탐지비', spec: '청음·가스·열화상 교차 진단', quantity: 1, unitPrice: 150000 },
      { id: `item-${Date.now()}-2`, name: '굴착 및 배관 보수 공임', spec: '최소 굴착 기준', quantity: 1, unitPrice: 250000 },
      { id: `item-${Date.now()}-3`, name: '정품 배관 부속 및 자재비', spec: 'KS 인증 자재', quantity: 1, unitPrice: 50000 },
      { id: `item-${Date.now()}-4`, name: '출장비 및 현장 보양', spec: '서울·수도권 기본', quantity: 1, unitPrice: 30000 },
    ],
  };
};

export const QuoteManagerTab: React.FC<QuoteManagerTabProps> = ({
  quotes,
  config,
  onUpdateQuote,
  onDeleteQuote,
  onToast,
}) => {
  const [statusFilter, setStatusFilter] = useState<'all' | QuoteStatus>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedId, setSelectedId] = useState<string>(quotes[0]?.id || '');
  const [draft, setDraft] = useState<OfficialQuotation>(DEFAULT_DRAFT_QUOTATION());
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const filteredQuotes = quotes.filter((q) => {
    if (statusFilter !== 'all' && q.status !== statusFilter) return false;
    if (searchTerm.trim()) {
      const s = searchTerm.toLowerCase();
      return (
        q.customerName.toLowerCase().includes(s) ||
        q.phone.toLowerCase().includes(s) ||
        q.address.toLowerCase().includes(s) ||
        q.serviceType.toLowerCase().includes(s)
      );
    }
    return true;
  });

  const selectedQuote = quotes.find((q) => q.id === selectedId) || filteredQuotes[0] || null;

  useEffect(() => {
    if (selectedQuote) {
      if (selectedQuote.id !== selectedId) {
        setSelectedId(selectedQuote.id);
      }
      setDraft(
        selectedQuote.quotation
          ? JSON.parse(JSON.stringify(selectedQuote.quotation))
          : DEFAULT_DRAFT_QUOTATION()
      );
    }
  }, [selectedQuote?.id]);

  const totals = calculateQuotationTotals(draft);

  const updateItem = (id: string, field: keyof QuoteLineItem, value: string | number) => {
    setDraft((prev) => ({
      ...prev,
      items: prev.items.map((item) => (item.id === id ? { ...item, [field]: value } : item)),
    }));
  };

  const addItem = () => {
    setDraft((prev) => ({
      ...prev,
      items: [
        ...prev.items,
        {
          id: `item-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          name: '',
          spec: '',
          quantity: 1,
          unitPrice: 0,
        },
      ],
    }));
  };

  const removeItem = (id: string) => {
    setDraft((prev) => ({
      ...prev,
      items: prev.items.filter((item) => item.id !== id),
    }));
  };

  const handleSendQuotation = () => {
    if (!selectedQuote) return;
    if (draft.items.length === 0) {
      onToast('error', '최소 1개 이상의 견적 항목을 추가해 주세요.');
      return;
    }
    const updatedQuote: QuoteRequest = {
      ...selectedQuote,
      status: selectedQuote.status === 'confirmed' ? 'confirmed' : 'sent',
      quotation: {
        ...draft,
        issuedAt: new Date().toISOString(),
      },
    };
    onUpdateQuote(updatedQuote);
    onToast('success', `${selectedQuote.customerName} 고객님께 견적서가 발송 완료되었습니다.`);
  };

  const handleChangeStatus = (status: QuoteStatus) => {
    if (!selectedQuote) return;
    onUpdateQuote({
      ...selectedQuote,
      status,
      confirmedAt: status === 'confirmed' ? new Date().toISOString() : selectedQuote.confirmedAt,
    });
    onToast('success', `상태가 '${getStatusLabel(status)}'(으)로 변경되었습니다.`);
  };

  const handleCopyShareLink = async () => {
    if (!selectedQuote) return;
    const base = window.location.origin + window.location.pathname;
    const link = `${base}?quote=${encodeURIComponent(selectedQuote.code)}#lookup`;
    const ok = await copyToClipboard(link);
    if (ok) {
      onToast('success', '고객 공유용 견적서 링크가 복사되었습니다.');
    } else {
      onToast('error', '클립보드 복사에 실패했습니다.');
    }
  };

  const handleCopySummaryText = async () => {
    if (!selectedQuote) return;
    const itemLines = draft.items
      .filter((i) => i.name.trim())
      .map(
        (i) =>
          `· ${i.name} (${i.quantity}개): ${((Number(i.quantity) || 0) * (Number(i.unitPrice) || 0)).toLocaleString('ko-KR')}원`
      )
      .join('\n');

    const text = `[${config.business.companyName}] 공식 견적서 안내

안녕하세요, ${selectedQuote.customerName} 고객님.
요청하신 ${selectedQuote.serviceType} 공식 견적서를 발송해 드립니다.

${itemLines}

- 공급가액: ${formatKRW(totals.supplyAmount)}
- 부가세: ${draft.includeVat ? formatKRW(totals.vatAmount) : '별도'}
- 총 견적 금액: ${formatKRW(totals.totalAmount)}

예상 소요 시간: ${draft.estimatedDuration}
무상 보증: ${draft.warrantyPeriod}

문의전화: ${config.social.phone.label}`;

    const ok = await copyToClipboard(text);
    if (ok) {
      onToast('success', '카카오톡·문자 전송용 견적 요약이 복사되었습니다.');
    } else {
      onToast('error', '클립보드 복사에 실패했습니다.');
    }
  };

  const previewQuoteObj: QuoteRequest | null = selectedQuote
    ? {
        ...selectedQuote,
        quotation: draft,
      }
    : null;

  const counts = {
    all: quotes.length,
    pending: quotes.filter((q) => q.status === 'pending').length,
    sent: quotes.filter((q) => q.status === 'sent').length,
    confirmed: quotes.filter((q) => q.status === 'confirmed').length,
  };

  return (
    <div className="space-y-6">
      {/* KPI Summary Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 border border-white/15 bg-neutral-950">
        {[
          { label: '전체 견적 문의', value: `${counts.all}건` },
          { label: '접수 대기', value: `${counts.pending}건` },
          { label: '발송 완료', value: `${counts.sent}건` },
          { label: '시공 확정', value: `${counts.confirmed}건` },
        ].map((kpi, idx) => (
          <div
            key={kpi.label}
            className={`p-5 ${idx < 3 ? 'border-r border-white/10' : ''} border-b lg:border-b-0 border-white/10`}
          >
            <p className="text-xs text-neutral-400 mb-1.5">{kpi.label}</p>
            <p className="text-2xl font-semibold text-white tabular-nums">{kpi.value}</p>
          </div>
        ))}
      </div>

      {/* Main Split Workspace */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left List */}
        <div className="xl:col-span-4 border border-white/15 bg-neutral-950">
          <div className="p-4 border-b border-white/10 space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="고객명, 연락처, 주소 검색"
                className="w-full pl-9 pr-3 py-2 text-xs bg-black border border-white/15 text-white placeholder:text-neutral-600 focus:border-white focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-4 gap-1 bg-black p-1 border border-white/10">
              {[
                { key: 'all', label: '전체' },
                { key: 'pending', label: '대기' },
                { key: 'sent', label: '발송' },
                { key: 'confirmed', label: '확정' },
              ].map((tab) => {
                const active = statusFilter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setStatusFilter(tab.key as 'all' | QuoteStatus)}
                    className={`py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      active ? 'bg-white text-black' : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="divide-y divide-white/10 max-h-[680px] overflow-y-auto">
            {filteredQuotes.length === 0 ? (
              <div className="p-10 text-center text-xs text-neutral-500">
                해당 조건의 견적 문의가 없습니다.
              </div>
            ) : (
              filteredQuotes.map((q) => {
                const active = selectedQuote?.id === q.id;
                const total = q.quotation ? calculateQuotationTotals(q.quotation).totalAmount : 0;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setSelectedId(q.id)}
                    className={`w-full text-left p-4 transition-colors cursor-pointer ${
                      active ? 'bg-white/10' : 'hover:bg-white/5'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] text-neutral-400 mb-1.5">
                      <span className="tabular-nums">{formatDateKorean(q.createdAt)}</span>
                      <span className={q.status === 'confirmed' ? 'text-white font-medium' : ''}>
                        {getStatusLabel(q.status)}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-white mb-0.5">
                      {q.customerName} · {q.serviceType}
                    </p>
                    <p className="text-xs text-neutral-400 truncate mb-2">{q.address}</p>
                    <div className="flex items-center justify-between text-[11px] text-neutral-500 tabular-nums">
                      <span>사진 {q.photos.length}장 · {formatDateKorean(q.createdAt)}</span>
                      {total > 0 && <span className="text-neutral-200 font-medium">{formatKRW(total)}</span>}
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Right Detail & Quote Builder */}
        <div className="xl:col-span-8 space-y-6">
          {!selectedQuote ? (
            <div className="border border-white/15 bg-neutral-950 p-16 text-center text-sm text-neutral-400">
              좌측 목록에서 검토할 사진 견적 문의를 선택해 주세요.
            </div>
          ) : (
            <>
              {/* Customer Info & Attached Photos */}
              <div className="border border-white/15 bg-neutral-950 p-6">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-5 mb-5 border-b border-white/10">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-400 mb-1.5">
                      <span className="tabular-nums">{formatDateKorean(selectedQuote.createdAt)}</span>
                      <span aria-hidden="true">·</span>
                      <span>{selectedQuote.serviceType}</span>
                    </div>
                    <h3 className="text-xl font-semibold text-white">
                      {selectedQuote.customerName} 고객님 ({selectedQuote.phone})
                    </h3>
                    <p className="text-xs text-neutral-400 mt-1">{selectedQuote.address}</p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <select
                      value={selectedQuote.status}
                      onChange={(e) => handleChangeStatus(e.target.value as QuoteStatus)}
                      aria-label="진행 상태 변경"
                      className="px-3 py-2 text-xs bg-black border border-white/20 text-white focus:border-white focus:outline-none cursor-pointer"
                    >
                      <option value="pending">접수 대기</option>
                      <option value="sent">견적 발송 완료</option>
                      <option value="confirmed">시공 확정</option>
                    </select>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(selectedQuote.id)}
                      aria-label="견적 문의 삭제"
                      className="p-2 border border-white/15 text-neutral-400 hover:text-white hover:border-white/40 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <p className="text-sm text-neutral-200 leading-relaxed mb-5">
                  {selectedQuote.description}
                </p>

                <div>
                  <p className="text-xs text-neutral-400 mb-3">
                    고객 첨부 현장 사진 ({selectedQuote.photos.length}장 · 클릭하여 확대)
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {selectedQuote.photos.map((photo, idx) => (
                      <button
                        key={photo.id}
                        type="button"
                        onClick={() => setLightboxIdx(idx)}
                        className="group relative aspect-[4/3] overflow-hidden border border-white/15 bg-black cursor-pointer"
                      >
                        <img src={photo.dataUrl} alt={photo.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/45 transition-colors flex items-center justify-center">
                          <Maximize2 className="w-4 h-4 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Quotation Builder */}
              <div className="border border-white/15 bg-neutral-950 p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 mb-5 border-b border-white/10">
                  <div>
                    <h4 className="text-base font-semibold text-white">공식 견적서 작성 및 발송</h4>
                    <p className="text-xs text-neutral-400 mt-1">
                      항목별 수량과 단가를 입력하면 공급가액·부가세·합계가 자동 계산됩니다.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={addItem}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border border-white/25 text-white hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>항목 추가</span>
                  </button>
                </div>

                {/* Line Items */}
                <div className="space-y-3 mb-6">
                  <div className="hidden md:grid grid-cols-12 gap-2 text-[11px] text-neutral-500 px-1">
                    <span className="col-span-4">항목명</span>
                    <span className="col-span-3">규격 / 비고</span>
                    <span className="col-span-1 text-right">수량</span>
                    <span className="col-span-2 text-right">단가(원)</span>
                    <span className="col-span-2 text-right">금액</span>
                  </div>

                  {draft.items.map((item) => {
                    const rowAmount = (Number(item.quantity) || 0) * (Number(item.unitPrice) || 0);
                    return (
                      <div
                        key={item.id}
                        className="grid grid-cols-1 md:grid-cols-12 gap-2 items-center p-3 md:p-2 bg-black border border-white/10"
                      >
                        <input
                          type="text"
                          value={item.name}
                          onChange={(e) => updateItem(item.id, 'name', e.target.value)}
                          placeholder="품목명 (예: 정밀 누수 탐지비)"
                          className="md:col-span-4 px-2.5 py-2 text-xs bg-neutral-950 border border-white/15 text-white focus:border-white focus:outline-none"
                        />
                        <input
                          type="text"
                          value={item.spec}
                          onChange={(e) => updateItem(item.id, 'spec', e.target.value)}
                          placeholder="규격/설명"
                          className="md:col-span-3 px-2.5 py-2 text-xs bg-neutral-950 border border-white/15 text-neutral-300 focus:border-white focus:outline-none"
                        />
                        <input
                          type="number"
                          min={0}
                          value={item.quantity}
                          onChange={(e) => updateItem(item.id, 'quantity', Math.max(0, Number(e.target.value)))}
                          aria-label="수량"
                          className="md:col-span-1 px-2.5 py-2 text-xs text-right tabular-nums bg-neutral-950 border border-white/15 text-white focus:border-white focus:outline-none"
                        />
                        <input
                          type="number"
                          min={0}
                          step={1000}
                          value={item.unitPrice}
                          onChange={(e) => updateItem(item.id, 'unitPrice', Math.max(0, Number(e.target.value)))}
                          aria-label="단가"
                          className="md:col-span-2 px-2.5 py-2 text-xs text-right tabular-nums bg-neutral-950 border border-white/15 text-white focus:border-white focus:outline-none"
                        />
                        <div className="md:col-span-2 flex items-center justify-end gap-2">
                          <span className="text-xs font-medium text-white tabular-nums">
                            {rowAmount.toLocaleString('ko-KR')}원
                          </span>
                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            aria-label="항목 삭제"
                            className="p-1 text-neutral-500 hover:text-white cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Extra Options & Totals */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-5 border-t border-white/10">
                  <div className="lg:col-span-7 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] text-neutral-400 mb-1.5">시공 소요 시간</label>
                        <input
                          type="text"
                          value={draft.estimatedDuration}
                          onChange={(e) => setDraft((prev) => ({ ...prev, estimatedDuration: e.target.value }))}
                          className="w-full px-3 py-2 text-xs bg-black border border-white/15 text-white focus:border-white focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-neutral-400 mb-1.5">무상 A/S 보증 기간</label>
                        <input
                          type="text"
                          value={draft.warrantyPeriod}
                          onChange={(e) => setDraft((prev) => ({ ...prev, warrantyPeriod: e.target.value }))}
                          className="w-full px-3 py-2 text-xs bg-black border border-white/15 text-white focus:border-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] text-neutral-400 mb-1.5">견적 유효기간</label>
                        <input
                          type="date"
                          value={draft.validUntil}
                          onChange={(e) => setDraft((prev) => ({ ...prev, validUntil: e.target.value }))}
                          className="w-full px-3 py-2 text-xs tabular-nums bg-black border border-white/15 text-white focus:border-white focus:outline-none"
                          style={{ colorScheme: 'dark' }}
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-neutral-400 mb-1.5">할인 금액 (원)</label>
                        <input
                          type="number"
                          min={0}
                          step={5000}
                          value={draft.discountAmount || 0}
                          onChange={(e) =>
                            setDraft((prev) => ({ ...prev, discountAmount: Math.max(0, Number(e.target.value)) }))
                          }
                          className="w-full px-3 py-2 text-xs tabular-nums bg-black border border-white/15 text-white focus:border-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] text-neutral-400 mb-1.5">대표자 전달 사항</label>
                      <textarea
                        rows={3}
                        value={draft.directorNote}
                        onChange={(e) => setDraft((prev) => ({ ...prev, directorNote: e.target.value }))}
                        className="w-full px-3 py-2 text-xs leading-relaxed bg-black border border-white/15 text-white focus:border-white focus:outline-none resize-y"
                      />
                    </div>
                  </div>

                  {/* Summary Card with Seal */}
                  <div className="lg:col-span-5 bg-black border border-white/15 p-5 flex flex-col justify-between">
                    <div className="space-y-2.5 text-xs">
                      <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10">
                        <span className="font-medium text-white">부가세 10% 포함</span>
                        <button
                          type="button"
                          onClick={() => setDraft((prev) => ({ ...prev, includeVat: !prev.includeVat }))}
                          className={`inline-flex items-center gap-1.5 px-3 py-1 text-[11px] font-medium border cursor-pointer transition-colors ${
                            draft.includeVat
                              ? 'bg-white text-black border-white'
                              : 'bg-transparent text-neutral-400 border-white/20'
                          }`}
                        >
                          {draft.includeVat && <Check className="w-3 h-3" />}
                          <span>{draft.includeVat ? '포함됨' : '별도'}</span>
                        </button>
                      </div>

                      <div className="flex justify-between text-neutral-400 tabular-nums">
                        <span>소계</span>
                        <span>{formatKRW(totals.subtotal)}</span>
                      </div>
                      {totals.discount > 0 && (
                        <div className="flex justify-between text-neutral-400 tabular-nums">
                          <span>할인</span>
                          <span>-{formatKRW(totals.discount)}</span>
                        </div>
                      )}
                      <div className="flex justify-between text-neutral-200 tabular-nums">
                        <span>공급가액</span>
                        <span>{formatKRW(totals.supplyAmount)}</span>
                      </div>
                      <div className="flex justify-between text-neutral-400 tabular-nums">
                        <span>부가세 (10%)</span>
                        <span>{draft.includeVat ? formatKRW(totals.vatAmount) : '별도'}</span>
                      </div>
                      <div className="flex justify-between items-baseline pt-3 mt-3 border-t border-white/15 text-white">
                        <span className="text-sm font-medium">총 견적 금액</span>
                        <span className="text-xl font-semibold tabular-nums">{formatKRW(totals.totalAmount)}</span>
                      </div>
                    </div>

                    <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                      <div className="text-[11px] text-neutral-400 leading-snug">
                        <p className="text-neutral-200 font-medium">공식 직인 자동 날인</p>
                        <p>{config.business.companyName} · 대표 {config.business.representative}</p>
                      </div>
                      <div className="bg-white p-1.5 shrink-0">
                        <OfficialSeal companyName={config.business.companyName} size={42} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Primary Actions */}
                <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleSendQuotation}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium bg-white text-black hover:bg-neutral-200 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>견적서 발송하기</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowPreviewModal(true)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium border border-white/25 text-white hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>화이트 견적서 미리보기 · 인쇄</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyShareLink}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium border border-white/20 text-neutral-200 hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Link2 className="w-3.5 h-3.5" />
                    <span>고객 공유 링크 복사</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCopySummaryText}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium border border-white/20 text-neutral-200 hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <MessageSquareText className="w-3.5 h-3.5" />
                    <span>문자·카톡 요약 복사</span>
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Printable Official Quote Preview Modal */}
      {showPreviewModal && previewQuoteObj && (
        <div
          className="print-container-reset fixed inset-0 z-[105] bg-black/85 backdrop-blur-sm overflow-y-auto p-4 md:p-8"
          onClick={() => setShowPreviewModal(false)}
        >
          <div className="max-w-[860px] mx-auto" onClick={(e) => e.stopPropagation()}>
            <div className="no-print flex items-center justify-between mb-4 text-white">
              <span className="text-sm font-medium">인쇄용 공식 견적서 미리보기 (A4)</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-white text-black hover:bg-neutral-200 cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>인쇄 / PDF 저장</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowPreviewModal(false)}
                  aria-label="미리보기 닫기"
                  className="p-2 text-neutral-300 hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <QuotationDocument
              quote={previewQuoteObj}
              business={config.business}
              phoneLabel={config.social.phone.label}
            />
          </div>
        </div>
      )}

      {/* Lightbox Gallery */}
      {lightboxIdx !== null && selectedQuote && selectedQuote.photos[lightboxIdx] && (
        <div
          className="no-print fixed inset-0 z-[110] bg-black/95 flex flex-col items-center justify-center p-4"
          onClick={() => setLightboxIdx(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label="갤러리 닫기"
            className="absolute top-5 right-5 p-2 text-white cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="flex items-center gap-4 max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              disabled={lightboxIdx === 0}
              onClick={() => setLightboxIdx((prev) => (prev !== null ? Math.max(0, prev - 1) : null))}
              aria-label="이전 사진"
              className="p-2 text-white disabled:opacity-25 cursor-pointer shrink-0"
            >
              <ChevronLeft className="w-7 h-7" />
            </button>
            <div className="flex-1 flex flex-col items-center">
              <img
                src={selectedQuote.photos[lightboxIdx].dataUrl}
                alt={selectedQuote.photos[lightboxIdx].name}
                className="max-h-[76vh] max-w-full object-contain border border-white/15"
              />
              <div className="mt-4 text-center text-xs text-neutral-300">
                <p className="font-medium text-white">
                  {selectedQuote.photos[lightboxIdx].name} ({lightboxIdx + 1} / {selectedQuote.photos.length})
                </p>
                {selectedQuote.photos[lightboxIdx].caption && (
                  <p className="text-neutral-400 mt-1">{selectedQuote.photos[lightboxIdx].caption}</p>
                )}
              </div>
            </div>
            <button
              type="button"
              disabled={lightboxIdx === selectedQuote.photos.length - 1}
              onClick={() =>
                setLightboxIdx((prev) =>
                  prev !== null ? Math.min(selectedQuote.photos.length - 1, prev + 1) : null
                )
              }
              aria-label="다음 사진"
              className="p-2 text-white disabled:opacity-25 cursor-pointer shrink-0"
            >
              <ChevronRight className="w-7 h-7" />
            </button>
          </div>
        </div>
      )}

      {/* Inline Delete Confirmation Modal */}
      {confirmDeleteId && (
        <div
          className="no-print fixed inset-0 z-[115] bg-black/80 flex items-center justify-center p-4"
          onClick={() => setConfirmDeleteId(null)}
        >
          <div
            className="bg-neutral-950 border border-white/20 p-6 max-w-sm w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <h4 className="text-base font-semibold text-white mb-2">견적 문의를 삭제하시겠습니까?</h4>
            <p className="text-xs text-neutral-400 mb-6">삭제된 문의와 첨부 사진, 견적 내역은 복구할 수 없습니다.</p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmDeleteId(null)}
                className="px-4 py-2 text-xs border border-white/20 text-neutral-200 hover:bg-white/10 cursor-pointer"
              >
                취소
              </button>
              <button
                type="button"
                onClick={() => {
                  onDeleteQuote(confirmDeleteId);
                  setConfirmDeleteId(null);
                  onToast('info', '견적 문의가 삭제되었습니다.');
                }}
                className="px-4 py-2 text-xs font-medium bg-white text-black hover:bg-neutral-200 cursor-pointer"
              >
                삭제하기
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
