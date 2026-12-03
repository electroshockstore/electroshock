import { useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { getSlugFromCategory, generateSKU } from '../utils/slugify';
import { useViewTransition } from './useViewTransition';
import { canUseViewTransition, awaitDetailMount } from '../utils/viewTransition';
import { getAppScroller } from '../context/ScrollContext';

export const useCatalogNavigation = (setSelectedCategory, setSearchQuery, clearSubFilters) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { startTransition } = useViewTransition();

  const handleCategoryChange = useCallback((category) => {
    const targetPath = category && category !== 'Todos' 
      ? `/categoria/${getSlugFromCategory(category)}`
      : '/';
    
    if (location.pathname === targetPath) {
      return;
    }

    startTransition(() => {
      setSearchQuery('');
      setSelectedCategory(category);
      navigate(targetPath);
    });
  }, [setSelectedCategory, setSearchQuery, navigate, location.pathname, startTransition]);

  const handleProductClick = useCallback((product) => {
    import('../pages/ProductDetailPage');

    startTransition(async () => {
      const detailMounted = canUseViewTransition() ? awaitDetailMount() : null;

      const categorySlug = getSlugFromCategory(product.category);
      const productSku = generateSKU(product.name, product.brand);
      navigate(`/categoria/${categorySlug}/${productSku}`, {
        state: { productId: product.id }
      });

      const scroller = getAppScroller();
      if (scroller) {
        scroller.scrollTop = 0;
      } else if (typeof window !== 'undefined' && window.scrollY > 0) {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      }

      if (detailMounted) await detailMounted;
    });
  }, [navigate, startTransition]);

  const handleGoHome = useCallback(() => {
    if (location.pathname === '/') {
      return;
    }

    startTransition(() => {
      setSelectedCategory(null);
      setSearchQuery('');
      clearSubFilters();
      navigate('/');
    });
  }, [setSelectedCategory, setSearchQuery, clearSubFilters, navigate, location.pathname, startTransition]);

  const handleReset = useCallback(() => {
    if (location.pathname === '/') {
      clearSubFilters();
      return;
    }

    startTransition(() => {
      clearSubFilters();
      navigate('/');
    });
  }, [clearSubFilters, navigate, location.pathname, startTransition]);

  return {
    handleCategoryChange,
    handleProductClick,
    handleGoHome,
    handleReset
  };
};
