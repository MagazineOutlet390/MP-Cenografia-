import { ArrowUpRight } from 'lucide-react';
import { companyData } from '../data/company';

export function GoogleReviews() {
  return (
    <section className="bg-white py-10" aria-label="Avaliações de clientes">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <a
          href={companyData.googleMapsProfileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-[#E5E7EB] px-4 py-3 font-semibold text-[#2A5FA5] hover:border-[#2A5FA5]"
        >
          Ver avaliações da MP Cenografia no Google
          <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}
