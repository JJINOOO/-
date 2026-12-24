import React from 'react';
import { BusinessInfo, QuoteRequest } from '../types';
import { calculateQuotationTotals, formatDateKorean, formatKRW } from '../utils/storage';
import { OfficialSeal } from './OfficialSeal';

interface QuotationDocumentProps {
  quote: QuoteRequest;
  business: BusinessInfo;
  phoneLabel: string;
}

/**
 * 공식 화이트 테마 견적서 (웹 열람 / 관리자 미리보기 / A4 인쇄 PDF 저장 공통 컴포넌트)
 */
export const QuotationDocument: React.FC<QuotationDocumentProps> = ({
  quote,
  business,
  phoneLabel,
}) => {
  const quotation = quote.quotation;
  if (!quotation) {
    return (
      <div className="bg-white text-neutral-900 p-10 text-center border border-neutral-200">
        <p className="text-sm text-neutral-500">아직 작성된 공식 견적서가 없습니다.</p>
      </div>
    );
  }

  const totals = calculateQuotationTotals(quotation);

  return (
    <div
      className="print-only-sheet bg-white text-neutral-900 p-7 sm:p-10 md:p-12 border border-neutral-300 shadow-sm max-w-[820px] mx-auto"
      style={{ fontFamily: "'Pretendard Variable', 'Pretendard', 'Noto Sans KR', sans-serif" }}
    >
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 pb-7 border-b-2 border-neutral-900">
        <div>
          <p className="text-xs tracking-[0.22em] text-neutral-500 mb-2">OFFICIAL QUOTATION</p>
          <h2 className="text-3xl font-bold tracking-tight text-neutral-900">견 적 서</h2>
          <p className="text-xs text-neutral-500 mt-2 tabular-nums">
            발행일: {formatDateKorean(quotation.issuedAt)}
          </p>
        </div>

        <div className="relative text-left sm:text-right pr-16 sm:pr-20">
          <p className="text-lg font-bold text-neutral-900">{business.companyName}</p>
          <p className="text-xs text-neutral-600 mt-1">대표: {business.representative}</p>
          <p className="text-xs text-neutral-600 mt-0.5 tabular-nums">사업자번호: {business.businessNumber}</p>
          <p className="text-xs text-neutral-600 mt-0.5">{business.address}</p>
          <p className="text-xs text-neutral-600 mt-0.5 tabular-nums">대표전화: {phoneLabel}</p>
          <div className="absolute right-0 top-1 pointer-events-none">
            <OfficialSeal companyName={business.companyName} size={62} />
          </div>
        </div>
      </div>

      {/* Recipient & Total Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-7 border-b border-neutral-200">
        <div className="space-y-1.5 text-sm">
          <p className="text-xs font-semibold text-neutral-500 mb-2">수신 (고객 정보)</p>
          <p className="font-semibold text-neutral-900 text-base">{quote.customerName} 귀하</p>
          <p className="text-xs text-neutral-700 tabular-nums">연락처: {quote.phone}</p>
          <p className="text-xs text-neutral-700">현장 주소: {quote.address}</p>
          <p className="text-xs text-neutral-700">시공 분야: {quote.serviceType}</p>
          <p className="text-xs text-neutral-500 tabular-nums">유효기간: {formatDateKorean(quotation.validUntil)}까지</p>
        </div>

        <div className="bg-neutral-50 border border-neutral-200 p-5 flex flex-col justify-center">
          <p className="text-xs text-neutral-500 mb-1">
            최종 합계 금액 ({quotation.includeVat ? '부가세 포함' : '부가세 별도'})
          </p>
          <p className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 tabular-nums">
            {formatKRW(totals.totalAmount)}
          </p>
          <div className="mt-3 pt-3 border-t border-neutral-200 flex items-center justify-between text-xs text-neutral-600 tabular-nums">
            <span>공급가액 {formatKRW(totals.supplyAmount)}</span>
            {quotation.includeVat && <span>부가세 {formatKRW(totals.vatAmount)}</span>}
          </div>
        </div>
      </div>

      {/* Line Items Table */}
      <div className="py-7">
        <p className="text-xs font-semibold text-neutral-500 mb-3">세부 견적 내역</p>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-y border-neutral-900 bg-neutral-50 text-neutral-700 text-xs">
                <th className="py-2.5 px-3 text-left font-semibold w-10">No</th>
                <th className="py-2.5 px-3 text-left font-semibold">품목 및 공사 내용</th>
                <th className="py-2.5 px-3 text-left font-semibold hidden sm:table-cell">규격 / 비고</th>
                <th className="py-2.5 px-3 text-right font-semibold w-16">수량</th>
                <th className="py-2.5 px-3 text-right font-semibold w-28">단가</th>
                <th className="py-2.5 px-3 text-right font-semibold w-28">금액</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200">
              {quotation.items.map((item, idx) => {
                const amount = (Number(item.quantity) || 0) * (Number(item.unitPrice) || 0);
                return (
                  <tr key={item.id}>
                    <td className="py-3 px-3 text-xs text-neutral-500 tabular-nums">{idx + 1}</td>
                    <td className="py-3 px-3 font-medium text-neutral-900">
                      <div>{item.name || '-'}</div>
                      <div className="sm:hidden text-xs text-neutral-500 mt-0.5">{item.spec}</div>
                    </td>
                    <td className="py-3 px-3 text-xs text-neutral-600 hidden sm:table-cell">{item.spec || '-'}</td>
                    <td className="py-3 px-3 text-right tabular-nums text-neutral-800">{item.quantity}</td>
                    <td className="py-3 px-3 text-right tabular-nums text-neutral-800">{Number(item.unitPrice).toLocaleString('ko-KR')}</td>
                    <td className="py-3 px-3 text-right font-medium tabular-nums text-neutral-900">{amount.toLocaleString('ko-KR')}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Totals Breakdown */}
        <div className="mt-5 ml-auto max-w-xs space-y-2 text-xs sm:text-sm">
          <div className="flex justify-between text-neutral-600 tabular-nums">
            <span>소계</span>
            <span>{formatKRW(totals.subtotal)}</span>
          </div>
          {totals.discount > 0 && (
            <div className="flex justify-between text-neutral-600 tabular-nums">
              <span>할인 적용</span>
              <span>-{formatKRW(totals.discount)}</span>
            </div>
          )}
          <div className="flex justify-between text-neutral-800 font-medium tabular-nums pt-2 border-t border-neutral-200">
            <span>공급가액</span>
            <span>{formatKRW(totals.supplyAmount)}</span>
          </div>
          <div className="flex justify-between text-neutral-600 tabular-nums">
            <span>부가가치세 (10%)</span>
            <span>{quotation.includeVat ? formatKRW(totals.vatAmount) : '별도 / 미포함'}</span>
          </div>
          <div className="flex justify-between text-neutral-900 font-bold text-base tabular-nums pt-3 border-t-2 border-neutral-900">
            <span>총 합계</span>
            <span>{formatKRW(totals.totalAmount)}</span>
          </div>
        </div>
      </div>

      {/* Meta Grid: Duration & Warranty */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-5 border-t border-neutral-200 text-xs">
        <div className="p-4 bg-neutral-50 border border-neutral-200">
          <p className="text-neutral-500 mb-1 font-medium">예상 시공 소요 시간</p>
          <p className="text-neutral-900 font-semibold text-sm">{quotation.estimatedDuration || '현장 협의'}</p>
        </div>
        <div className="p-4 bg-neutral-50 border border-neutral-200">
          <p className="text-neutral-500 mb-1 font-medium">무상 A/S 보증 기간</p>
          <p className="text-neutral-900 font-semibold text-sm">{quotation.warrantyPeriod || '시공 완료 후 안내'}</p>
        </div>
      </div>

      {/* Director Note */}
      {quotation.directorNote && (
        <div className="pt-5 pb-6 border-t border-neutral-200">
          <p className="text-xs font-semibold text-neutral-500 mb-2">대표자 진단 및 전달 사항</p>
          <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed whitespace-pre-line">
            {quotation.directorNote}
          </p>
        </div>
      )}

      {/* Footer Notice */}
      <div className="pt-5 border-t border-neutral-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-neutral-500">
        <span>본 견적서는 고객님이 첨부하신 현장 사진 및 증상 설명을 바탕으로 산출된 사전 견적입니다.</span>
        <span className="shrink-0">{business.licenseNumber}</span>
      </div>
    </div>
  );
};
