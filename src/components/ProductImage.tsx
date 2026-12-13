import { useState } from 'react';
import { PumpkinMark } from './BrandIcons';

interface ProductImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  priority?: boolean;
  fallbackLabel?: string;
}

export function ProductImage({
  src,
  alt,
  width,
  height,
  className = '',
  priority = false,
  fallbackLabel = 'Foto Egg Roll Waluh PumpkinutFood',
}: ProductImageProps) {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading');

  if (status === 'error') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-[#FEF3C7] text-[#2D1810] p-6 text-center ${className}`}
      >
        <PumpkinMark className="w-10 h-10" />
        <p className="font-display font-bold text-sm">{fallbackLabel}</p>
        <p className="text-xs text-[#5E3E31]">Gambar tidak dapat dimuat</p>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#FEF3C7]/60">
      {status === 'loading' && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#FEF3C7]/70"
        />
      )}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        onLoad={() => setStatus('loaded')}
        onError={() => setStatus('error')}
        className={`w-full h-full object-cover transition-opacity duration-300 ${
          status === 'loaded' ? 'opacity-100' : 'opacity-0'
        } ${className}`}
      />
    </div>
  );
}
