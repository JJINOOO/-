import React, { useEffect, useRef, useState } from 'react';
import { Upload, X, Check } from 'lucide-react';
import { QuotePhoto, QuoteRequest, ServiceItem } from '../types';
import { compressImageFile } from '../utils/storage';
import { submitQuoteToFormspree } from '../utils/formspree';

interface QuoteFormSectionProps {
  services: ServiceItem[];
  preselectedService: string;
  formspreeUrl: string;
  onSubmitQuote: (payload: Omit<QuoteRequest, 'id' | 'code' | 'createdAt' | 'status'>) => QuoteRequest;
  onToast: (type: 'success' | 'error' | 'info', message: string) => void;
}

export const QuoteFormSection: React.FC<QuoteFormSectionProps> = ({
  services,
  preselectedService,
  formspreeUrl,
  onSubmitQuote,
  onToast,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [serviceType, setServiceType] = useState(services[0]?.title || '정밀 누수탐지');
  const [customService, setCustomService] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [description, setDescription] = useState('');
  const [photos, setPhotos] = useState<QuotePhoto[]>([]);
  const [photoFiles, setPhotoFiles] = useState<Record<string, File>>({});
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedQuote, setSubmittedQuote] = useState<QuoteRequest | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setServiceType(preselectedService);
    }
  }, [preselectedService]);

  const handleFiles = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    const remaining = 5 - photos.length;
    if (remaining <= 0) {
      onToast('info', '현장 사진은 최대 5장까지 첨부할 수 있습니다.');
      return;
    }

    const targets = Array.from(fileList)
      .filter((f) => f.type.startsWith('image/'))
      .slice(0, remaining);

    if (targets.length === 0) {
      onToast('error', '이미지 파일(JPG, PNG, WEBP 등)만 업로드할 수 있습니다.');
      return;
    }

    setIsUploading(true);
    try {
      const uploaded: QuotePhoto[] = [];
      const newFiles: Record<string, File> = {};
      for (const file of targets) {
        const dataUrl = await compressImageFile(file);
        const id = `up-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
        uploaded.push({
          id,
          name: file.name,
          dataUrl,
        });
        newFiles[id] = file;
      }
      setPhotos((prev) => [...prev, ...uploaded]);
      setPhotoFiles((prev) => ({ ...prev, ...newFiles }));
      onToast('success', `${uploaded.length}장의 사진이 추가되었습니다.`);
    } catch {
      onToast('error', '사진 처리 중 오류가 발생했습니다. 다시 시도해 주세요.');
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const removePhoto = (id: string) => {
    setPhotos((prev) => prev.filter((p) => p.id !== id));
    setPhotoFiles((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (!customerName.trim()) {
      onToast('error', '고객 성함을 입력해 주세요.');
      return;
    }
    const phoneDigits = phone.replace(/[^0-9]/g, '');
    if (phoneDigits.length < 9) {
      onToast('error', '정확한 연락처를 입력해 주세요.');
      return;
    }
    if (!address.trim()) {
      onToast('error', '방문 지역 또는 주소를 입력해 주세요.');
      return;
    }
    if (!description.trim()) {
      onToast('error', '증상 상세 설명을 간단히 작성해 주세요.');
      return;
    }
    if (photos.length === 0) {
      onToast('error', '정확한 진단을 위해 현장 사진을 최소 1장 이상 첨부해 주세요.');
      return;
    }

    const resolvedServiceType =
      serviceType === '기타' && customService.trim()
        ? `기타 (${customService.trim()})`
        : serviceType;

    setIsSubmitting(true);
    try {
      const created = onSubmitQuote({
        customerName: customerName.trim(),
        phone: phone.trim(),
        address: address.trim(),
        serviceType: resolvedServiceType,
        preferredDate: preferredDate || undefined,
        description: description.trim(),
        photos,
      });

      const attachedFiles = photos.map((p) => photoFiles[p.id]).filter(Boolean);
      if (formspreeUrl.trim()) {
        const result = await submitQuoteToFormspree(formspreeUrl, created, attachedFiles);
        if (result.ok) {
          onToast('success', '견적 요청이 성공적으로 전송되었습니다.');
        } else {
          onToast(
            'info',
            `견적 요청이 접수되었습니다. (외부 전송 지연: ${result.error || '네트워크 확인 필요'})`
          );
        }
      } else {
        onToast('success', '사진 견적 요청이 등록되었습니다.');
      }

      setSubmittedQuote(created);
      setCustomerName('');
      setPhone('');
      setAddress('');
      setCustomService('');
      setPreferredDate('');
      setDescription('');
      setPhotos([]);
      setPhotoFiles({});
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="quote"
      className="py-24 md:py-32"
      style={{
        backgroundColor: 'var(--site-bg)',
        borderBottom: '1px solid var(--site-border)',
      }}
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Editorial Intro */}
          <div className="lg:col-span-5">
            <p
              className="text-xs tracking-[0.08em] mb-3"
              style={{ color: 'var(--site-muted)' }}
            >
              온라인 간편 견적
            </p>
            <h2
              className="text-2xl md:text-4xl font-semibold tracking-tight leading-tight mb-6"
              style={{ color: 'var(--site-text)' }}
            >
              현장 사진 몇 장으로<br />공식 견적서를 받아보세요.
            </h2>
            <p
              className="text-sm md:text-base leading-relaxed mb-10"
              style={{ color: 'var(--site-muted)' }}
            >
              출장 전 증상 사진과 설명을 남겨주시면 대표가 직접 검토하여 항목별 예상 견적서와 시공 소요 시간을 발송해 드립니다.
            </p>

            <ol className="space-y-5 pt-6" style={{ borderTop: '1px solid var(--site-border)' }}>
              {[
                { step: '01', title: '증상 사진 첨부', desc: '젖은 벽면, 천장, 싱크대 하부, 배관 부위 사진 1~5장 업로드' },
                { step: '02', title: '현장 사진 검토 및 견적 산출', desc: '첨부하신 사진과 증상을 바탕으로 예상 견적서를 작성합니다' },
                { step: '03', title: '견적서 발송 및 방문 조율', desc: '남겨주신 연락처로 공식 견적서와 시공 일정을 안내해 드립니다' },
              ].map((item) => (
                <li key={item.step} className="flex gap-4">
                  <span
                    className="text-xs font-mono tabular-nums pt-0.5 shrink-0"
                    style={{ color: 'var(--site-muted)' }}
                  >
                    {item.step}.
                  </span>
                  <div>
                    <p className="text-sm font-semibold" style={{ color: 'var(--site-text)' }}>
                      {item.title}
                    </p>
                    <p className="text-xs md:text-sm mt-1 leading-relaxed" style={{ color: 'var(--site-muted)' }}>
                      {item.desc}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Right Form or Success State */}
          <div className="lg:col-span-7">
            {submittedQuote ? (
              <div
                className="p-8 md:p-10 animate-fade-in"
                style={{
                  backgroundColor: 'var(--site-surface)',
                  border: '1px solid var(--site-border)',
                  borderRadius: 'var(--site-radius)',
                }}
              >
                <div className="flex items-center gap-3 mb-5">
                  <div
                    className="w-9 h-9 flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: 'var(--site-accent)',
                      color: 'var(--site-accent-fg)',
                      borderRadius: 'var(--site-radius)',
                    }}
                  >
                    <Check className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl md:text-2xl font-semibold" style={{ color: 'var(--site-text)' }}>
                    사진 견적 접수가 완료되었습니다.
                  </h3>
                </div>

                <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--site-muted)' }}>
                  첨부하신 사진과 증상을 빠르게 검토한 뒤, 남겨주신 연락처로 예상 견적서와 방문 일정을 안내해 드리겠습니다.
                </p>

                <div
                  className="p-5 mb-8 text-xs space-y-1.5"
                  style={{
                    backgroundColor: 'var(--site-bg)',
                    border: '1px solid var(--site-border)',
                    borderRadius: 'var(--site-radius)',
                    color: 'var(--site-muted)',
                  }}
                >
                  <p className="text-sm font-medium" style={{ color: 'var(--site-text)' }}>
                    {submittedQuote.customerName} 고객님 · {submittedQuote.serviceType}
                  </p>
                  <p className="tabular-nums">연락처: {submittedQuote.phone}</p>
                  <p>첨부 사진 {submittedQuote.photos.length}장 · 접수 완료</p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() => setSubmittedQuote(null)}
                    className="px-6 py-3.5 text-sm font-medium cursor-pointer transition-opacity hover:opacity-85"
                    style={{
                      backgroundColor: 'var(--site-accent)',
                      color: 'var(--site-accent-fg)',
                      borderRadius: 'var(--site-radius)',
                    }}
                  >
                    추가 문의 접수하기
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="p-6 md:p-10 space-y-6"
                style={{
                  backgroundColor: 'var(--site-surface)',
                  border: '1px solid var(--site-border)',
                  borderRadius: 'var(--site-radius)',
                }}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="q-name" className="block text-xs font-medium mb-2" style={{ color: 'var(--site-text)' }}>
                      고객명 <span style={{ color: 'var(--site-muted)' }}>*</span>
                    </label>
                    <input
                      id="q-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="예: 홍길동"
                      className="w-full px-4 py-3 text-sm bg-transparent focus:outline-none"
                      style={{
                        color: 'var(--site-text)',
                        border: '1px solid var(--site-border)',
                        borderRadius: 'var(--site-radius)',
                      }}
                    />
                  </div>
                  <div>
                    <label htmlFor="q-phone" className="block text-xs font-medium mb-2" style={{ color: 'var(--site-text)' }}>
                      연락처 <span style={{ color: 'var(--site-muted)' }}>*</span>
                    </label>
                    <input
                      id="q-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="예: 010-1234-5678"
                      className="w-full px-4 py-3 text-sm tabular-nums bg-transparent focus:outline-none"
                      style={{
                        color: 'var(--site-text)',
                        border: '1px solid var(--site-border)',
                        borderRadius: 'var(--site-radius)',
                      }}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="q-address" className="block text-xs font-medium mb-2" style={{ color: 'var(--site-text)' }}>
                    방문 지역 / 주소 <span style={{ color: 'var(--site-muted)' }}>*</span>
                  </label>
                  <input
                    id="q-address"
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="예: 대전광역시 서구 둔산동 123-45"
                    className="w-full px-4 py-3 text-sm bg-transparent focus:outline-none"
                    style={{
                      color: 'var(--site-text)',
                      border: '1px solid var(--site-border)',
                      borderRadius: 'var(--site-radius)',
                    }}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="q-service" className="block text-xs font-medium mb-2" style={{ color: 'var(--site-text)' }}>
                      시공 분야
                    </label>
                    <select
                      id="q-service"
                      value={serviceType}
                      onChange={(e) => setServiceType(e.target.value)}
                      className="w-full px-4 py-3 text-sm focus:outline-none"
                      style={{
                        backgroundColor: 'var(--site-surface-alt)',
                        color: 'var(--site-text)',
                        border: '1px solid var(--site-border)',
                        borderRadius: 'var(--site-radius)',
                      }}
                    >
                      {services.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                      <option value="기타">기타</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="q-date" className="block text-xs font-medium mb-2" style={{ color: 'var(--site-text)' }}>
                      희망 방문일 (선택)
                    </label>
                    <input
                      id="q-date"
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full px-4 py-3 text-sm tabular-nums bg-transparent focus:outline-none"
                      style={{
                        color: 'var(--site-text)',
                        border: '1px solid var(--site-border)',
                        borderRadius: 'var(--site-radius)',
                        colorScheme: 'dark',
                      }}
                    />
                  </div>
                </div>

                {serviceType === '기타' && (
                  <div className="animate-fade-in">
                    <label htmlFor="q-custom-service" className="block text-xs font-medium mb-2" style={{ color: 'var(--site-text)' }}>
                      기타 시공 분야 상세 (선택)
                    </label>
                    <input
                      id="q-custom-service"
                      type="text"
                      value={customService}
                      onChange={(e) => setCustomService(e.target.value)}
                      placeholder="예: 보일러 배관 점검, 베란다 수전 교체 등"
                      className="w-full px-4 py-3 text-sm bg-transparent focus:outline-none"
                      style={{
                        color: 'var(--site-text)',
                        border: '1px solid var(--site-border)',
                        borderRadius: 'var(--site-radius)',
                      }}
                    />
                  </div>
                )}

                <div>
                  <label htmlFor="q-desc" className="block text-xs font-medium mb-2" style={{ color: 'var(--site-text)' }}>
                    증상 상세 설명 <span style={{ color: 'var(--site-muted)' }}>*</span>
                  </label>
                  <textarea
                    id="q-desc"
                    rows={4}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="누수 위치, 발생 시점, 물방울 떨어짐 여부, 관리사무소 확인 사항 등을 자유롭게 적어주세요."
                    className="w-full px-4 py-3 text-sm bg-transparent focus:outline-none resize-y leading-relaxed"
                    style={{
                      color: 'var(--site-text)',
                      border: '1px solid var(--site-border)',
                      borderRadius: 'var(--site-radius)',
                    }}
                  />
                </div>

                {/* Multi-photo Drag & Drop Uploader */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium" style={{ color: 'var(--site-text)' }}>
                      현장 사진 업로드 (최소 1장 ~ 최대 5장) <span style={{ color: 'var(--site-muted)' }}>*</span>
                    </span>
                    <span className="text-xs tabular-nums" style={{ color: 'var(--site-muted)' }}>
                      {photos.length} / 5장
                    </span>
                  </div>

                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragging(true);
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setIsDragging(false);
                      handleFiles(e.dataTransfer.files);
                    }}
                    onClick={() => fileInputRef.current?.click()}
                    className="cursor-pointer p-8 text-center transition-colors"
                    style={{
                      backgroundColor: isDragging ? 'var(--site-surface-alt)' : 'var(--site-bg)',
                      border: `1px dashed ${isDragging ? 'var(--site-accent)' : 'var(--site-border)'}`,
                      borderRadius: 'var(--site-radius)',
                    }}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      multiple
                      className="hidden"
                      onChange={(e) => handleFiles(e.target.files)}
                    />
                    <Upload className="w-6 h-6 mx-auto mb-3 opacity-70" style={{ color: 'var(--site-text)' }} />
                    <p className="text-sm font-medium" style={{ color: 'var(--site-text)' }}>
                      {isUploading ? '사진을 최적화하여 불러오는 중...' : '클릭하거나 사진을 이곳으로 끌어다 놓으세요'}
                    </p>
                    <p className="text-xs mt-1.5" style={{ color: 'var(--site-muted)' }}>
                      JPG, PNG, WEBP 지원 · 자동 용량 최적화 적용
                    </p>
                  </div>

                  {photos.length > 0 && (
                    <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 mt-4">
                      {photos.map((photo) => (
                        <div
                          key={photo.id}
                          className="relative aspect-square overflow-hidden group"
                          style={{
                            border: '1px solid var(--site-border)',
                            borderRadius: 'var(--site-radius)',
                          }}
                        >
                          <img
                            src={photo.dataUrl}
                            alt={photo.name}
                            className="w-full h-full object-cover"
                          />
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              removePhoto(photo.id);
                            }}
                            aria-label={`${photo.name} 삭제`}
                            className="absolute top-1 right-1 w-6 h-6 bg-black/80 text-white flex items-center justify-center hover:bg-black cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isUploading || isSubmitting}
                    className="w-full py-4 text-sm font-medium transition-opacity hover:opacity-85 disabled:opacity-50 cursor-pointer"
                    style={{
                      backgroundColor: 'var(--site-accent)',
                      color: 'var(--site-accent-fg)',
                      borderRadius: 'var(--site-radius)',
                    }}
                  >
                    {isSubmitting ? '견적 요청 전송 중...' : '사진 견적 신청하기'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
