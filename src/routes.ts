import type { ComponentType } from 'react';
import { matchPath } from 'react-router-dom';

export type RouteKey =
  | 'home'
  | 'esculturas'
  | 'cenografia'
  | 'sazonais'
  | 'tecnicas'
  | 'portfolioList'
  | 'portfolioDetail'
  | 'blogList'
  | 'blogDetail'
  | 'sobre'
  | 'contato'
  | 'notFound';

export type PageComponentsMap = Partial<Record<RouteKey, ComponentType>>;

export const routeLoaders: Record<RouteKey, () => Promise<ComponentType>> = {
  home: () => import('./pages/HomePage').then((m) => m.HomePage),
  esculturas: () => import('./pages/EsculturasPage').then((m) => m.EsculturasPage),
  cenografia: () => import('./pages/CenografiaPage').then((m) => m.CenografiaPage),
  sazonais: () => import('./pages/PecasSazonaisPage').then((m) => m.PecasSazonaisPage),
  tecnicas: () => import('./pages/PecasTecnicasPage').then((m) => m.PecasTecnicasPage),
  portfolioList: () => import('./pages/PortfolioListPage').then((m) => m.PortfolioListPage),
  portfolioDetail: () => import('./pages/PortfolioDetailPage').then((m) => m.PortfolioDetailPage),
  blogList: () => import('./pages/BlogListPage').then((m) => m.BlogListPage),
  blogDetail: () => import('./pages/BlogDetailPage').then((m) => m.BlogDetailPage),
  sobre: () => import('./pages/SobrePage').then((m) => m.SobrePage),
  contato: () => import('./pages/ContatoPage').then((m) => m.ContatoPage),
  notFound: () => import('./pages/NotFoundPage').then((m) => m.NotFoundPage),
};

const ROUTE_PATTERNS: Array<{ path: string; key: RouteKey }> = [
  { path: '/', key: 'home' },
  { path: '/esculturas-em-fibra-de-vidro', key: 'esculturas' },
  { path: '/cenografia-em-fibra-de-vidro', key: 'cenografia' },
  { path: '/pecas-sazonais-em-fibra-de-vidro', key: 'sazonais' },
  { path: '/pecas-tecnicas-em-fibra-de-vidro', key: 'tecnicas' },
  { path: '/portfolio', key: 'portfolioList' },
  { path: '/portfolio/:slug', key: 'portfolioDetail' },
  { path: '/blog', key: 'blogList' },
  { path: '/blog/:slug', key: 'blogDetail' },
  { path: '/sobre', key: 'sobre' },
  { path: '/contato', key: 'contato' },
];

export function matchRouteKey(pathname: string): RouteKey {
  const cleanPath = !pathname || pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  for (const item of ROUTE_PATTERNS) {
    if (matchPath({ path: item.path, end: true }, cleanPath)) {
      return item.key;
    }
  }
  return 'notFound';
}

export async function preloadRouteForPath(pathname: string): Promise<PageComponentsMap> {
  const key = matchRouteKey(pathname);
  const comp = await routeLoaders[key]();
  return { [key]: comp };
}

export async function preloadAllRoutes(): Promise<PageComponentsMap> {
  const entries = await Promise.all(
    (Object.keys(routeLoaders) as RouteKey[]).map(async (key) => {
      const comp = await routeLoaders[key]();
      return [key, comp] as const;
    })
  );
  return Object.fromEntries(entries) as PageComponentsMap;
}
