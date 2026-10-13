import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { useScrollToTop } from '../hooks/useScrollToTop';
import { useFilter } from '../context/FilterContext';
import Header from '../components/Shared/Header';
import Footer from '../components/Shared/Footer';
import {
  HeroSection,
  ImportantRulesBentoGrid,
  PickupPointsGrid,
  AdditionalInfoSection,

} from '../components/PuntosRetiro';
import { PICKUP_POINTS, IMPORTANT_RULES } from '../components/PuntosRetiro/constants';

const PuntosRetiro = () => {
  const navigate = useNavigate();
  const { setSelectedCategory } = useFilter();

  // Scroll al inicio al montar la página
  useScrollToTop();

  // Limpiar categoría seleccionada al entrar a Puntos de Retiro
  useEffect(() => {
    setSelectedCategory(null);
  }, [setSelectedCategory]);

  const handleGoHome = () => navigate('/');

  return (
    <div className="pr-light min-h-screen bg-[#e4e4e4]">
      <Header 
        searchQuery=""
        onSearchChange={() => {}}
        onGoHome={handleGoHome}
      />

      <main className="relative overflow-hidden">
        {/* Grilla blueprint clara (solo desktop) */}
        <div
          className="pointer-events-none absolute inset-0 z-0 hidden grid-cols-4 lg:grid lg:mx-[72px]"
          aria-hidden="true"
        >
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className={i > 0 ? 'border-l border-[#9e9e9e]' : ''} />
          ))}
        </div>

        <HeroSection />

        <section className="relative z-10 py-1 sm:py-1 md:py-1 px-4 sm:px-1">
          <div className="max-w-7xl mx-auto space-y-8 sm:space-y-10 md:space-y-12">
            <ImportantRulesBentoGrid rules={IMPORTANT_RULES} />
            <PickupPointsGrid pickupPoints={PICKUP_POINTS} />
            <AdditionalInfoSection />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default PuntosRetiro;