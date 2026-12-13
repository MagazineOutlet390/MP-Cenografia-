import type { ImgHTMLAttributes } from 'react';

interface OptimizedImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
}

const originalWidths: Record<string, number> = {
  '/portfolio/IMG-20261030-WA0006_5a986442.jpg': 1122,
  '/portfolio/IMG-20261104-WA0037_49bdc396.jpg': 996,
  '/portfolio/IMG-20261104-WA0035_6752792b.jpg': 1280,
  '/portfolio/IMG-20261104-WA0034_6750e301.jpg': 1249,
  '/assets/aistudio/1793993010240_34b5d8e0.jpg': 896,
};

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
      <source
        type="image/webp"
        sizes={imgProps.sizes}
        srcSet={imgProps.sizes && originalWidths[src]
          ? `${webpSrc.replace(/\.webp$/, '-480.webp')} 480w, ${webpSrc} ${originalWidths[src]}w`
          : webpSrc}
      />
      <img src={src} alt={alt} {...imgProps} />
    </picture>
  );
}
