import { FontFamilyKey, QuoteRequest, RadiusPreset, SiteConfig, SiteThemeConfig } from '../types';

export const GENERATED_IMAGES = {
  hero: '/assets/aistudio/sebastian-morelli-peyton-DVqdk8MTp2I-unsplash_d8737b41.jpg',
  ceiling: '/src/assets/images/service_ceiling_interior_1798089363620.jpg',
  kitchen: '/src/assets/images/service_kitchen_drain_1798089362644.jpg',
  pipe: '/src/assets/images/service_pipe_manifold_1798089365513.jpg',
  bath: '/src/assets/images/service_luxury_bath_1798089365848.jpg',
  inspection: '/src/assets/images/inspection_ceiling_leak_1798089364931.jpg',
};

function makeDiagnosticSvgDataUrl(title: string, subtitle: string, meta: string, variant: 'thermal' | 'endoscope' | 'pressure' | 'tile'): string {
  let body = '';
  if (variant === 'thermal') {
    body = `
      <defs>
        <radialGradient id="coldSpot" cx="56%" cy="46%" r="36%">
          <stop offset="0%" stop-color="#e5e5e5" stop-opacity="0.95"/>
          <stop offset="35%" stop-color="#737373" stop-opacity="0.7"/>
          <stop offset="70%" stop-color="#262626" stop-opacity="0.9"/>
          <stop offset="100%" stop-color="#0a0a0a" stop-opacity="1"/>
        </radialGradient>
      </defs>
      <rect width="800" height="600" fill="url(#coldSpot)"/>
      <g stroke="rgba(255,255,255,0.14)" stroke-width="1" fill="none">
        <line x1="0" y1="150" x2="800" y2="150"/>
        <line x1="0" y1="300" x2="800" y2="300"/>
        <line x1="0" y1="450" x2="800" y2="450"/>
        <line x1="200" y1="0" x2="200" y2="600"/>
        <line x1="400" y1="0" x2="400" y2="600"/>
        <line x1="600" y1="0" x2="600" y2="600"/>
      </g>
      <circle cx="448" cy="276" r="68" fill="none" stroke="rgba(255,255,255,0.7)" stroke-width="1.5" stroke-dasharray="6 4"/>
      <line x1="448" y1="194" x2="448" y2="358" stroke="rgba(255,255,255,0.45)" stroke-width="1"/>
      <line x1="366" y1="276" x2="530" y2="276" stroke="rgba(255,255,255,0.45)" stroke-width="1"/>
      <text x="530" y="268" fill="#ffffff" font-family="monospace" font-size="16">16.4°C</text>
      <text x="530" y="290" fill="#a3a3a3" font-family="sans-serif" font-size="13">결로/누수 의심 지점</text>
    `;
  } else if (variant === 'endoscope') {
    body = `
      <rect width="800" height="600" fill="#0d0d0d"/>
      <radialGradient id="pipeCore" cx="50%" cy="50%" r="45%">
        <stop offset="0%" stop-color="#050505"/>
        <stop offset="55%" stop-color="#222222"/>
        <stop offset="82%" stop-color="#525252"/>
        <stop offset="100%" stop-color="#171717"/>
      </radialGradient>
      <circle cx="400" cy="290" r="215" fill="url(#pipeCore)" stroke="rgba(255,255,255,0.22)" stroke-width="2"/>
      <circle cx="400" cy="290" r="145" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>
      <circle cx="400" cy="290" r="82" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="1"/>
      <path d="M235 372 Q340 318 400 355 T565 362" fill="none" stroke="#d4d4d4" stroke-width="18" stroke-linecap="round" opacity="0.55"/>
      <path d="M260 392 Q360 352 540 390" fill="none" stroke="#a3a3a3" stroke-width="10" stroke-linecap="round" opacity="0.4"/>
      <circle cx="400" cy="290" r="228" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="1" stroke-dasharray="4 6"/>
      <text x="580" y="130" fill="#e5e5e5" font-family="monospace" font-size="15">50mm PVC</text>
      <text x="580" y="152" fill="#a3a3a3" font-family="sans-serif" font-size="13">유지 슬러지 적체</text>
    `;
  } else if (variant === 'pressure') {
    body = `
      <rect width="800" height="600" fill="#0b0b0b"/>
      <g stroke="rgba(255,255,255,0.08)" stroke-width="1">
        <line x1="80" y1="140" x2="720" y2="140"/>
        <line x1="80" y1="240" x2="720" y2="240"/>
        <line x1="80" y1="340" x2="720" y2="340"/>
        <line x1="80" y1="440" x2="720" y2="440"/>
      </g>
      <polyline points="90,175 210,178 310,215 430,278 550,342 690,418" fill="none" stroke="#ffffff" stroke-width="2.5"/>
      <circle cx="90" cy="175" r="5" fill="#ffffff"/>
      <circle cx="430" cy="278" r="5" fill="#ffffff"/>
      <circle cx="690" cy="418" r="5" fill="#a3a3a3"/>
      <text x="90" y="155" fill="#ffffff" font-family="monospace" font-size="14">4.2 bar</text>
      <text x="580" y="395" fill="#a3a3a3" font-family="monospace" font-size="14">2.8 bar (-1.4)</text>
      <text x="90" y="476" fill="#737373" font-family="sans-serif" font-size="13">0분</text>
      <text x="390" y="476" fill="#737373" font-family="sans-serif" font-size="13">15분</text>
      <text x="670" y="476" fill="#737373" font-family="sans-serif" font-size="13">30분</text>
    `;
  } else {
    body = `
      <rect width="800" height="600" fill="#101010"/>
      <g stroke="rgba(255,255,255,0.16)" stroke-width="1" fill="none">
        <rect x="90" y="90" width="206" height="190"/>
        <rect x="296" y="90" width="208" height="190"/>
        <rect x="504" y="90" width="206" height="190"/>
        <rect x="90" y="280" width="206" height="190"/>
        <rect x="296" y="280" width="208" height="190"/>
        <rect x="504" y="280" width="206" height="190"/>
      </g>
      <ellipse cx="400" cy="340" rx="108" ry="62" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.45)" stroke-dasharray="6 4"/>
      <circle cx="400" cy="336" r="24" fill="none" stroke="#ffffff" stroke-width="2"/>
      <text x="400" y="242" text-anchor="middle" fill="#e5e5e5" font-family="sans-serif" font-size="15">양변기 정심 플랜지 밀폐 이탈 구간</text>
    `;
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600">
    ${body}
    <rect x="0" y="510" width="800" height="90" fill="rgba(0,0,0,0.82)"/>
    <line x1="0" y1="510" x2="800" y2="510" stroke="rgba(255,255,255,0.18)" stroke-width="1"/>
    <text x="36" y="548" fill="#ffffff" font-family="sans-serif" font-size="18" font-weight="600">${title}</text>
    <text x="36" y="576" fill="#a3a3a3" font-family="sans-serif" font-size="14">${subtitle}</text>
    <text x="764" y="562" text-anchor="end" fill="#d4d4d4" font-family="monospace" font-size="13">${meta}</text>
  </svg>`;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export const DIAGNOSTIC_PHOTOS = {
  thermalCeiling: makeDiagnosticSvgDataUrl(
    '열화상 수분 분포 측정',
    '천장 매립등 주변 온도 편차 확인 (평균 -4.2°C)',
    'HH-IR 2026',
    'thermal'
  ),
  endoscopeDrain: makeDiagnosticSvgDataUrl(
    '배관 내시경 정밀 진단',
    '주방 싱크대 하부 50mm 횡주관 유지류 고착 구간',
    'HH-CAM 18.5m',
    'endoscope'
  ),
  pressureLoss: makeDiagnosticSvgDataUrl(
    '난방 배관 공압 테스트',
    '30분간 압력 강하 추이 기록 (미세 누수 확인)',
    '4.2 -> 2.8 BAR',
    'pressure'
  ),
  toiletFlange: makeDiagnosticSvgDataUrl(
    '위생설비 하부 누수 도식',
    '양변기 백시멘트 균열 및 오수 플랜지 틈새 확인',
    'WC-BASE 01',
    'tile'
  ),
};

export const FONT_STACKS: Record<FontFamilyKey, { label: string; css: string; description: string }> = {
  pretendard: {
    label: 'Pretendard',
    css: "'Pretendard Variable', 'Pretendard', -apple-system, BlinkMacSystemFont, 'Noto Sans KR', sans-serif",
    description: '모던하고 정교한 시그니처 고딕',
  },
  'noto-sans-kr': {
    label: 'Noto Sans KR',
    css: "'Noto Sans KR', -apple-system, BlinkMacSystemFont, sans-serif",
    description: '안정적인 가독성의 표준 본문체',
  },
  spoqa: {
    label: 'Spoqa Han Sans Neo',
    css: "'Spoqa Han Sans', 'Spoqa Han Sans Neo', 'Noto Sans KR', sans-serif",
    description: '숫자와 표에 강한 기하학 고딕',
  },
  'gowun-batang': {
    label: '고운바탕',
    css: "'Gowun Batang', 'Noto Serif KR', Georgia, serif",
    description: '클래식한 건축 에디토리얼 명조체',
  },
};

export const RADIUS_VALUES: Record<RadiusPreset, { label: string; css: string }> = {
  sharp: { label: '각진 럭셔리 (0px)', css: '0px' },
  subtle: { label: '미니멀 소프트 (6px)', css: '6px' },
  rounded: { label: '둥근 모던 (12px)', css: '12px' },
};

export const THEME_PRESETS: Array<{ id: string; name: string; description: string; theme: SiteThemeConfig }> = [
  {
    id: 'signature-bw',
    name: '시그니처 블랙 & 화이트',
    description: '순수 블랙과 순백색 대비의 하이엔드 건축 스튜디오 무드',
    theme: {
      presetId: 'signature-bw',
      background: '#000000',
      surface: '#0A0A0A',
      surfaceAlt: '#121212',
      text: '#FFFFFF',
      muted: '#A3A3A3',
      border: 'rgba(255,255,255,0.15)',
      accent: '#FFFFFF',
      accentForeground: '#000000',
      fontFamily: 'pretendard',
      fontScale: 1,
      radiusPreset: 'sharp',
    },
  },
  {
    id: 'dark-slate',
    name: '다크 슬레이트',
    description: '차분한 블루그레이 톤의 엔지니어링 스튜디오 테마',
    theme: {
      presetId: 'dark-slate',
      background: '#0B0F14',
      surface: '#111820',
      surfaceAlt: '#18212C',
      text: '#F1F5F9',
      muted: '#94A3B8',
      border: 'rgba(226,232,240,0.14)',
      accent: '#E2E8F0',
      accentForeground: '#0B0F14',
      fontFamily: 'pretendard',
      fontScale: 1,
      radiusPreset: 'subtle',
    },
  },
  {
    id: 'modern-white',
    name: '모던 화이트 라이트',
    description: '밝고 정갈한 갤러리 감성의 화이트 & 잉크 블랙 테마',
    theme: {
      presetId: 'modern-white',
      background: '#FAFAFA',
      surface: '#FFFFFF',
      surfaceAlt: '#F2F2F2',
      text: '#111111',
      muted: '#525252',
      border: 'rgba(17,17,17,0.14)',
      accent: '#111111',
      accentForeground: '#FFFFFF',
      fontFamily: 'pretendard',
      fontScale: 1,
      radiusPreset: 'sharp',
    },
  },
];

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  business: {
    companyName: '한해누수설비',
    slogan: '합리적인 비용으로 중개 수수료나 거품 없이 대표가 직접 현장에 방문해 꼼꼼하게 시공해 드립니다.',
    representative: '이진우',
    businessNumber: '808-20-02768',
    licenseNumber: '',
    address: '대전광역시 중구 유천동 209-85',
    email: 'hanhae262@naver.com',
    hours: '평일·토요일 08:00 – 20:00 (긴급 누수 연중무휴 24시 접수)',
    serviceAreas: '대전 · 세종 · 충청',
  },
  hero: {
    kicker: '누수탐지 · 배관공사 · 하수구막힘',
    headline: '보이지 않는 누수\n정확한 탐지로 해결합니다.',
    subheadline: '불필요한 굴착 없이 원인을 정확히 찾아내어 완벽하게 복구합니다.',
    primaryCta: '사진으로 1분 견적받기',
    secondaryCta: '시공사례 보기',
    imageUrl: GENERATED_IMAGES.hero,
    stats: [
      { label: '누수탐지 평균 해결 시간', value: '2.4시간' },
      { label: '누적 정밀 시공 건수', value: '1,000건+' },
      { label: '시공 후 무상 보증', value: '최대 2년' },
      { label: '평균 견적 회신 속도', value: '30분 이내' },
    ],
  },
  services: [
    {
      id: 'srv-leak',
      number: '01',
      title: '정밀 누수탐지',
      subtitle: '청음식 · 가스식 · 열화상 첨단 탐지',
      description: '바닥과 벽체를 임의로 파쇄하지 않습니다. 공압 테스트, 추적 가스, 고정밀 청음기, 열화상 카메라를 교차 적용해 직수·온수·난방 배관의 미세 누수 지점을 1cm 오차 범위 내로 특정합니다.',
      imageUrl: GENERATED_IMAGES.ceiling,
      methods: ['디지털 공압 누설 검사', '수소·질소 추적 가스 탐지', '열화상 수분 분포 매핑', '일상생활배상책임 서류 발급'],
    },
    {
      id: 'srv-drain',
      number: '02',
      title: '하수구 막힘 해결',
      subtitle: '배관 내시경 정밀 진단 및 완전 세정',
      description: '단순 관통 작업이 아닌 내시경 카메라로 배관 내부 슬러지, 기름 덩어리, 이물질 상태를 고객과 함께 확인합니다. 정밀 배관 세정으로 신축 당시 수준의 배수 구경을 회복시킵니다.',
      imageUrl: GENERATED_IMAGES.kitchen,
      methods: ['HD 배관 내시경 녹화 진단', '주방·오수 횡주관 배관 세정', '배관 스케일링 및 악취 차단', '역류 방지 트랩 정밀 시공'],
    },
    {
      id: 'srv-pipe',
      number: '03',
      title: '노후 배관 교체 및 설비 공사',
      subtitle: '수도 · 난방 · 오배수 배관 전면 리뉴얼',
      description: '반복되는 누수와 수압 저하의 근본 원인인 노후 동관·백관·PB 배관을 고내구성 스테인리스 및 에이콘·XL 정품 자재로 교체합니다. 분배기 교체와 정밀 수압 조정까지 일괄 시공합니다.',
      imageUrl: GENERATED_IMAGES.pipe,
      methods: ['노후 수도·온수 배관 전면 교체', '난방 분배기 및 밸브 유닛 교체', '수압 감압밸브·부스터 세팅', '시공 후 압력 유지 성적서 제공'],
    },
    {
      id: 'srv-bath',
      number: '04',
      title: '위생설비 시공',
      subtitle: '양변기 · 세면대 · 수전 · 매립 설비',
      description: '주거 및 상업 공간에 어울리는 수입·국산 도기, 매립 수전, 벽걸이 양변기, 자동 배수 시스템을 수평·구배·방수 기준에 맞춰 정교하게 시공합니다.',
      imageUrl: GENERATED_IMAGES.bath,
      methods: ['수입 벽걸이·일체형 양변기 설치', '매립 수전·샤워 밸브 정밀 배관', '세면대 트랩 및 하부 누수 보수', '실리콘·백시멘트 항균 마감'],
    },
  ],
  portfolios: [],
  reviews: [],
  theme: THEME_PRESETS[0].theme,
  seo: {
    title: '한해누수설비 | 정밀 누수탐지·배관공사·온라인 사진 견적',
    description: '보이지 않는 물의 흐름까지 정밀하게 진단하는 하이엔드 설비 스튜디오, 한해누수설비. 청음·가스·열화상 누수탐지, 하수구 막힘 해결, 노후 배관 교체 및 사진 기반 온라인 견적 서비스를 제공합니다.',
    keywords: '한해누수설비, 누수탐지, 대전누수, 하수구막힘, 배관공사, 위생설비, 온라인견적',
    ogImage: GENERATED_IMAGES.hero,
  },
  social: {
    phone: {
      enabled: true,
      url: 'tel:01040858941',
      label: '010-4085-8941',
    },
    kakao: {
      enabled: false,
      url: 'https://pf.kakao.com/',
      label: '카카오톡 채널 상담',
    },
    naverBlog: {
      enabled: false,
      url: 'https://blog.naver.com/',
      label: '네이버 블로그',
    },
    instagram: {
      enabled: false,
      url: 'https://instagram.com/',
      label: '인스타그램',
    },
    youtube: {
      enabled: false,
      url: 'https://youtube.com/',
      label: '유튜브',
    },
  },
  formspreeUrl: 'https://formspree.io/f/mljnokgv',
};

export const DEFAULT_QUOTES: QuoteRequest[] = [
  {
    id: 'q-001',
    code: 'HH-2026-001',
    createdAt: '2026-12-23T09:30:00+09:00',
    customerName: '김민수',
    phone: '010-4821-7390',
    address: '서울특별시 강남구 역삼동 718-12 204호',
    serviceType: '정밀 누수탐지',
    description: '어제 저녁부터 거실 천장 매립등 틈으로 물방울이 10분에 한 방울씩 떨어지고, 인접 벽지 상단이 축축하게 젖어 변색되었습니다. 윗집과 관리사무소 확인 전 정확한 원인 진단과 예상 비용 견적을 먼저 받고 싶습니다.',
    preferredDate: '2026-12-24',
    status: 'pending',
    photos: [
      {
        id: 'p-101',
        name: '거실_천장_누수_현장.jpg',
        dataUrl: GENERATED_IMAGES.inspection,
        caption: '매립등 테두리 수분 흔적 및 수분측정기 확인 사진',
      },
      {
        id: 'p-102',
        name: '열화상_진단_참고.svg',
        dataUrl: DIAGNOSTIC_PHOTOS.thermalCeiling,
        caption: '천장 모서리 주변 온도 분포 참고 이미지',
      },
    ],
  },
  {
    id: 'q-002',
    code: 'HH-2026-002',
    createdAt: '2026-12-21T14:15:00+09:00',
    customerName: '이서연',
    phone: '010-9134-5528',
    address: '경기도 성남시 분당구 정자동 105동 1203호',
    serviceType: '하수구 막힘 해결',
    description: '싱크대에 물을 많이 버리면 바닥 배수구 쪽으로 거품과 함께 역류가 발생하며, 저녁마다 하수구 악취가 올라옵니다. 배관 내시경 확인 및 정밀 세정 기준 견적 부탁드립니다.',
    preferredDate: '2026-12-24',
    status: 'sent',
    photos: [
      {
        id: 'p-201',
        name: '주방_싱크대_전체.jpg',
        dataUrl: GENERATED_IMAGES.kitchen,
        caption: '주방 싱크대 및 하부 작업 공간',
      },
      {
        id: 'p-202',
        name: '배관_내시경_상태.svg',
        dataUrl: DIAGNOSTIC_PHOTOS.endoscopeDrain,
        caption: '기존 방문 점검 시 안내받은 횡주관 슬러지 구간 도식',
      },
    ],
    quotation: {
      issuedAt: '2026-12-21T15:05:00+09:00',
      validUntil: '2027-01-05',
      includeVat: true,
      estimatedDuration: '약 2시간 ~ 2시간 30분 (당일 완료)',
      warrantyPeriod: '시공일로부터 1년 무상 재점검 보증',
      discountAmount: 20000,
      directorNote: '첨부해 주신 주방 구조와 증상을 검토한 결과, 싱크대 하부 횡주관 내 유지류 고착으로 인한 역류 가능성이 높습니다. HD 내시경 진단으로 정확한 폐색 구간을 함께 확인한 뒤 배관 정밀 세정과 악취 차단 트랩 점검까지 일괄 진행해 드리겠습니다. 현장 상황에 따라 추가 굴착이 필요할 경우 사전 동의 없이 진행하지 않습니다.',
      items: [
        { id: 'li-1', name: 'HD 배관 내시경 정밀 진단 및 녹화', spec: '1회 (전·후 영상 제공)', quantity: 1, unitPrice: 80000 },
        { id: 'li-2', name: '주방 횡주관 배관 정밀 세정', spec: '50mm 배관 / 약 15m 기준', quantity: 1, unitPrice: 280000 },
        { id: 'li-3', name: '싱크대 배수 호스 및 트랩 패킹 교체', spec: '국산 정품 항균 자재', quantity: 1, unitPrice: 60000 },
        { id: 'li-4', name: '현장 출장 및 기본 보양 작업', spec: '분당·성남 지역', quantity: 1, unitPrice: 30000 },
      ],
    },
  },
  {
    id: 'q-003',
    code: 'HH-2026-003',
    createdAt: '2026-12-18T11:00:00+09:00',
    customerName: '박준호',
    phone: '010-2745-8812',
    address: '서울특별시 마포구 합정동 392-5 3층',
    serviceType: '위생설비 시공',
    description: '안방 화장실 양변기 바닥 테두리에서 미세하게 물이 새어 나오고 백시멘트가 갈라져 있습니다. 양변기 탈거 후 정심 플랜지 교체 및 재시공, 방수 실리콘 마감까지 깔끔하게 진행하고 싶습니다.',
    preferredDate: '2026-12-20',
    status: 'confirmed',
    confirmedAt: '2026-12-19T10:20:00+09:00',
    photos: [
      {
        id: 'p-301',
        name: '욕실_양변기_전경.jpg',
        dataUrl: GENERATED_IMAGES.bath,
        caption: '안방 욕실 위생설비 현황 사진',
      },
      {
        id: 'p-302',
        name: '하부_플랜지_점검도.svg',
        dataUrl: DIAGNOSTIC_PHOTOS.toiletFlange,
        caption: '양변기 바닥 밀폐 이탈 의심 부위 표시',
      },
    ],
    quotation: {
      issuedAt: '2026-12-18T13:20:00+09:00',
      validUntil: '2027-01-02',
      includeVat: true,
      estimatedDuration: '약 2시간 (당일 사용 가능: 4시간 후)',
      warrantyPeriod: '시공일로부터 2년 무상 A/S 보증',
      discountAmount: 0,
      directorNote: '정품 편심/정심 고무 플랜지로 교체 후 수평 레이저 정렬을 맞춰 재설치합니다. 기존 갈라진 백시멘트는 타일 손상 없이 완전 제거한 뒤 곰팡이 방지 항균 실리콘으로 깔끔하게 마감해 드립니다.',
      items: [
        { id: 'li-31', name: '양변기 탈거 및 재설치 공임', spec: '고급 도기 보호 시공', quantity: 1, unitPrice: 180000 },
        { id: 'li-32', name: '정품 정심 플랜지 및 고정 부속 교체', spec: '고내구성 실링 링 포함', quantity: 1, unitPrice: 55000 },
        { id: 'li-33', name: '기존 백시멘트 제거 및 항균 실리콘 마감', spec: '친환경 바이오 실란트', quantity: 1, unitPrice: 65000 },
        { id: 'li-34', name: '오수관 통수 및 누수 최종 점검', spec: '포함', quantity: 1, unitPrice: 0 },
      ],
    },
  },
];
