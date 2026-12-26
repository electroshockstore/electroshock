import { useEffect } from 'react';
import { useScrollToTop } from '../hooks/useScrollToTop';
import { useSEO } from '../hooks/useSEO';
import { pickupMetadata } from '../seo/metadata';
import { useFilterActions } from '../context/FilterContext';
import {
  HeroSection,
  ImportantRulesBentoGrid,
  PickupPointsGrid,
  AdditionalInfoSection,

} from '../components/PuntosRetiro';
import { PICKUP_POINTS, IMPORTANT_RULES } from '../components/PuntosRetiro/constants';

const PuntosRetiro = () => {
  const { setSelectedCategory } = useFilterActions();

  useScrollToTop();
  useSEO(pickupMetadata());

  useEffect(() => {
    setSelectedCategory(null);
  }, [setSelectedCategory]);

  return (
    <div className="pr-light w-full bg-[#e4e4e4]">
      <div className="relative overflow-hidden">
        <h1 className="sr-only">
          Puntos de retiro de ElectroShock en Florencio Varela, Zona Sur
        </h1>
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
      </div>
    </div>
  );
};

export default PuntosRetiro;
