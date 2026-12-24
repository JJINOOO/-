import { QuoteLineItem, OfficialQuotation, SiteConfig, QuoteRequest } from '../types';

const SITE_CONFIG_KEY = 'hanhae_site_config_v1';
const QUOTES_KEY = 'hanhae_quotes_v1';

function sanitizeLegacyCopy(text: string): string {
  return text
    .replace(/고압세척\s*·\s*/g, '')
    .replace(/초고압\s*워터젯\s*/g, '정밀 배관 ')
    .replace(/초고압\s*세척/g, '배관 정밀 세정')
    .replace(/고압세척/g, '배관 정밀 세정')
    .replace(/프리미엄\s*/g, '')
    .replace(/,\s*,\s*/g, ', ')
    .trim();
}

export function loadSiteConfig(fallback: SiteConfig): SiteConfig {
  try {
    const raw = window.localStorage.getItem(SITE_CONFIG_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<SiteConfig>;
    const mergedHero = { ...fallback.hero, ...(parsed.hero || {}) };
    if (mergedHero.kicker === '정밀 누수탐지 · 배관설비 스튜디오') {
      mergedHero.kicker = fallback.hero.kicker;
    }
    if (
      mergedHero.headline === '보이지 않는 누수,\n건축의 기준으로 해결합니다.' ||
      mergedHero.headline === '사진 한장으로\n누수탐지 및 주거 공간 수리 견적서 받아보세요' ||
      mergedHero.headline === '사진을 보내주시면 견적서 전송해드립니다.'
    ) {
      mergedHero.headline = fallback.hero.headline;
    }
    if (
      mergedHero.subheadline ===
      '청음식·가스식·열화상 정밀 진단 장비와 10년 이상 숙련된 엔지니어링 팀이 불필요한 굴착 없이 원인을 정확히 찾아내어 완벽하게 복구합니다.'
    ) {
      mergedHero.subheadline = fallback.hero.subheadline;
    }
    if (Array.isArray(mergedHero.stats)) {
      mergedHero.stats = mergedHero.stats.map((stat) =>
        stat.label === '누적 정밀 시공 건수' && stat.value === '4,820건'
          ? { ...stat, value: '1,000건+' }
          : stat
      );
    }
    if (mergedHero.imageUrl === '/src/assets/images/hero_architecture_studio_1798089363286.jpg') {
      mergedHero.imageUrl = fallback.hero.imageUrl;
    }
    const mergedSeo = { ...fallback.seo, ...(parsed.seo || {}) };
    if (mergedSeo.ogImage === '/src/assets/images/hero_architecture_studio_1798089363286.jpg') {
      mergedSeo.ogImage = fallback.seo.ogImage;
    }
    mergedSeo.description = sanitizeLegacyCopy(mergedSeo.description);
    mergedSeo.keywords = mergedSeo.keywords
      .split(',')
      .map((k) => k.trim())
      .filter((k) => k && !k.includes('고압세척') && !k.includes('프리미엄'))
      .join(', ');

    const mergedServices =
      Array.isArray(parsed.services) && parsed.services.length > 0
        ? parsed.services.map((srv) => ({
            ...srv,
            title: sanitizeLegacyCopy(srv.title),
            subtitle: sanitizeLegacyCopy(srv.subtitle),
            description:
              srv.id === 'srv-bath'
                ? sanitizeLegacyCopy(srv.description).replace(/하이엔드\s*/g, '')
                : sanitizeLegacyCopy(srv.description),
            methods: Array.isArray(srv.methods) ? srv.methods.map(sanitizeLegacyCopy) : [],
            priceGuide: undefined,
          }))
        : fallback.services;

    const mergedBusiness = { ...fallback.business, ...(parsed.business || {}) };
    if (mergedBusiness.slogan === '보이지 않는 물의 흐름을 정밀하게 설계합니다.') {
      mergedBusiness.slogan = fallback.business.slogan;
    }
    if (mergedBusiness.representative === '한도윤') {
      mergedBusiness.representative = fallback.business.representative;
    }
    if (mergedBusiness.businessNumber === '214-88-90412') {
      mergedBusiness.businessNumber = fallback.business.businessNumber;
    }
    if (mergedBusiness.licenseNumber === '기계설비·가스공사업 제2024-018호') {
      mergedBusiness.licenseNumber = fallback.business.licenseNumber;
    }
    if (mergedBusiness.address === '서울특별시 강남구 테헤란로 418, 4층 (대치동)') {
      mergedBusiness.address = fallback.business.address;
    }
    if (mergedBusiness.email === 'contact@hanhae-water.kr') {
      mergedBusiness.email = fallback.business.email;
    }
    if (mergedBusiness.serviceAreas === '서울 전역 · 성남 · 분당 · 과천 · 하남 · 용인 · 일산') {
      mergedBusiness.serviceAreas = fallback.business.serviceAreas;
    }

    const mergedPhone = { ...fallback.social.phone, ...(parsed.social?.phone || {}) };
    if (mergedPhone.label === '1588-0924' || mergedPhone.url === 'tel:15880924') {
      mergedPhone.label = fallback.social.phone.label;
      mergedPhone.url = fallback.social.phone.url;
    }
    const mergedKakao = { ...fallback.social.kakao, ...(parsed.social?.kakao || {}) };
    if (mergedKakao.url === 'https://pf.kakao.com/') {
      mergedKakao.enabled = false;
    }
    const mergedNaverBlog = { ...fallback.social.naverBlog, ...(parsed.social?.naverBlog || {}) };
    if (mergedNaverBlog.url === 'https://blog.naver.com/') {
      mergedNaverBlog.enabled = false;
    }
    const mergedInstagram = { ...fallback.social.instagram, ...(parsed.social?.instagram || {}) };
    if (mergedInstagram.url === 'https://instagram.com/') {
      mergedInstagram.enabled = false;
    }
    const mergedYoutube = { ...fallback.social.youtube, ...(parsed.social?.youtube || {}) };
    if (mergedYoutube.url === 'https://youtube.com/') {
      mergedYoutube.enabled = false;
    }

    return {
      ...fallback,
      ...parsed,
      business: mergedBusiness,
      hero: mergedHero,
      theme: { ...fallback.theme, ...(parsed.theme || {}) },
      seo: mergedSeo,
      social: {
        phone: mergedPhone,
        kakao: mergedKakao,
        naverBlog: mergedNaverBlog,
        instagram: mergedInstagram,
        youtube: mergedYoutube,
      },
      services: mergedServices,
      portfolios: Array.isArray(parsed.portfolios)
        ? parsed.portfolios.filter((p) => !['pf-1', 'pf-2', 'pf-3', 'pf-4'].includes(p.id))
        : fallback.portfolios,
      reviews: Array.isArray(parsed.reviews)
        ? parsed.reviews
            .filter((rev) => !['rev-1', 'rev-2', 'rev-3'].includes(rev.id))
            .map((rev) => ({
              ...rev,
              service: sanitizeLegacyCopy(rev.service),
              content: sanitizeLegacyCopy(rev.content),
            }))
        : fallback.reviews,
      formspreeUrl:
        typeof parsed.formspreeUrl === 'string' && parsed.formspreeUrl.trim()
          ? parsed.formspreeUrl
          : fallback.formspreeUrl,
    };
  } catch {
    return fallback;
  }
}

export function saveSiteConfig(config: SiteConfig): boolean {
  try {
    window.localStorage.setItem(SITE_CONFIG_KEY, JSON.stringify(config));
    return true;
  } catch {
    return false;
  }
}

export function loadQuotes(fallback: QuoteRequest[]): QuoteRequest[] {
  try {
    const raw = window.localStorage.getItem(QUOTES_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed.map((q: QuoteRequest) => ({
        ...q,
        serviceType: sanitizeLegacyCopy(q.serviceType || ''),
        description: sanitizeLegacyCopy(q.description || ''),
        quotation: q.quotation
          ? {
              ...q.quotation,
              directorNote: sanitizeLegacyCopy(q.quotation.directorNote || ''),
              items: Array.isArray(q.quotation.items)
                ? q.quotation.items.map((item) => ({
                    ...item,
                    name: sanitizeLegacyCopy(item.name || ''),
                    spec: sanitizeLegacyCopy(item.spec || ''),
                  }))
                : [],
            }
          : undefined,
      }));
    }
    return fallback;
  } catch {
    return fallback;
  }
}

export function saveQuotes(quotes: QuoteRequest[]): boolean {
  try {
    window.localStorage.setItem(QUOTES_KEY, JSON.stringify(quotes));
    return true;
  } catch {
    return false;
  }
}

export function clearSiteStorage(): void {
  try {
    window.localStorage.removeItem(SITE_CONFIG_KEY);
    window.localStorage.removeItem(QUOTES_KEY);
  } catch {
    // ignore storage errors
  }
}

export function formatKRW(amount: number): string {
  return `${Math.round(amount).toLocaleString('ko-KR')}원`;
}

export function calculateQuotationTotals(quotation?: OfficialQuotation): {
  subtotal: number;
  discount: number;
  supplyAmount: number;
  vatAmount: number;
  totalAmount: number;
} {
  if (!quotation || !Array.isArray(quotation.items)) {
    return { subtotal: 0, discount: 0, supplyAmount: 0, vatAmount: 0, totalAmount: 0 };
  }
  const subtotal = quotation.items.reduce(
    (sum: number, item: QuoteLineItem) => sum + Math.max(0, Number(item.quantity) || 0) * Math.max(0, Number(item.unitPrice) || 0),
    0
  );
  const discount = Math.min(subtotal, Math.max(0, Number(quotation.discountAmount) || 0));
  const supplyAmount = subtotal - discount;
  const vatAmount = quotation.includeVat ? Math.round(supplyAmount * 0.1) : 0;
  return {
    subtotal,
    discount,
    supplyAmount,
    vatAmount,
    totalAmount: supplyAmount + vatAmount,
  };
}

export function generateNextQuoteCode(existing: QuoteRequest[]): string {
  const year = new Date().getFullYear();
  const prefix = `HH-${year}-`;
  let maxNum = 0;
  for (const q of existing) {
    if (q.code.startsWith(prefix)) {
      const n = parseInt(q.code.replace(prefix, ''), 10);
      if (!Number.isNaN(n) && n > maxNum) maxNum = n;
    }
  }
  return `${prefix}${String(maxNum + 1).padStart(3, '0')}`;
}

export function formatDateKorean(isoOrDate: string): string {
  if (!isoOrDate) return '-';
  const d = new Date(isoOrDate);
  if (Number.isNaN(d.getTime())) return isoOrDate;
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}.${m}.${day}`;
}

/**
 * Resize and compress uploaded images client-side so LocalStorage stays fast and spacious.
 */
export function compressImageFile(file: File, maxDimension = 1280, quality = 0.78): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('파일을 읽지 못했습니다.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('이미지 형식을 확인해 주세요.'));
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let { width, height } = img;
        if (width > maxDimension || height > maxDimension) {
          if (width >= height) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function getStatusLabel(status: QuoteRequest['status']): string {
  switch (status) {
    case 'pending':
      return '접수 대기';
    case 'sent':
      return '견적 발송 완료';
    case 'confirmed':
      return '시공 확정';
  }
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fallback below
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

export function normalizePhoneDigits(phone: string): string {
  return phone.replace(/[^0-9]/g, '');
}
