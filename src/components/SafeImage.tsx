import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  title: string;
  className?: string;
}

export function SafeImage({ src, alt, title, className = '' }: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#ECECE7] via-[#E2E2DC] to-[#D6D6CE] text-[#4A4A46] p-6 text-center ${className}`}
      >
        <ImageIcon className="w-7 h-7 mb-2.5 opacity-60" strokeWidth={1.5} aria-hidden="true" />
        <span className="font-display text-sm font-semibold tracking-tight text-[#1A1A18] max-w-xs">
          {title}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
