import { useEffect, useState } from 'react';
import { BookOpen } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  eager?: boolean;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  wrapperClassName = '',
  eager = false,
  fallbackTitle,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[var(--bg-tint)] text-[var(--brand-primary)] p-6 text-center border border-[var(--hairline)] ${wrapperClassName}`}
      >
        <BookOpen className="w-7 h-7 mb-2 text-[var(--accent)]" aria-hidden="true" />
        <span className="font-serif text-sm text-[var(--ink-primary)] max-w-xs">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
