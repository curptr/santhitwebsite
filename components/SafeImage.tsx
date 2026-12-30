'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Building2 } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  aspectClassName?: string;
  sizes: string;
  priority?: boolean;
  fallbackTitle: string;
}

export default function SafeImage({
  src,
  alt,
  aspectClassName = 'aspect-video',
  sizes,
  priority = false,
  fallbackTitle,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative w-full ${aspectClassName} overflow-hidden bg-light-surface-container-low`}
    >
      {hasError ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-light-secondary-container/60 via-light-surface-container-low to-brand-green-soft/60 p-6 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-light-surface-container-lowest text-brand-navy border border-light-outline-variant">
            <Building2 className="h-6 w-6" aria-hidden="true" />
          </div>
          <p className="font-title text-sm font-semibold text-brand-navy max-w-xs">
            {fallbackTitle}
          </p>
        </div>
      ) : (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          referrerPolicy="no-referrer"
          className="object-cover transition-transform duration-500 ease-out hover:scale-[1.02]"
          onError={() => setHasError(true)}
        />
      )}
    </div>
  );
}
