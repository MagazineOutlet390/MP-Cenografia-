import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import { preloadRouteForPath } from './routes.ts';
import './index.css';

async function bootstrap() {
  const rootElement = document.getElementById('root')!;
  const hasPrerenderedHtml = rootElement.hasChildNodes();

  if (hasPrerenderedHtml) {
    const preloadedPages = await preloadRouteForPath(window.location.pathname);
    hydrateRoot(rootElement, <App preloadedPages={preloadedPages} />);
  } else {
    createRoot(rootElement).render(<App />);
  }
}

bootstrap();
