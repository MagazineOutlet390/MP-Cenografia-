import { companyData } from '../data/company';
import { WhatsAppLink } from './WhatsAppLink';

export function WhatsAppFloatingButton() {
  return (
    <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40">
      <span
        aria-hidden="true"
        className="whatsapp-pulse-ring pointer-events-none absolute inset-0 rounded-full bg-[#25D366]/45"
      />
      <WhatsAppLink
        href={companyData.whatsappLink}
        location="flutuante"
        aria-label="Fale conosco pelo WhatsApp"
        className="group relative z-10 flex items-center justify-center w-14 h-14 sm:w-[60px] sm:h-[60px] rounded-full bg-[#25D366] hover:bg-[#20BA5A] text-white shadow-[0_6px_18px_rgba(11,18,32,0.16),0_2px_8px_rgba(37,211,102,0.28)] hover:shadow-[0_10px_24px_rgba(11,18,32,0.2),0_4px_12px_rgba(37,211,102,0.34)] transition-all duration-300 ease-out hover:scale-[1.04] hover:-translate-y-0.5 active:scale-[0.98] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366]"
      >
        <img
          src="/assets/whatsapp-logo.svg"
          alt=""
          width={32}
          height={32}
          decoding="async"
          className="w-[30px] h-[30px] sm:w-8 sm:h-8 shrink-0 select-none pointer-events-none transition-transform duration-300 ease-out group-hover:scale-[1.04]"
        />
      </WhatsAppLink>
    </div>
  );
}
