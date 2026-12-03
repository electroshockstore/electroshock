import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useScrollToTop } from '../hooks/useScrollToTop';
import CategoryFilter from '../components/Catalog/CategoryFilter';
import DesktopLanding from '../components/Home/DesktopLanding';
import CircuitPattern from '../components/Home/DesktopLanding/CircuitPattern';
import ShowcaseHero from '../components/Home/DesktopLanding/ShowcaseHero';
import ComboEntregaSection from '../components/Home/DesktopLanding/ComboEntregaSection';
import MayoristaSection from '../components/Home/DesktopLanding/MayoristaSection';
import { HotSaleSection } from '../components/Home/FlashSale';

import { useFilter } from '../context/FilterContext';
import { getSlugFromCategory } from '../utils/slugify';
import { useSEO } from '../hooks/useSEO';
import { useFlashSaleProducts } from '../hooks/useFlashSaleProducts';

const Home = () => {
  const navigate = useNavigate();
  const { setSearchQuery, setSelectedCategory } = useFilter();
  const [isLoaded, setIsLoaded] = useState(false);
  
  const { products: flashSaleProducts, config: flashSaleConfig } = useFlashSaleProducts();
  
  useScrollToTop();
  
  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 50);
    return () => clearTimeout(timer);
  }, []);

  useSEO({
    title: 'ElectroShock | Catálogo de Venta - Tecnología y Componentes PC',
    description: 'Catálogo completo de productos ElectroShock. Encuentra los mejores componentes para PC, hardware gaming, periféricos y más.',
    keywords: 'ElectroShock, componentes pc, hardware, gaming, tecnología',
    type: 'website'
  });

  useEffect(() => {
    setSelectedCategory(null);
  }, [setSelectedCategory]);

  const handleCategoryClick = (category) => {
    setSearchQuery('');
    setSelectedCategory(category);
    const slug = getSlugFromCategory(category);
    navigate(`/categoria/${slug}`);
  };

  const handleGoBuilder = () => {
    navigate('/armatupc');
  };

  return (
    <>
      <div className="fixed inset-0 -z-10 bg-[#e4e4e4] lg:bg-[#0a0a0f]">
        <div className="absolute inset-0">
          <div className="hidden md:block absolute inset-0 overflow-hidden">
            <div 
              className="absolute w-1/2 h-1/2 bg-blue-900/10 rounded-full blur-3xl top-0 left-0" 
            />
            <div 
              className="absolute w-1/2 h-1/2 bg-purple-900/10 rounded-full blur-3xl bottom-0 right-0" 
            />
            <div 
              className="absolute w-1/3 h-1/3 bg-cyan-900/8 rounded-full blur-3xl top-1/3 left-1/3" 
            />
          </div>
        </div>
      </div>
      

      <main className="flex-1 w-full flex flex-col relative overflow-x-clip">
        <div className="w-full flex-1 flex flex-col">
          <div className="hidden lg:block">
            <DesktopLanding
              onCategoryClick={handleCategoryClick}
              onBuilder={handleGoBuilder}
              flashSale={{
                enabled: flashSaleConfig.enabled && flashSaleProducts.length > 0,
                targetMs: new Date(flashSaleConfig.targetDate).getTime(),
                products: flashSaleProducts,
                onNavigate: () => navigate('/ofertas'),
              }}
            />
          </div>

          <div className={`hidden sm:block lg:hidden px-3 sm:px-4 py-3 sm:py-4 bg-[#e4e4e4] transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
            <CategoryFilter 
              selectedCategory={null}
              onCategoryChange={handleCategoryClick}
            />
          </div>

          <div className="relative lg:hidden">
            <CircuitPattern
              id="es-circuit-mobile"
              className="pointer-events-none absolute inset-0 z-0"
            />
            <div className="relative z-10">
              <ShowcaseHero onCategoryClick={handleCategoryClick} />
            </div>
          </div>

          {flashSaleConfig.enabled && flashSaleProducts.length > 0 && (
            <div className={`relative lg:hidden transition-opacity duration-700 delay-200 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
              <div className="landing-grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
              <HotSaleSection
                targetMs={new Date(flashSaleConfig.targetDate).getTime()}
                products={flashSaleProducts}
              />
            </div>
          )}

          <div className={`relative lg:hidden transition-opacity duration-700 delay-200 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
            <div className="landing-grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
            <ComboEntregaSection />
          </div>

          <div className={`relative lg:hidden transition-opacity duration-700 delay-200 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
            <div className="landing-grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
            <MayoristaSection />
          </div>

        </div>
      </main>
    </>
  );
};

export default Home;
