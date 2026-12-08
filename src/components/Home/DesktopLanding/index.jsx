import { Suspense, lazy, useState } from 'react';
import ConditionsModal from '../../layout/Header/ConditionsModal';
import LandingLayout from './LandingLayout';
import ShowcaseHero from './ShowcaseHero';

const DesktopBelowFold = lazy(() => import('./DesktopBelowFold'));

const DesktopLanding = ({ onCategoryClick, onBuilder, flashSale }) => {
  const [showConditions, setShowConditions] = useState(false);

  const openConditions = () => setShowConditions(true);

  return (
    <>
      <LandingLayout
        onCategoryClick={onCategoryClick}
        onBuilder={onBuilder}
        onConditionsClick={openConditions}
      >
        <ShowcaseHero onCategoryClick={onCategoryClick} />

        <Suspense fallback={null}>
          <DesktopBelowFold flashSale={flashSale} />
        </Suspense>
      </LandingLayout>

      <ConditionsModal
        isOpen={showConditions}
        onClose={() => setShowConditions(false)}
      />
    </>
  );
};

export default DesktopLanding;
