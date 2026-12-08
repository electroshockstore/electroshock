import { Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFilter } from '../context/FilterContext';
import { useScrollToTop } from '../hooks/useScrollToTop';
import { useIsDesktop } from '../hooks/useMediaQuery';
import { useSEO } from '../hooks/useSEO';
import { useFlashSaleProducts } from '../hooks/useFlashSaleProducts';
import { homeMetadata } from '../seo/metadata';
import { getSlugFromCategory } from '../utils/slugify';
import { lazyWithRetry } from '../utils/lazyWithRetry';

const DesktopLanding = lazyWithRetry(() => import('../components/Home/DesktopLanding'));
const MobileHomeExperience = lazyWithRetry(
  () => import('../components/Home/MobileHomeExperience')
);

const HomeExperienceFallback = () => (
  <div
    className="flex min-h-[60vh] flex-col justify-center px-6 py-10 lg:px-[72px]"
    role="status"
    aria-live="polite"
  >
    <p className="font-landing text-xs font-bold uppercase tracking-[0.16em] text-[#404040] lg:text-[#c8f519]">
      ElectroShock · Zona Sur
    </p>
    <p className="mt-3 max-w-2xl text-3xl font-black uppercase leading-tight text-[#0e0e0e] lg:text-[#f6f6f6] sm:text-4xl">
      Componentes de PC y tecnología
    </p>
    <div
      className="mt-6 h-1.5 w-28 animate-pulse bg-[#c8f519] motion-reduce:animate-none"
      aria-hidden="true"
    />
    <span className="sr-only">Cargando el catálogo...</span>
  </div>
);

const Home = () => {
  const navigate = useNavigate();
  const isDesktop = useIsDesktop();
  const { setSearchQuery, setSelectedCategory } = useFilter();
  const [isLoaded, setIsLoaded] = useState(false);
  const { products: flashSaleProducts, config: flashSaleConfig } = useFlashSaleProducts();

  useScrollToTop();
  useSEO({
    ...homeMetadata(),
    keywords: 'ElectroShock, componentes pc, hardware, gaming, tecnología, Florencio Varela',
  });

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 50);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    setSelectedCategory(null);
  }, [setSelectedCategory]);

  const handleCategoryClick = useCallback((category) => {
    setSearchQuery('');
    setSelectedCategory(category);
    navigate(`/categoria/${getSlugFromCategory(category)}`);
  }, [navigate, setSearchQuery, setSelectedCategory]);

  const handleGoBuilder = useCallback(() => navigate('/armatupc'), [navigate]);
  const handleOffers = useCallback(() => navigate('/ofertas'), [navigate]);
  const flashSale = useMemo(() => ({
    enabled: flashSaleConfig.enabled && flashSaleProducts.length > 0,
    targetMs: new Date(flashSaleConfig.targetDate).getTime(),
    products: flashSaleProducts,
    onNavigate: handleOffers,
  }), [flashSaleConfig, flashSaleProducts, handleOffers]);

  return (
    <div className="relative flex-1 w-full overflow-x-clip">
      <h1 className="sr-only">
        ElectroShock · Componentes de PC, periféricos y tecnología en Florencio Varela, Zona Sur
      </h1>

      <div className="fixed inset-0 -z-10 bg-[#e4e4e4] lg:bg-[#0a0a0f]" aria-hidden="true">
        <div className="absolute inset-0">
          <div className="hidden md:block absolute inset-0 overflow-hidden">
            <div className="absolute w-1/2 h-1/2 bg-blue-900/10 rounded-full blur-3xl top-0 left-0" />
            <div className="absolute w-1/2 h-1/2 bg-purple-900/10 rounded-full blur-3xl bottom-0 right-0" />
            <div className="absolute w-1/3 h-1/3 bg-cyan-900/8 rounded-full blur-3xl top-1/3 left-1/3" />
          </div>
        </div>
      </div>

      <Suspense fallback={<HomeExperienceFallback />}>
        {isDesktop ? (
          <DesktopLanding
            onCategoryClick={handleCategoryClick}
            onBuilder={handleGoBuilder}
            flashSale={flashSale}
          />
        ) : (
          <MobileHomeExperience
            isLoaded={isLoaded}
            onCategoryClick={handleCategoryClick}
            flashSale={flashSale}
          />
        )}
      </Suspense>
    </div>
  );
};

export default Home;
