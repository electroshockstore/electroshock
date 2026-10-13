const HeroBackground = () => {
  return (
    <>
      {/* Superficie clara del landing (todos los breakpoints) */}
      <div className="absolute inset-0 bg-[#e4e4e4]" />

      {/* Grid pattern */}
      <div className="hero-grid-pattern absolute inset-0 opacity-[0.12] pointer-events-none" />

      {/* Resplandor lima */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 rounded-full bg-[#c8f519]/15 blur-[80px] lg:h-96 lg:w-96 lg:blur-[100px]"
        aria-hidden="true"
      />

      {/* Filete lima superior */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-[#c8f519]" aria-hidden="true" />
    </>
  );
};

export default HeroBackground;
