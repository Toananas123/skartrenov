import { useState } from 'react';
import { Home } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
}

export function SafeImage({ src, alt, className = '', loading = 'lazy' }: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#2E3034] via-[#232323] to-[#3B2110] text-white p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Home className="w-10 h-10 text-[#F96D14] mb-3 opacity-90" strokeWidth={1.5} />
        <p className="text-sm font-medium text-neutral-200 max-w-xs">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
