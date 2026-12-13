import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppShell } from '../src/App';
import { preloadAllRoutes } from '../src/routes';
import { getAllIndexableRouteSeos, RouteSeoConfig } from '../src/lib/seoConfig';
import { formatCanonicalUrl, formatAbsoluteImageUrl } from '../src/constants/site';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, '../dist');

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function setOrReplaceMeta(
  html: string,
  attr: 'name' | 'property',
  key: string,
  content: string
): string {
  const regex = new RegExp(`<meta\\s+${attr}="${key}"\\s+content="[^"]*"\\s*/?>`, 'i');
  const tag = `<meta ${attr}="${key}" content="${escapeHtmlAttr(content)}" />`;
  if (regex.test(html)) {
    return html.replace(regex, tag);
  }
  return html.replace('</head>', `  ${tag}\n  </head>`);
}

function removeMeta(html: string, attr: 'name' | 'property', key: string): string {
  const regex = new RegExp(`\\s*<meta\\s+${attr}="${key}"[^>]*>`, 'gi');
  return html.replace(regex, '');
}

function injectRenderedApp(html: string, renderedAppHtml: string): string {
  if (!/<div\s+id="root"\s*><\/div>/i.test(html)) {
    throw new Error('Could not find empty <div id="root"></div> placeholder in dist/index.html');
  }
  return html.replace(/<div\s+id="root"\s*><\/div>/i, () => `<div id="root">${renderedAppHtml}</div>`);
}

function injectRouteHead(htmlTemplate: string, seo: RouteSeoConfig): string {
  let html = htmlTemplate;

  const canonicalUrl = formatCanonicalUrl(seo.canonicalPath);
  const absoluteImage = formatAbsoluteImageUrl(seo.ogImage);

  // 1. Title
  html = html.replace(/<title>.*?<\/title>/i, `<title>${escapeHtmlText(seo.title)}</title>`);

  // 2. Meta description & robots
  html = setOrReplaceMeta(html, 'name', 'description', seo.description);
  html = setOrReplaceMeta(html, 'name', 'robots', seo.robots);

  // 3. Canonical (única tag)
  html = html.replace(/\s*<link\s+rel="canonical"[^>]*>/gi, '');
  html = html.replace('</head>', `\n  <link rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}" />\n</head>`);

  // 4. OpenGraph
  html = setOrReplaceMeta(html, 'property', 'og:title', seo.title);
  html = setOrReplaceMeta(html, 'property', 'og:description', seo.description);
  html = setOrReplaceMeta(html, 'property', 'og:url', canonicalUrl);
  html = setOrReplaceMeta(html, 'property', 'og:type', seo.ogType);
  html = setOrReplaceMeta(html, 'property', 'og:image', absoluteImage);
  html = setOrReplaceMeta(html, 'property', 'og:image:secure_url', absoluteImage);
  html = setOrReplaceMeta(html, 'property', 'og:image:alt', seo.title);

  if (seo.ogImageWidth && seo.ogImageHeight) {
    html = setOrReplaceMeta(html, 'property', 'og:image:width', String(seo.ogImageWidth));
    html = setOrReplaceMeta(html, 'property', 'og:image:height', String(seo.ogImageHeight));
  } else {
    html = removeMeta(html, 'property', 'og:image:width');
    html = removeMeta(html, 'property', 'og:image:height');
  }

  if (seo.ogType === 'article' && seo.articlePublishedTime) {
    html = setOrReplaceMeta(html, 'property', 'article:published_time', seo.articlePublishedTime);
  } else {
    html = removeMeta(html, 'property', 'article:published_time');
  }

  // 5. Twitter Card
  html = setOrReplaceMeta(html, 'name', 'twitter:title', seo.title);
  html = setOrReplaceMeta(html, 'name', 'twitter:description', seo.description);
  html = setOrReplaceMeta(html, 'name', 'twitter:image', absoluteImage);
  html = setOrReplaceMeta(html, 'name', 'twitter:image:alt', seo.title);

  // 6. Homepage hero LCP preload (apenas na homepage)
  html = html.replace(/\s*<link\s+rel="preload"\s+as="image"[^>]*>/gi, '');
  if (seo.path === '/') {
    html = html.replace(
      '</head>',
      `  <link rel="preload" as="image" href="/assets/aistudio/1793993010240_34b5d8e0.webp" imagesrcset="/assets/aistudio/1793993010240_34b5d8e0-480.webp 480w, /assets/aistudio/1793993010240_34b5d8e0.webp 896w" imagesizes="(min-width: 1280px) 490px, (min-width: 1024px) 40vw, (min-width: 480px) 448px, calc(100vw - 32px)" type="image/webp" fetchpriority="high" />\n</head>`
    );
  }

  // 7. Schema.org JSON-LD (tag única unificada)
  html = html.replace(/\s*<script\s+id="seo-schema-json"[^>]*>.*?<\/script>/gs, '');
  const jsonLd = `  <script id="seo-schema-json" type="application/ld+json">${JSON.stringify(seo.schema)}</script>`;
  html = html.replace('</head>', `${jsonLd}\n</head>`);

  return html;
}

