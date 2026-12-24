import { QuoteRequest } from '../types';
import { calculateQuotationTotals, formatKRW } from './storage';

export interface FormspreeResult {
  ok: boolean;
  sentWithFiles: boolean;
  error?: string;
}

export async function submitQuoteToFormspree(
  endpoint: string,
  quote: QuoteRequest,
  files: File[]
): Promise<FormspreeResult> {
  const url = endpoint.trim();
  if (!url) {
    return { ok: false, sentWithFiles: false, error: '전송 주소가 설정되지 않았습니다.' };
  }

  const subject = `[한해누수설비] 새 사진 견적 접수 - ${quote.customerName}`;
  const photoNames = quote.photos.map((p) => p.name).join(', ');

  // 1) Try multipart FormData with attached image files first
  if (files.length > 0) {
    try {
      const formData = new FormData();
      formData.append('_subject', subject);
      formData.append('접수구분', '사진 견적 신청');
      formData.append('고객명', quote.customerName);
      formData.append('연락처', quote.phone);
      formData.append('방문주소', quote.address);
      formData.append('시공분야', quote.serviceType);
      formData.append('희망방문일', quote.preferredDate || '미지정');
      formData.append('증상설명', quote.description);
      formData.append('첨부사진개수', `${quote.photos.length}장`);
      formData.append('첨부사진목록', photoNames);
      files.forEach((file, idx) => {
        formData.append(`photo_${idx + 1}`, file, file.name);
      });

      const res = await fetch(url, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      });

      if (res.ok) {
        return { ok: true, sentWithFiles: true };
      }

      // If non-OK (e.g., Formspree free plan blocking file uploads), fall through to JSON fallback
    } catch {
      // Fall through to JSON fallback
    }
  }

  // 2) Fallback: structured JSON text submission (works on all Formspree plans)
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        _subject: subject,
        접수구분: '사진 견적 신청',
        고객명: quote.customerName,
        연락처: quote.phone,
        방문주소: quote.address,
        시공분야: quote.serviceType,
        희망방문일: quote.preferredDate || '미지정',
        증상설명: quote.description,
        첨부사진개수: `${quote.photos.length}장`,
        첨부사진목록: photoNames,
        참고안내:
          files.length > 0
            ? '파일 첨부 제한으로 텍스트 정보만 전송되었습니다. 사진은 고객 안내 또는 관리자 화면에서 확인해 주세요.'
            : '첨부 사진 없음',
      }),
    });

    if (res.ok) {
      return { ok: true, sentWithFiles: false };
    }

    const body = await res.json().catch(() => null);
    const errMsg = body?.errors?.[0]?.message || `전송 실패 (${res.status})`;
    return { ok: false, sentWithFiles: false, error: errMsg };
  } catch {
    return { ok: false, sentWithFiles: false, error: '네트워크 오류로 전송하지 못했습니다.' };
  }
}

export async function submitConfirmToFormspree(
  endpoint: string,
  quote: QuoteRequest
): Promise<boolean> {
  const url = endpoint.trim();
  if (!url) return false;

  const totalAmount = quote.quotation
    ? formatKRW(calculateQuotationTotals(quote.quotation).totalAmount)
    : '미산출';

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        _subject: `[한해누수설비] 시공 확정 요청 - ${quote.customerName}`,
        접수구분: '시공 확정 요청',
        고객명: quote.customerName,
        연락처: quote.phone,
        방문주소: quote.address,
        시공분야: quote.serviceType,
        확정견적금액: totalAmount,
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}
