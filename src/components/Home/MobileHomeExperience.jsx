import { Suspense } from 'react';
import { lazyWithRetry } from '../../utils/lazyWithRetry';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import CircuitPattern from './DesktopLanding/CircuitPattern';
import ShowcaseHero from './DesktopLanding/ShowcaseHero';
import InViewMount from '../ui/InViewMount';

const CategoryFilter = lazyWithRetry(() => import('../Catalog/CategoryFilter'));
const MobileHomeBelowFold = lazyWithRetry(() => import('./MobileHomeBelowFold'));

const MobileHomeExperience = ({ isLoaded, onCategoryClick, flashSale }) => {
  const showTabletCategoryFilter = useMediaQuery('(min-width: 640px)');

  return (
    <>
      {showTabletCategoryFilter && (
        <div className={`px-3 sm:px-4 py-3 sm:py-4 bg-[#e4e4e4] transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
          <Suspense fallback={null}>
            <CategoryFilter
              selectedCategory={null}
              onCategoryChange={onCategoryClick}
            />
          </Suspense>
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
            <MobileHomeBelowFold isLoaded={isLoaded} flashSale={flashSale} />
          </InViewMount>
        </Suspense>
      </div>
    </>
  );
};

export default MobileHomeExperience;
