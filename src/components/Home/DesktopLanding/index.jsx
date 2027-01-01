import { Suspense, lazy } from 'react';
import { useNavigate } from 'react-router-dom';
import { CONDITIONS_PATH } from '../../../seo/site';
import LandingLayout from './LandingLayout';
import ShowcaseHero from './ShowcaseHero';

const DesktopBelowFold = lazy(() => import('./DesktopBelowFold'));

const DesktopLanding = ({ onCategoryClick, onBuilder, flashSale }) => {
  const navigate = useNavigate();
  const openConditions = () => navigate(CONDITIONS_PATH);

  return (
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
  );
};

export default DesktopLanding;
