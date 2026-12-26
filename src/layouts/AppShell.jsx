import { Suspense } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useFilterActions } from '../context/FilterContext';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import { PageSkeleton } from '../components/ui/Skeleton';

const FOOTER_HIDDEN_PREFIXES = ['/armatupc', '/pc-builder'];

const AppShell = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { setSearchQuery, setSelectedCategory, clearSubFilters } = useFilterActions();

  const isHome = pathname === '/';
  const hideFooter = FOOTER_HIDDEN_PREFIXES.some((prefix) => pathname.startsWith(prefix));

  const handleGoHome = () => {
    setSelectedCategory(null);
    setSearchQuery('');
    clearSubFilters();
    navigate('/');
  };

  return (
    <div className="min-h-screen w-full flex flex-col relative overflow-x-clip">
      <Header onGoHome={handleGoHome} className={isHome ? 'lg:hidden' : ''} />

      {/* Un único límite de Suspense para todas las rutas: al navegar, la pantalla
          anterior permanece visible hasta que el chunk de la próxima está listo,
          así no aparece ningún skeleton intermedio. */}
      <main id="main-content" className="flex-1 w-full flex flex-col relative">
        <Suspense fallback={<PageSkeleton />}>
          <Outlet />
        </Suspense>
      </main>

      {!hideFooter && <Footer />}
    </div>
  );
};

export default AppShell;
