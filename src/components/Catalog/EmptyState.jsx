import { PackageSearch } from 'lucide-react';
import OffsetGlowCTA from '../Shared/OffsetGlowCTA';

/**
 * EmptyState — catálogo sin resultados.
 * Lenguaje brutalista claro (tinta + lima + sombra dura), alineado con
 * el header y las pantallas nuevas.
 */
const EmptyState = ({ onReset }) => {
  return (
    <section className="flex min-h-[50vh] items-center justify-center px-4 py-16">
      <div className="relative w-full max-w-md border-[3px] border-[#0e0e0e] bg-[#f6f6f6] px-6 py-10 text-center shadow-[8px_8px_0_0_#0e0e0e] sm:px-10">
        {/* Índice superior */}
        <div className="mb-6 flex items-center justify-center gap-2.5" aria-hidden="true">
          <span className="hero-square" />
          <span className="landing-mono text-[11px] font-black uppercase tracking-[0.18em] text-[#0e0e0e]/60">
            Sin resultados
          </span>
          <span className="hero-square" />
        </div>

        {/* Icono: chip negro + tinta lima */}
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center border-[3px] border-[#0e0e0e] bg-[#0e0e0e] shadow-[5px_5px_0_0_#c8f519]">
          <PackageSearch className="h-9 w-9 text-[#c8f519]" strokeWidth={2.5} />
        </div>

        <h3 className="font-black uppercase leading-[0.9] tracking-tight text-[#0e0e0e] text-[clamp(1.8rem,6vw,2.4rem)]">
          Nada por aquí{' '}
          <span className="inline-block bg-[#c8f519] px-2 shadow-[3px_3px_0_0_#0e0e0e]">
            todavía
          </span>
        </h3>

        <div className="mx-auto my-5 flex w-fit gap-1.5" aria-hidden="true">
          <span className="block h-[5px] w-16 bg-[#0e0e0e]" />
          <span className="block h-[5px] w-8 bg-[#c8f519]" />
        </div>

        <p className="mx-auto max-w-xs text-sm font-medium leading-relaxed text-[#0e0e0e]/70">
          No encontramos productos que coincidan con tu búsqueda o filtros.
          Probá con otra marca, modelo o categoría.
        </p>

        <div className="mt-7 flex justify-center">
          <OffsetGlowCTA
            label="Ver todas las categorías"
            onClick={onReset}
            className="text-sm uppercase tracking-wider"
          />
        </div>
      </div>
    </section>
  );
};

export default EmptyState;
