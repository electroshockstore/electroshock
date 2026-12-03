import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useScrollToTop } from '../hooks/useScrollToTop';
// AppShell (layouts/AppShell.jsx) provee Header + Footer globales.
import CategoryFilter from '../components/Catalog/CategoryFilter';
import DesktopLanding from '../components/Home/DesktopLanding';
import CircuitPattern from '../components/Home/DesktopLanding/CircuitPattern';
// Mismas secciones del landing desktop, reutilizadas en mobile/tablet
// (cada una es responsive por dentro: se apilan bajo lg).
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
  
  // Cargar productos de Flash Sale
  const { products: flashSaleProducts, config: flashSaleConfig } = useFlashSaleProducts();
  
  // Scroll al inicio
  useScrollToTop();
  
  // Activar animaciones después de un pequeño delay
  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 50);
    return () => clearTimeout(timer);
  }, []);

  // SEO para Home
  useSEO({
    title: 'ElectroShock | Catálogo de Venta - Tecnología y Componentes PC',
    description: 'Catálogo completo de productos ElectroShock. Encuentra los mejores componentes para PC, hardware gaming, periféricos y más.',
    keywords: 'ElectroShock, componentes pc, hardware, gaming, tecnología',
    type: 'website'
  });

  // Limpiar categoría seleccionada al entrar al Home
  useEffect(() => {
    setSelectedCategory(null);
  }, [setSelectedCategory]);

  const handleCategoryClick = (category) => {
    // La búsqueda anterior no aplica a la nueva categoría: limpiarla
    // evita resultados erróneos por el query residual.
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
      {/* Background Gradients - Solo desktop */}
      {/* Background: claro brutalista en mobile/tablet (<lg), oscuro en
          landing desktop (el DesktopLanding pinta su propia superficie).
          El pattern PCB ya NO va acá: dejó de ser una capa `fixed` global
          (se sentía "pegada" al scrollear) y ahora vive solo en el hero
          mobile, como capa `absolute` que scrollea con la sección. */}
      <div className="fixed inset-0 -z-10 bg-[#e4e4e4] lg:bg-[#0a0a0f]">
        {/* Wrapper interno para contener los gradientes */}
        <div className="absolute inset-0">
          <div className="hidden md:block absolute inset-0 overflow-hidden">
            {/* Gradient 1 */}
            <div 
              className="absolute w-1/2 h-1/2 bg-blue-900/10 rounded-full blur-3xl top-0 left-0" 
            />
            {/* Gradient 2 */}
            <div 
              className="absolute w-1/2 h-1/2 bg-purple-900/10 rounded-full blur-3xl bottom-0 right-0" 
            />
            {/* Gradient 3 */}
            <div 
              className="absolute w-1/3 h-1/3 bg-cyan-900/8 rounded-full blur-3xl top-1/3 left-1/3" 
            />
          </div>
        </div>
      </div>
      
      {/* El landing desktop trae su propio header claro (como la referencia).
          El Header global lo monta AppShell (oculto en lg solo en `/`). */}

      <main className="flex-1 w-full flex flex-col relative overflow-x-clip">
        <div className="w-full flex-1 flex flex-col">
          {/* Landing desktop (lg+) — mobile/tablet usan el árbol de abajo */}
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

          {/* CategoryFilter - Solo Desktop con fade-in */}
          <div className={`hidden sm:block lg:hidden px-3 sm:px-4 py-3 sm:py-4 bg-[#e4e4e4] transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
            <CategoryFilter 
              selectedCategory={null}
              onCategoryChange={handleCategoryClick}
            />
          </div>

          {/* Hero — MISMO ShowcaseHero del desktop (responsive por dentro).
              En mobile se apila: título + titular + tile + categorías + pasos. */}
          <div className="relative lg:hidden">
            {/* Textura PCB del hero mobile: capa `absolute` que scrollea con
                la sección (antes era un fondo `fixed` global que el contenido
                atravesaba al scrollear y daba sensación de app rota). */}
            <CircuitPattern
              id="es-circuit-mobile"
              className="pointer-events-none absolute inset-0 z-0"
            />
            <div className="relative z-10">
              <ShowcaseHero onCategoryClick={handleCategoryClick} />
            </div>
          </div>

          {/* Flash Sale — 2ª posición, arquitectura original del mobile con skin claro */}
          {flashSaleConfig.enabled && flashSaleProducts.length > 0 && (
            <div className={`relative lg:hidden transition-opacity duration-700 delay-200 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
              {/* Grilla tenue (mismo patrón que la card de retiro) */}
              <div className="landing-grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
              <HotSaleSection
                targetMs={new Date(flashSaleConfig.targetDate).getTime()}
                products={flashSaleProducts}
              />
            </div>
          )}

          {/* Combo + entrega — MISMA sección del desktop (cards apiladas) */}
          <div className={`relative lg:hidden transition-opacity duration-700 delay-200 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
            {/* Grilla tenue (mismo patrón que la card de retiro) */}
            <div className="landing-grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
            <ComboEntregaSection />
          </div>

          {/* Mayorista — MISMA sección del desktop (packs de 3) */}
          <div className={`relative lg:hidden transition-opacity duration-700 delay-200 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
            {/* Grilla tenue (mismo patrón que la card de retiro) */}
            <div className="landing-grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
            <MayoristaSection />
          </div>

        </div>
      </main>
    </>
  );
};

export default Home;
