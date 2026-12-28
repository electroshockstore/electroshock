import { Suspense } from 'react';
import { lazyWithRetry } from '../../utils/lazyWithRetry';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import CircuitPattern from './DesktopLanding/CircuitPattern';
import LandingCenterpiece from './DesktopLanding/LandingCenterpiece';
import ShowcaseHero from './DesktopLanding/ShowcaseHero';
import CategoryFilter from '../Catalog/CategoryFilter';

const MobileHomeBelowFold = lazyWithRetry(() => import('./MobileHomeBelowFold'));

const MobileHomeExperience = ({ onCategoryClick, flashSale }) => {
  const showTabletCategoryFilter = useMediaQuery('(min-width: 640px)');

  return (
    <div className="landing-root relative overflow-x-clip">
      {showTabletCategoryFilter && (
        <div className="px-3 sm:px-4 py-3 sm:py-4 bg-[#e4e4e4]">
          <CategoryFilter
            selectedCategory={null}
            onCategoryChange={onCategoryClick}
          />
        </div>
      )}

      <LandingCenterpiece />

      <div className="relative lg:hidden">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[calc(100svh-60px)]"
          aria-hidden="true"
        >
          <CircuitPattern
            id="es-circuit-mobile"
            className="h-full w-full"
          />
        </div>

        <div className="relative" data-landing-sections>
          <ShowcaseHero onCategoryClick={onCategoryClick} />

          <Suspense fallback={<div className="min-h-[60vh]" aria-hidden="true" />}>
            <MobileHomeBelowFold flashSale={flashSale} />
          </Suspense>
        </div>
      </div>
    </div>
  );
};

export default MobileHomeExperience;
