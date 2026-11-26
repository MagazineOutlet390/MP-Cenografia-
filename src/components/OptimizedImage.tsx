import type { ImgHTMLAttributes } from 'react';

interface OptimizedImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
}

function getWebpCandidate(src: string): string | null {
  if (
    (src.startsWith('/portfolio/IMG-') || src.startsWith('/assets/aistudio/')) &&
    src.endsWith('.jpg')
  ) {
    return src.replace(/\.jpg$/, '.webp');
  }
  return null;
}

export function OptimizedImage({ src, alt, ...imgProps }: OptimizedImageProps) {
  const webpSrc = getWebpCandidate(src);

  if (!webpSrc) {
    return <img src={src} alt={alt} {...imgProps} />;
  }

  return (
    <picture className="contents">
      <source srcSet={webpSrc} type="image/webp" />
      <img src={src} alt={alt} {...imgProps} />
    </picture>
  );
}
