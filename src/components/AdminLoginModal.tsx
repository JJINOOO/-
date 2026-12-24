import React, { useState } from 'react';
import { X, Lock, ArrowRight } from 'lucide-react';

interface AdminLoginModalProps {
  companyName: string;
  onClose: () => void;
  onLoginSuccess: () => void;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({
  companyName,
  onClose,
  onLoginSuccess,
}) => {
  const [adminId, setAdminId] = useState('admin');
  const [password, setPassword] = useState('hanhae2026');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminId.trim() || !password.trim()) {
      setError('아이디와 비밀번호를 입력해 주세요.');
      return;
    }
    if (adminId.trim() === 'admin' && password.trim() === 'hanhae2026') {
      onLoginSuccess();
    } else {
      setError('데모 계정(admin / hanhae2026) 또는 아래 원클릭 접속 버튼을 이용해 주세요.');
    }
  };

  return (
    <div
      className="no-print fixed inset-0 z-[100] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-neutral-950 text-white border border-white/15 p-7 md:p-9 animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between mb-7">
          <div>
            <div className="flex items-center gap-2 text-xs text-neutral-400 mb-2">
              <Lock className="w-3.5 h-3.5" />
              <span>관리자 전용</span>
            </div>
            <h2 className="text-xl font-semibold tracking-tight">{companyName} CMS 접속</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="로그인 창 닫기"
            className="text-neutral-400 hover:text-white p-1 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs text-neutral-400 mb-1.5">관리자 아이디</label>
            <input
              type="text"
              value={adminId}
              onChange={(e) => {
                setAdminId(e.target.value);
                setError('');
              }}
              className="w-full px-3.5 py-2.5 text-sm bg-black border border-white/15 text-white focus:border-white focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs text-neutral-400 mb-1.5">비밀번호</label>
            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError('');
              }}
              className="w-full px-3.5 py-2.5 text-sm bg-black border border-white/15 text-white focus:border-white focus:outline-none"
            />
          </div>

          {error && <p className="text-xs text-neutral-300 bg-white/10 px-3 py-2">{error}</p>}

          <button
            type="submit"
            className="w-full py-3 text-sm font-medium bg-white text-black hover:bg-neutral-200 transition-colors cursor-pointer"
          >
            로그인
          </button>
        </form>

        <div className="mt-5 pt-5 border-t border-white/10">
          <button
            type="button"
            onClick={onLoginSuccess}
            className="w-full inline-flex items-center justify-center gap-2 py-3 text-xs font-medium text-white border border-white/25 hover:bg-white/10 transition-colors cursor-pointer"
          >
            <span>데모용 원클릭 관리자 접속</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <p className="text-[11px] text-neutral-500 text-center mt-2.5 tabular-nums">
            기본 계정: admin / hanhae2026
          </p>
        </div>
      </div>
    </div>
  );
};
