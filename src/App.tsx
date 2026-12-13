import { lazy, Suspense, useLayoutEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';
import { PageComponentsMap, RouteKey, routeLoaders } from './routes';

const lazyPages: Record<RouteKey, ReturnType<typeof lazy>> = {
  home: lazy(async () => ({ default: await routeLoaders.home() })),
  esculturas: lazy(async () => ({ default: await routeLoaders.esculturas() })),
  cenografia: lazy(async () => ({ default: await routeLoaders.cenografia() })),
  sazonais: lazy(async () => ({ default: await routeLoaders.sazonais() })),
  tecnicas: lazy(async () => ({ default: await routeLoaders.tecnicas() })),
  portfolioList: lazy(async () => ({ default: await routeLoaders.portfolioList() })),
  portfolioDetail: lazy(async () => ({ default: await routeLoaders.portfolioDetail() })),
  blogList: lazy(async () => ({ default: await routeLoaders.blogList() })),
  blogDetail: lazy(async () => ({ default: await routeLoaders.blogDetail() })),
  sobre: lazy(async () => ({ default: await routeLoaders.sobre() })),
  contato: lazy(async () => ({ default: await routeLoaders.contato() })),
  notFound: lazy(async () => ({ default: await routeLoaders.notFound() })),
};

function renderRoutePage(key: RouteKey, preloadedPages?: PageComponentsMap) {
  const Preloaded = preloadedPages?.[key];
  if (Preloaded) {
    return <Preloaded />;
  }
  const LazyComp = lazyPages[key];
  return (
    <Suspense fallback={<div className="min-h-[60vh] bg-white" />}>
      <LazyComp />
    </Suspense>
  );
}

export function AppShell({ preloadedPages }: { preloadedPages?: PageComponentsMap }) {
  const { pathname, search } = useLocation();
  useLayoutEffect(() => {
    window.mpObserveRoute?.();
  }, [pathname, search]);
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B1220]">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={renderRoutePage('home', preloadedPages)} />
          <Route path="/esculturas-em-fibra-de-vidro" element={renderRoutePage('esculturas', preloadedPages)} />
          <Route path="/cenografia-em-fibra-de-vidro" element={renderRoutePage('cenografia', preloadedPages)} />
          <Route path="/pecas-sazonais-em-fibra-de-vidro" element={renderRoutePage('sazonais', preloadedPages)} />
          <Route path="/pecas-tecnicas-em-fibra-de-vidro" element={renderRoutePage('tecnicas', preloadedPages)} />
          <Route path="/portfolio" element={renderRoutePage('portfolioList', preloadedPages)} />
          <Route path="/portfolio/:slug" element={renderRoutePage('portfolioDetail', preloadedPages)} />
          <Route path="/blog" element={renderRoutePage('blogList', preloadedPages)} />
          <Route path="/blog/:slug" element={renderRoutePage('blogDetail', preloadedPages)} />
          <Route path="/sobre" element={renderRoutePage('sobre', preloadedPages)} />
          <Route path="/contato" element={renderRoutePage('contato', preloadedPages)} />
          <Route path="*" element={renderRoutePage('notFound', preloadedPages)} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppFloatingButton />
    </div>
  );
}

export default function App({ preloadedPages }: { preloadedPages?: PageComponentsMap }) {
  return (
    <BrowserRouter>
      <AppShell preloadedPages={preloadedPages} />
    </BrowserRouter>
  );
}
