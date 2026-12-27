import { Suspense, useEffect } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useFilterActions } from '../context/FilterContext';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import { isBootPhase, markFirstPaintComplete } from '../utils/firstPaint';

const FOOTER_HIDDEN_PREFIXES = ['/armatupc', '/pc-builder'];

// Marks the end of the cold-start phase once the real route content painted.
// Until then TextMotion keeps above-the-fold content in its final state.
const FirstPaintMarker = () => {
  useEffect(() => {
    if (!isBootPhase()) return undefined;

    let frameId = 0;

    const schedule = (callback) => {
      if (typeof requestAnimationFrame !== 'function') {
        callback();
        return;
      }
      frameId = requestAnimationFrame(callback);
    };

    const check = () => {
      if (!isBootPhase()) return;
      const main = document.getElementById('main-content');
      if (main && main.childElementCount > 0) {
        schedule(() => schedule(markFirstPaintComplete));
        return;
      }
      schedule(check);
    };

    check();
    return () => {
      if (typeof cancelAnimationFrame === 'function') cancelAnimationFrame(frameId);
    };
  }, []);

  return null;
};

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
      <FirstPaintMarker />
      <Header onGoHome={handleGoHome} className={isHome ? 'lg:hidden' : ''} />

      {/* Un único límite de Suspense para todas las rutas: al navegar, la pantalla
          anterior permanece visible hasta que el chunk de la próxima está listo.
          En cold start el boot ya precargó el chunk; si aun así suspende, el
          fallback es neutro (sin skeleton que parpadee). */}
      <main id="main-content" className="flex-1 w-full flex flex-col relative">
        <Suspense fallback={null}>
          <Outlet />
        </Suspense>
      </main>

      {!hideFooter && <Footer />}
    </div>
  );
};

export default AppShell;
