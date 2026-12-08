import { useCallback, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFilter } from '../context/FilterContext';
import { useScrollToTop } from '../hooks/useScrollToTop';
import { useIsDesktop } from '../hooks/useMediaQuery';
import { useSEO } from '../hooks/useSEO';
import { useFlashSaleProducts } from '../hooks/useFlashSaleProducts';
import { homeMetadata } from '../seo/metadata';
import { getSlugFromCategory } from '../utils/slugify';
import DesktopLanding from '../components/Home/DesktopLanding';
import MobileHomeExperience from '../components/Home/MobileHomeExperience';

const Home = () => {
  const navigate = useNavigate();
  const isDesktop = useIsDesktop();
  const { setSearchQuery, setSelectedCategory } = useFilter();
  const { products: flashSaleProducts, config: flashSaleConfig } = useFlashSaleProducts();

  useScrollToTop();
  useSEO({
    ...homeMetadata(),
    keywords: 'ElectroShock, componentes pc, hardware, gaming, tecnología, Florencio Varela',
  });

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

      <div className="fixed inset-0 -z-10 bg-[#e4e4e4]" aria-hidden="true">
        <div className="absolute inset-0">
          <div className="hidden md:block absolute inset-0 overflow-hidden">
            <div className="absolute w-1/2 h-1/2 bg-blue-900/10 rounded-full blur-3xl top-0 left-0" />
            <div className="absolute w-1/2 h-1/2 bg-purple-900/10 rounded-full blur-3xl bottom-0 right-0" />
            <div className="absolute w-1/3 h-1/3 bg-cyan-900/8 rounded-full blur-3xl top-1/3 left-1/3" />
          </div>
        </div>
      </div>

      {isDesktop ? (
        <DesktopLanding
          onCategoryClick={handleCategoryClick}
          onBuilder={handleGoBuilder}
          flashSale={flashSale}
        />
      ) : (
        <MobileHomeExperience
          onCategoryClick={handleCategoryClick}
          flashSale={flashSale}
        />
      )}
    </div>
  );
};

export default Home;
