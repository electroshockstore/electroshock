import { Suspense } from 'react';
import { lazyWithRetry } from '../../utils/lazyWithRetry';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import CircuitPattern from './DesktopLanding/CircuitPattern';
import ShowcaseHero from './DesktopLanding/ShowcaseHero';
import InViewMount from '../ui/InViewMount';
import CategoryFilter from '../Catalog/CategoryFilter';

const MobileHomeBelowFold = lazyWithRetry(() => import('./MobileHomeBelowFold'));

const MobileHomeExperience = ({ onCategoryClick, flashSale }) => {
  const showTabletCategoryFilter = useMediaQuery('(min-width: 640px)');

  return (
    <>
      {showTabletCategoryFilter && (
        <div className="px-3 sm:px-4 py-3 sm:py-4 bg-[#e4e4e4]">
          <CategoryFilter
            selectedCategory={null}
            onCategoryChange={onCategoryClick}
          />
        </div>
      )}

      <div className="relative lg:hidden">
        <CircuitPattern
          id="es-circuit-mobile"
          className="pointer-events-none absolute inset-0 z-0"
        />
        <div className="relative z-10">
          <ShowcaseHero onCategoryClick={onCategoryClick} />
        </div>
      </div>

      <div className="min-h-[60vh] lg:hidden">
        <Suspense fallback={<div className="min-h-[60vh]" aria-hidden="true" />}>
          <InViewMount rootMargin="700px">
            <MobileHomeBelowFold flashSale={flashSale} />
          </InViewMount>
        </Suspense>
      </div>
    </>
  );
};

export default MobileHomeExperience;
