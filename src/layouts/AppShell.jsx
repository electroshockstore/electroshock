import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useFilter } from '../context/FilterContext';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';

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

      <main id="main-content" className="flex-1 w-full flex flex-col relative">
        <Outlet />
      </main>

      {!hideFooter && <Footer />}
    </div>
  );
};

export default AppShell;
