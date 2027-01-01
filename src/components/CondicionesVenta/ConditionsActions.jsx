import { Link } from 'react-router-dom';
import { ArrowLeft, MapPin, MessageCircle } from 'lucide-react';
import { PICKUP_PATH, WHATSAPP_URL } from '../../seo/site';

const ConditionsActions = () => (
  <div className="mt-8 flex flex-col gap-3 border-t-2 border-[#0e0e0e] pt-6 sm:flex-row sm:items-center">
    <Link
      to={PICKUP_PATH}
      className="inline-flex items-center justify-center gap-2 border-2 border-[#0e0e0e] bg-[#c8f519] px-5 py-3 font-landing text-xs font-black uppercase tracking-[0.14em] text-[#0e0e0e] no-underline shadow-[3px_3px_0_0_#0e0e0e] transition-transform duration-150 hover:-translate-y-px active:translate-x-[3px] active:translate-y-[3px] active:shadow-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      <MapPin className="h-4 w-4" strokeWidth={2.75} aria-hidden="true" />
      Ver puntos de retiro
    </Link>

    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center justify-center gap-2 border-2 border-[#0e0e0e] bg-[#0e0e0e] px-5 py-3 font-landing text-xs font-black uppercase tracking-[0.14em] text-[#c8f519] no-underline shadow-[4px_4px_0_0_rgba(14,14,14,0.25)] transition-transform duration-150 hover:-translate-y-px focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      <MessageCircle className="h-4 w-4" strokeWidth={2.75} aria-hidden="true" />
      Consultar por WhatsApp
    </a>

    <Link
      to="/"
      className="inline-flex items-center gap-2 px-1 py-2 font-landing text-[11px] font-black uppercase tracking-[0.14em] text-[#0e0e0e]/70 no-underline transition-colors hover:text-[#0e0e0e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      <ArrowLeft className="h-4 w-4" strokeWidth={2.75} aria-hidden="true" />
      Volver al catálogo
    </Link>
  </div>
);

export default ConditionsActions;
