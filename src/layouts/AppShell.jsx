import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useFilter } from '../context/FilterContext';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';

/**
 * AppShell — ÚNICO layout de la app (PWA).
 *
 * Un solo Header + un solo Footer para todas las rutas. Las páginas
 * devuelven SOLO su contenido (fondos incluidos); nada de shells
 * duplicados por página ni forks de layout por breakpoint.
 *
 * Excepciones explícitas por ruta:
 * - `/` → el Header global se oculta en desktop (lg+), porque el
 *   landing desktop pinta su propio header claro (LandingNav).
 * - `/armatupc` (+ alias legacy) → sin Footer: es pantalla completa
 *   `h-screen overflow-clip` y el footer rompería su scroll interno.
 */
const FOOTER_HIDDEN_PREFIXES = ['/armatupc', '/pc-builder'];

const AppShell = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { setSearchQuery, setSelectedCategory, clearSubFilters } = useFilter();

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

      <main className="flex-1 w-full flex flex-col relative">
        <Outlet />
      </main>

      {!hideFooter && <Footer />}
    </div>
  );
};

export default AppShell;
