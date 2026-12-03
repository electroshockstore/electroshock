
const HeroTitleMobile = ({ rightSlot = null }) => {
  return (
    <h1 className="mb-5 flex w-full flex-col font-black uppercase leading-[0.9] tracking-[-0.03em] lg:hidden">
      {/* Fila: DÓNDE + RETIRO a la izquierda, slot a la derecha */}
      <span className="flex w-full items-start justify-between gap-3">
        <span className="flex w-fit flex-col">
          {/* DÓNDE — marker lima inclinado */}
          <span className="mb-3 block w-fit">
            <span className="relative inline-block text-[2.9rem] leading-[0.9]">
              <span className="absolute inset-0 translate-x-1.5 translate-y-1.5 skew-x-[-6deg] bg-[#0e0e0e]" />
              <span className="absolute inset-0 skew-x-[-6deg] bg-[#c8f519]" />
              <span className="relative inline-block px-3 py-0.5 text-[#0e0e0e]">DÓNDE</span>
            </span>
          </span>

          {/* RETIRO — marker inclinado al revés */}
          <span className="block w-fit">
            <span className="relative inline-block text-[2.9rem] leading-[0.9]">
              <span className="absolute inset-0 translate-x-1.5 translate-y-1.5 skew-x-[6deg] bg-[#0e0e0e]" />
              <span className="absolute inset-0 skew-x-[6deg] bg-[#c8f519]" />
              <span className="relative inline-block px-3 py-0.5 text-[#0e0e0e]">RETIRO</span>
            </span>
          </span>
        </span>

        {rightSlot}
      </span>

      {/* LOS PRODUCTOS — tinta con filetes */}
      <span className="mt-4 block text-[2.05rem] leading-[0.9] text-[#0e0e0e]">
        LOS PRODUCTOS
      </span>
      <span className="mt-2 block h-[5px] w-32 bg-[#0e0e0e]" aria-hidden="true" />
      <span className="mt-1 block h-[5px] w-20 bg-[#c8f519]" aria-hidden="true" />
    </h1>
  );
};

export default HeroTitleMobile;
