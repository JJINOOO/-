import React from 'react';

interface OfficialSealProps {
  companyName?: string;
  size?: number;
  className?: string;
}

/**
 * 한해누수설비 공식 직인 SVG (견적서 인쇄/웹 열람용)
 */
export const OfficialSeal: React.FC<OfficialSealProps> = ({
  companyName = '한해누수설비',
  size = 64,
  className = '',
}) => {
  const shortName = companyName.replace(/\s+/g, '');
  const line1 = shortName.slice(0, 3) || '한해';
  const line2 = shortName.slice(3, 6) || '설비';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      role="img"
      aria-label={`${companyName} 공식 직인`}
      className={`select-none ${className}`}
    >
      <circle cx="50" cy="50" r="46" fill="none" stroke="#B91C1C" strokeWidth="3.5" opacity="0.88" />
      <circle cx="50" cy="50" r="40" fill="none" stroke="#B91C1C" strokeWidth="1.2" opacity="0.72" />
      <text
        x="50"
        y="40"
        textAnchor="middle"
        fill="#B91C1C"
        fontFamily="'Gowun Batang', 'Noto Serif KR', serif"
        fontSize="16"
        fontWeight="700"
        letterSpacing="2"
        opacity="0.9"
      >
        {line1}
      </text>
      <text
        x="50"
        y="61"
        textAnchor="middle"
        fill="#B91C1C"
        fontFamily="'Gowun Batang', 'Noto Serif KR', serif"
        fontSize="16"
        fontWeight="700"
        letterSpacing="2"
        opacity="0.9"
      >
        {line2}
      </text>
      <text
        x="50"
        y="79"
        textAnchor="middle"
        fill="#B91C1C"
        fontFamily="'Gowun Batang', 'Noto Serif KR', serif"
        fontSize="11.5"
        fontWeight="700"
        letterSpacing="2.5"
        opacity="0.88"
      >
        대표인
      </text>
    </svg>
  );
};
