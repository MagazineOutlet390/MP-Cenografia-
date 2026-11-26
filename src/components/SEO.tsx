import { useEffect, useRef } from 'react';
import { formatAbsoluteImageUrl, formatCanonicalUrl } from '../constants/site';
import { getDefaultLocalBusinessSchema, getImageDimensions } from '../lib/seoConfig';

interface SEOProps {
  title: string;
  description: string;
  canonicalPath?: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  ogImageWidth?: number;
  ogImageHeight?: number;
  articlePublishedTime?: string;
  schema?: Record<string, unknown> | Array<Record<string, unknown>>;
}

export function SEO({
  title,
  description,
  canonicalPath = '',
  ogType = 'website',
  ogImage = '/og-image.jpg',
  ogImageWidth,
  ogImageHeight,
  articlePublishedTime,
  schema,
}: SEOProps) {
  const isFirstMount = useRef(true);

  useEffect(() => {
    // 1. Title
    const formattedTitle = title.includes('MP Cenografia') ? title : `${title} | MP Cenografia`;
    document.title = formattedTitle;

    // Helper for meta tags
    const updateMeta = (attr: string, key: string, content: string) => {
      let element = document.querySelector(`meta[${attr}="${key}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attr, key);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    const removeMeta = (attr: string, key: string) => {
      document.querySelectorAll(`meta[${attr}="${key}"]`).forEach((node) => node.remove());
    };

    // 2. Standard Meta & Robots
    updateMeta('name', 'description', description);
    updateMeta('name', 'robots', 'index, follow');

    // 3. Canonical Link (garante tag única sempre com https://mpcenografia.com e barra no final)
    const activePath = canonicalPath || (typeof window !== 'undefined' ? window.location.pathname : '/');
    const fullUrl = formatCanonicalUrl(activePath);

    const existingCanonicals = document.querySelectorAll('link[rel="canonical"]');
    existingCanonicals.forEach((node, idx) => {
      if (idx > 0) node.remove();
    });

    let canonicalLink = existingCanonicals[0] as HTMLLinkElement | undefined;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', fullUrl);

    // Resolve absolute image URL and dimensions for OpenGraph and Twitter
    const absoluteImageUrl = formatAbsoluteImageUrl(ogImage);
    const dims = getImageDimensions(ogImage);
    const resolvedWidth = ogImageWidth ?? dims.width;
    const resolvedHeight = ogImageHeight ?? dims.height;

    // 4. OpenGraph
    updateMeta('property', 'og:title', formattedTitle);
    updateMeta('property', 'og:description', description);
    updateMeta('property', 'og:url', fullUrl);
    updateMeta('property', 'og:type', ogType);
    updateMeta('property', 'og:site_name', 'MP Cenografia');
    updateMeta('property', 'og:locale', 'pt_BR');
    updateMeta('property', 'og:image', absoluteImageUrl);
    updateMeta('property', 'og:image:secure_url', absoluteImageUrl);
    if (resolvedWidth && resolvedHeight) {
      updateMeta('property', 'og:image:width', String(resolvedWidth));
      updateMeta('property', 'og:image:height', String(resolvedHeight));
    } else {
      removeMeta('property', 'og:image:width');
      removeMeta('property', 'og:image:height');
    }
    updateMeta('property', 'og:image:alt', formattedTitle);

    if (ogType === 'article' && articlePublishedTime) {
      updateMeta('property', 'article:published_time', articlePublishedTime);
    } else {
      removeMeta('property', 'article:published_time');
    }

    // 5. Twitter Card
    updateMeta('name', 'twitter:card', 'summary_large_image');
    updateMeta('name', 'twitter:title', formattedTitle);
    updateMeta('name', 'twitter:description', description);
    updateMeta('name', 'twitter:image', absoluteImageUrl);
    updateMeta('name', 'twitter:image:alt', formattedTitle);

    // 6. JSON-LD Structured Data (apenas uma tag unificada)
    const targetSchema = schema || getDefaultLocalBusinessSchema();
    const existingSchemas = document.querySelectorAll('script[type="application/ld+json"]');
    existingSchemas.forEach((node) => {
      if (node.id !== 'seo-schema-json') {
        node.remove();
      }
    });

    let schemaScript = document.getElementById('seo-schema-json') as HTMLScriptElement | null;
    if (!schemaScript) {
      schemaScript = document.createElement('script');
      schemaScript.id = 'seo-schema-json';
      schemaScript.type = 'application/ld+json';
      document.head.appendChild(schemaScript);
    }
    schemaScript.textContent = JSON.stringify(targetSchema);

    // Scroll to top upon client-side SPA navigation (skip initial hydration mount & hash anchors)
    if (isFirstMount.current) {
      isFirstMount.current = false;
    } else if (!window.location.hash) {
      window.scrollTo(0, 0);
    }
  }, [
    title,
    description,
    canonicalPath,
    ogType,
    ogImage,
    ogImageWidth,
    ogImageHeight,
    articlePublishedTime,
    schema,
  ]);

  return null;
}
