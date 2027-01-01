import { useEffect } from 'react';
import { useScrollToTop } from '../hooks/useScrollToTop';
import { useSEO } from '../hooks/useSEO';
import { conditionsMetadata } from '../seo/metadata';
import { useFilterActions } from '../context/FilterContext';
import ConditionsHero from '../components/CondicionesVenta/ConditionsHero';
import ConditionsList from '../components/CondicionesVenta/ConditionsList';
import ConditionsFaq from '../components/CondicionesVenta/ConditionsFaq';
import ConditionsActions from '../components/CondicionesVenta/ConditionsActions';
import DeliveryNotice from '../components/CondicionesVenta/DeliveryNotice';
import EnviosSection from '../components/Home/DesktopLanding/EnviosSection';
import {
  AdditionalInfoSection,
  ImportantRulesBentoGrid,
  PickupPointsGrid,
} from '../components/PuntosRetiro';
import { IMPORTANT_RULES, PICKUP_POINTS } from '../components/PuntosRetiro/constants';

const CondicionesVenta = () => {
  const { setSelectedCategory } = useFilterActions();

  useScrollToTop();
  useSEO(conditionsMetadata());

  useEffect(() => {
    setSelectedCategory(null);
  }, [setSelectedCategory]);

  return (
    <div className="pr-light w-full bg-[#e4e4e4]">
      <div className="relative overflow-hidden">
        <h1 className="sr-only">Condiciones de venta de ElectroShock</h1>
        <div
          className="pointer-events-none absolute inset-0 z-0 hidden grid-cols-4 lg:grid lg:mx-[72px]"
          aria-hidden="true"
        >
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className={i > 0 ? 'border-l border-[#9e9e9e]' : ''} />
          ))}
        </div>

        <section className="relative z-10 mx-auto w-full max-w-5xl px-4 pb-6 pt-8 sm:px-8">
          <ConditionsHero />
          <ConditionsList />
        </section>

        <section id="retiro" className="relative z-10 px-4 py-1 sm:px-1">
          <div className="mx-auto max-w-7xl space-y-8 sm:space-y-10 md:space-y-12">
            <ImportantRulesBentoGrid rules={IMPORTANT_RULES} />
            <PickupPointsGrid pickupPoints={PICKUP_POINTS} />
            <AdditionalInfoSection />
          </div>
        </section>

        <section id="envios" className="relative z-10">
          <EnviosSection />
        </section>

        <section className="relative z-10 mx-auto w-full max-w-5xl px-4 pb-8 pt-8 sm:px-8">
          <DeliveryNotice />
          <ConditionsFaq />
          <ConditionsActions />
        </section>
      </div>
    </div>
  );
};

export default CondicionesVenta;
