import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useEffect, useCallback, useMemo, useState } from 'react';
import {
  getProductRouteKey,
  peekRouteProduct,
  resolveRouteProduct,
} from '../data/productLookup';
import ProductDetail from '../components/Catalog/ProductDetail/index';
import CategoryFilter from '../components/Catalog/CategoryFilter';
import { useFilter } from '../context/FilterContext';
import { generateSKU, getSlugFromCategory } from '../utils/slugify';
import { useProductSEO } from '../hooks/useSEO';
import { useProductView } from '../hooks/useAnalytics';
import { notifyDetailMounted } from '../utils/viewTransition';
import { getAppScroller } from '../context/ScrollContext';

const ProductDetailPage = () => {
  const { id, productSku, categorySlug } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { selectedCategory, setSelectedCategory } = useFilter();
  const stateProductId = location.state?.productId;
  const lookupParams = useMemo(
    () => ({ id, productSku, categorySlug, stateProductId }),
    [id, productSku, categorySlug, stateProductId]
  );
  const lookupKey = getProductRouteKey(lookupParams);
  const [resolved, setResolved] = useState(() => {
    const initial = peekRouteProduct(lookupParams);
    return { key: lookupKey, product: initial, status: initial ? 'found' : 'loading' };
  });
  const current =
    resolved.key === lookupKey
      ? resolved
      : (() => {
          const cached = peekRouteProduct(lookupParams);
          return { key: lookupKey, product: cached, status: cached ? 'found' : 'loading' };
        })();
  const { product, status } = current;

  useEffect(() => {
    const scroller = getAppScroller();
    if (scroller) {
      scroller.scrollTop = 0;
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  }, [id, productSku]);

  useEffect(() => {
    notifyDetailMounted();
  }, []);

  // La ruta canonica resuelve por cache de categoria; el alias /producto/:id
  // usa el search-index liviano. El boot precarga el resultado para que el
  // primer render pinte el producto sin skeleton intermedio.
  useEffect(() => {
    const cached = peekRouteProduct(lookupParams);
    if (cached) {
      setResolved((prev) =>
        prev.key === lookupKey && prev.product === cached && prev.status === 'found'
          ? prev
          : { key: lookupKey, product: cached, status: 'found' }
      );
      return undefined;
    }

    let cancelled = false;
    setResolved((prev) =>
      prev.key === lookupKey && prev.status === 'loading'
        ? prev
        : { key: lookupKey, product: null, status: 'loading' }
    );

    resolveRouteProduct(lookupParams)
      .then((found) => {
        if (cancelled) return;
        setResolved({
          key: lookupKey,
          product: found ?? null,
          status: found ? 'found' : 'notfound',
        });
      })
      .catch(() => {
        if (cancelled) return;
        setResolved({ key: lookupKey, product: null, status: 'notfound' });
      });

    return () => {
      cancelled = true;
    };
  }, [lookupKey, lookupParams]);

  const canonicalPath = useMemo(() => {
    if (!product) return null;
    return `/categoria/${getSlugFromCategory(product.category)}/${generateSKU(product.name, product.brand)}`;
  }, [product]);

  useEffect(() => {
    if (product && canonicalPath && location.pathname !== canonicalPath) {
      navigate(canonicalPath, { replace: true, state: { productId: product.id } });
    }
  }, [product, canonicalPath, location.pathname, navigate]);

  useProductSEO(product, {
    robots: status === 'notfound' ? 'noindex, follow' : undefined,
  });
  useProductView(product);

  useEffect(() => {
    if (product && product.category !== selectedCategory) {
      setSelectedCategory(product.category);
    }
  }, [product, selectedCategory, setSelectedCategory]);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    if (category) {
      const slug = getSlugFromCategory(category);
      navigate(`/categoria/${slug}`);
    } else {
      navigate('/');
    }
  };

  const handleClose = useCallback(() => {
    if (window.history.length > 2) {
      window.history.back();
    } else {
      if (categorySlug) {
        navigate(`/categoria/${categorySlug}`, { replace: true });
      } else {
        navigate('/', { replace: true });
      }
    }
  }, [categorySlug, navigate]);

  if (status === 'loading') {
    return <div className="flex-1 w-full min-h-[70vh]" aria-hidden="true" />;
  }

  if (!product) {
    return (
      <div className="flex-1 flex items-center justify-center py-16">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Producto no encontrado</h2>
          <button
            onClick={handleClose}
            className="px-6 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors active:scale-95"
          >
            Volver al catálogo
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="flex-1 w-full px-0 sm:px-6 pb-4 pt-0 sm:py-8">
        <div className="hidden sm:block mb-4 sm:mb-6 px-4 sm:px-0">
          <CategoryFilter 
            selectedCategory={selectedCategory}
            onCategoryChange={handleCategoryChange}
          />
        </div>
        <ProductDetail product={product} onClose={handleClose} isPage={true} />
      </div>
    </>
  );
};

export default ProductDetailPage;
