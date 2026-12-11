'use client';

import React, { useState } from 'react';
import Image, { type StaticImageData } from 'next/image';
import { Sprout } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SafeImageProps {
  src: StaticImageData;
  alt: string;
  className?: string;
  containerClassName?: string;
  priority?: boolean;
  sizes?: string;
  fill?: boolean;
}

export function SafeImage({
  src,
  alt,
  className,
  containerClassName,
  priority = false,
  sizes = '(max-width: 768px) 100vw, 50vw',
  fill = true,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          'flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#174C35] to-[#202A25] p-6 text-center text-[#F7F5EC]',
          containerClassName
        )}
      >
        <Sprout className="h-8 w-8 text-[#F7F5EC]/80" aria-hidden="true" />
        <p className="max-w-xs text-sm text-[#F7F5EC]/85">{alt}</p>
      </div>
    );
  }

  return (
    <div className={cn('relative overflow-hidden bg-[#174C35]/10', containerClassName)}>
      <Image
        src={src}
        alt={alt}
        fill={fill}
        priority={priority}
        sizes={sizes}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={cn('object-cover', className)}
      />
    </div>
  );
}
