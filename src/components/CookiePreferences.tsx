import { useEffect, useState } from 'react';

declare global {
  interface Window {
    mpCookiePreferences?: { get(): string | null; set(allow: boolean): void };
  }
}

export function CookiePreferences() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    setOpen(!window.mpCookiePreferences?.get());
  }, []);
  function choose(allow: boolean) {
    window.mpCookiePreferences?.set(allow);
    setOpen(false);
  }
  return (
    <div className="mt-4">
      <button type="button" className="text-sm underline" aria-expanded={open} onClick={() => setOpen(true)}>Privacidade e cookies</button>
      {open && (
        <section aria-label="Preferências de cookies" className="fixed bottom-3 left-3 z-[100] max-w-md mr-3 rounded-xl border border-slate-300 bg-white p-4 text-slate-900 shadow-xl">
          <h2 className="font-semibold">Privacidade e cookies</h2>
          <p className="my-2 text-sm">Com sua permissão, usamos o Google Analytics para medir visitas e cliques. Guardamos sua escolha neste navegador. Você pode alterá-la no rodapé.</p>
          <p className="text-sm">O formulário prepara seus dados para envio pelo WhatsApp. O envio da mensagem depende de você. Para falar sobre seus dados, escreva a vendas@mpcenografia.com.</p>
          <div className="mt-3 flex gap-3">
            <button type="button" className="rounded border px-3 py-2" onClick={() => choose(false)}>Recusar</button>
            <button type="button" className="rounded border px-3 py-2" onClick={() => choose(true)}>Aceitar medição</button>
          </div>
        </section>
      )}
    </div>
  );
}