function buildNotFoundHtml(baseHtml: string, renderedNotFoundHtml: string): string {
  let html = baseHtml;
  html = html.replace(/<title>.*?<\/title>/i, '<title>Página não encontrada | MP Cenografia</title>');
  html = setOrReplaceMeta(
    html,
    'name',
    'description',
    'Página não encontrada no portal da MP Cenografia.'
  );
  html = setOrReplaceMeta(html, 'name', 'robots', 'noindex, nofollow');
  html = html.replace(/\s*<link\s+rel="canonical"[^>]*>/gi, '');
  html = removeMeta(html, 'property', 'og:url');
  html = removeMeta(html, 'property', 'article:published_time');
  html = html.replace(/\s*<script\s+id="seo-schema-json"[^>]*>.*?<\/script>/gs, '');
  html = injectRenderedApp(html, renderedNotFoundHtml);
  return html;
}

async function run() {
  const indexHtmlPath = path.join(distDir, 'index.html');
  if (!fs.existsSync(indexHtmlPath)) {
    console.error('dist/index.html not found. Run vite build first.');
    process.exit(1);
  }

  const consentSource = fs.readFileSync(path.join(distDir, 'consent.js'), 'utf-8');
  const baseHtml = fs.readFileSync(indexHtmlPath, 'utf-8').replace(
    '<script src="/consent.js"></script>',
    () => `<script>${consentSource}</script>`
  );
  const preloadedPages = await preloadAllRoutes();
  const routes = getAllIndexableRouteSeos();

  console.log(`Starting real SSG rendering for ${routes.length} indexable routes + 404.html...`);

  let count = 0;
  for (const routeSeo of routes) {
    const appHtml = renderToString(
      createElement(
        StaticRouter,
        { location: routeSeo.path },
        createElement(AppShell, { preloadedPages })
      )
    );

    if (!appHtml || !appHtml.includes('<h1')) {
      throw new Error(`SSG integrity error: route ${routeSeo.path} rendered empty or missing <h1>`);
    }

    const pageWithMeta = injectRouteHead(baseHtml, routeSeo);
    const fullPageHtml = injectRenderedApp(pageWithMeta, appHtml);

    let targetFile: string;
    if (routeSeo.path === '/') {
      targetFile = indexHtmlPath;
    } else {
      const routeDir = path.join(distDir, routeSeo.path.replace(/^\/+|\/+$/g, ''));
      fs.mkdirSync(routeDir, { recursive: true });
      targetFile = path.join(routeDir, 'index.html');
    }

    fs.writeFileSync(targetFile, fullPageHtml, 'utf-8');
    count++;
  }

  // Generate 404.html with rendered NotFoundPage + noindex + without canonical /
  const notFoundAppHtml = renderToString(
    createElement(
      StaticRouter,
      { location: '/404-nao-encontrada' },
      createElement(AppShell, { preloadedPages })
    )
  );
  const errorFallbackPath = path.join(distDir, '404.html');
  fs.writeFileSync(errorFallbackPath, buildNotFoundHtml(baseHtml, notFoundAppHtml), 'utf-8');

  // Remove obsolete 200.html / _redirects if present so 404 routes return real HTTP 404
  for (const obsoleteFile of ['200.html', '_redirects']) {
    const target = path.join(distDir, obsoleteFile);
    if (fs.existsSync(target)) {
      fs.unlinkSync(target);
      console.log(`Removed dist/${obsoleteFile}.`);
    }
  }

  console.log(`Successfully generated full static HTML (SSG) for ${count} routes + dist/404.html.`);
}

run().catch((err) => {
  console.error('SSG prerender failed:', err);
  process.exit(1);
});
