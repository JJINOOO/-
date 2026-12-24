import React, { useState } from 'react';
import { Droplets } from 'lucide-react';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  onClick?: () => void;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackLabel,
  onClick,
}) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        onClick={onClick}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-neutral-900 via-neutral-950 to-black text-neutral-400 border border-white/10 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Droplets className="w-7 h-7 opacity-40 mb-2" strokeWidth={1.5} />
        <span className="text-xs tracking-wide opacity-60 px-4 text-center">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      onClick={onClick}
      className={className}
      loading="lazy"
    />
  );
};
