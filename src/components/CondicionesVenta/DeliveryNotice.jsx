import { Clock } from 'lucide-react';
import { saleConditions } from '../../data/saleConditions';

const DeliveryNotice = () => (
  <section aria-labelledby="delivery-notice-title" className="relative">
    <div className="relative overflow-hidden border-[3px] border-[#0e0e0e] bg-[#0e0e0e] p-5 shadow-[8px_8px_0_0_rgba(14,14,14,0.3)] sm:p-8 md:p-10">
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-[#c8f519]" />

      <div className="relative flex flex-col items-start gap-5 sm:flex-row sm:gap-8">
        <div className="relative flex-shrink-0 border-2 border-[#c8f519] bg-[#161616] p-4 shadow-[4px_4px_0_0_rgba(200,245,25,0.25)] sm:p-6">
          <Clock className="h-8 w-8 text-[#c8f519] sm:h-12 sm:w-12" strokeWidth={2.5} aria-hidden="true" />
        </div>

        <div className="min-w-0 flex-1">
          <span className="mb-3 inline-flex items-center gap-2 bg-[#c8f519] px-2.5 py-1 font-landing text-[10px] font-black uppercase tracking-[0.2em] text-[#0e0e0e]">
            {saleConditions.delivery.eyebrow}
          </span>
          <h2
            id="delivery-notice-title"
            className="mb-3 text-xl font-black uppercase leading-tight tracking-tight text-white sm:text-3xl md:text-4xl"
          >
            {saleConditions.delivery.title}
          </h2>
          <p className="text-base font-medium leading-relaxed text-gray-200 sm:text-xl">
            {saleConditions.delivery.text}
          </p>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#c8f519]" />
    </div>
  </section>
);

export default DeliveryNotice;
