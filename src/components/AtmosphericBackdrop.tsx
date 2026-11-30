import React, { useState } from 'react';

interface AtmosphericBackdropProps {
  src: string;
  alt: string;
  tone?: 'light' | 'dark' | 'soft';
  opacity?: 'subtle' | 'medium';
  objectPosition?: string;
  mask?: 'edges' | 'bottom' | 'none';
  priority?: boolean;
}

export const AtmosphericBackdrop: React.FC<AtmosphericBackdropProps> = ({
  src,
  alt,
  tone = 'light',
  opacity = 'subtle',
  objectPosition = 'center center',
  mask = 'edges',
  priority = false,
}) => {
  const [failed, setFailed] = useState(false);

  const imageOpacityClass =
    tone === 'dark'
      ? opacity === 'medium'
        ? 'opacity-28'
        : 'opacity-18'
      : opacity === 'medium'
        ? 'opacity-22'
        : 'opacity-14';

  const maskClass =
    mask === 'edges'
      ? 'mask-fade-edges'
      : mask === 'bottom'
        ? 'mask-fade-bottom'
        : '';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {!failed ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          onError={() => setFailed(true)}
          style={{ objectPosition }}
          className={`w-full h-full object-cover transition-opacity duration-500 ${imageOpacityClass} ${maskClass}`}
        />
      ) : (
        <div
          className={`w-full h-full ${
            tone === 'dark'
              ? 'bg-gradient-to-br from-[#0B1712] via-[#12261C] to-[#0B1712]'
              : 'bg-gradient-to-br from-[#F9FAF8] via-[#EEF3ED] to-[#F9FAF8]'
          }`}
        />
      )}

      {tone === 'light' && (
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#F9FAF8]/95 via-[#F9FAF8]/82 to-[#F9FAF8]/58"
        />
      )}

      {tone === 'soft' && (
        <div
          className="absolute inset-0 bg-gradient-to-b from-white/92 via-white/84 to-white/94"
        />
      )}

      {tone === 'dark' && (
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0B1712]/96 via-[#0B1712]/84 to-[#0B1712]/72"
        />
      )}
    </div>
  );
};
