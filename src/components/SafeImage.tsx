import React, { useEffect, useState } from 'react';
import { makeFallbackSvgDataUri, sanitizeImageSrc } from '../data/studioData';

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  fallbackTitle?: string;
  accentHex?: string;
}

export function SafeImage({
  src,
  alt,
  fallbackTitle,
  accentHex = '#1E488F',
  className = '',
  loading = 'lazy',
  ...rest
}: SafeImageProps) {
  const sanitized = sanitizeImageSrc(src);
  const [currentSrc, setCurrentSrc] = useState<string>(
    sanitized || makeFallbackSvgDataUri(fallbackTitle || alt, accentHex)
  );
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const next = sanitizeImageSrc(src);
    setFailed(false);
    setCurrentSrc(next || makeFallbackSvgDataUri(fallbackTitle || alt, accentHex));
  }, [src, fallbackTitle, alt, accentHex]);

  return (
    <img
      src={currentSrc}
      alt={alt}
      loading={loading}
      decoding="async"
      referrerPolicy="no-referrer"
      className={className}
      onError={() => {
        if (!failed) {
          setFailed(true);
          setCurrentSrc(makeFallbackSvgDataUri(fallbackTitle || alt, accentHex));
        }
      }}
      {...rest}
    />
  );
}
