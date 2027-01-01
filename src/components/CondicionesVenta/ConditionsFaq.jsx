import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import EnergyRule from '../ui/EnergyRule';
import { conditionsFaq } from '../../data/conditionsFaq';

const FaqItem = ({ item, index }) => {
  const [open, setOpen] = useState(false);
  const panelId = `conditions-faq-panel-${index}`;
  const buttonId = `conditions-faq-button-${index}`;

  return (
    <li className="border-2 border-[#0e0e0e] bg-[#f6f6f6]">
      <button
        type="button"
        id={buttonId}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-start gap-3 px-4 py-3 text-left sm:px-5"
      >
        <span
          aria-hidden="true"
          className="w-6 shrink-0 font-landing text-[11px] font-black tracking-[0.08em] text-gray-500"
        >
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="min-w-0 flex-1 text-sm font-black uppercase leading-snug tracking-tight text-[#0e0e0e] sm:text-base">
          {item.question}
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[#0e0e0e] transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
          strokeWidth={2.5}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          id={panelId}
          role="region"
          aria-labelledby={buttonId}
          className="flex gap-3 border-t border-black/10 px-4 pb-4 pt-3 sm:px-5"
        >
          <span aria-hidden="true" className="w-6 shrink-0" />
          <p className="min-w-0 flex-1 text-sm leading-relaxed text-gray-600">{item.answer}</p>
        </div>
      )}
    </li>
  );
};

const ConditionsFaq = () => (
  <section aria-labelledby="conditions-faq-title" className="mt-8">
    <div className="mb-5 hidden items-center gap-3 lg:flex" aria-hidden="true">
      <span className="hero-square" />
      <span className="font-landing text-[12px] font-black uppercase tracking-[0.18em] text-[#0e0e0e]/60">
        Preguntas frecuentes
      </span>
      <EnergyRule className="min-w-0 flex-1 text-[#0e0e0e]" />
      <span className="font-landing text-[12px] font-black uppercase tracking-[0.18em] text-[#0e0e0e]/60">
        {conditionsFaq.length} respuestas
      </span>
    </div>

    <h2
      id="conditions-faq-title"
      className="mb-4 font-sans text-2xl font-black uppercase leading-none tracking-tighter text-[#0e0e0e] sm:text-3xl"
    >
      Preguntas frecuentes
    </h2>

    <ul className="space-y-2">
      {conditionsFaq.map((item, index) => (
        <FaqItem key={item.question} item={item} index={index} />
      ))}
    </ul>
  </section>
);

export default ConditionsFaq;
