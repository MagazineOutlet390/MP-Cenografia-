import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export function NotFoundPage() {
  useEffect(() => {
    document.title = 'Página não encontrada | MP Cenografia';
    document.querySelectorAll('link[rel="canonical"]').forEach((node) => node.remove());
    document.querySelectorAll('meta[property="og:url"]').forEach((node) => node.remove());
    document.querySelectorAll('meta[property="article:published_time"]').forEach((node) => node.remove());
    document.getElementById('seo-schema-json')?.remove();

    let robotsMeta = document.querySelector('meta[name="robots"]');
    if (!robotsMeta) {
      robotsMeta = document.createElement('meta');
      robotsMeta.setAttribute('name', 'robots');
      document.head.appendChild(robotsMeta);
    }
    robotsMeta.setAttribute('content', 'noindex, nofollow');
  }, []);

  return (
    <div className="pt-36 pb-24 text-center min-h-[70vh] flex flex-col items-center justify-center space-y-4 px-4 bg-white">
      <span className="font-mono text-xs font-bold text-[#2A5FA5] uppercase tracking-wider">
        Erro 404
      </span>
      <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B1220]">
        Página não encontrada
      </h1>
      <p className="text-sm text-[#64748B] max-w-md">
        O endereço solicitado não existe ou foi remanejado. Navegue pelas opções do menu principal ou retorne ao início.
      </p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold text-white bg-[#2A5FA5] hover:bg-[#1E4680] rounded-lg transition-colors shadow-xs"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Ir para a Página Inicial</span>
      </Link>
    </div>
  );
}
