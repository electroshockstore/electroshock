import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useEffect, useCallback, useMemo, useState } from 'react';
import { loadCategoryProducts } from '../data/catalogRepository';
import { fetchWithCache } from '../utils/api/fetchWithRetry';
import { PageSkeleton } from '../components/ui/Skeleton';
import ProductDetail from '../components/Catalog/ProductDetail/index';
import CategoryFilter from '../components/Catalog/CategoryFilter';
import { useFilter } from '../context/FilterContext';
import { generateSKU, getCategoryFromSlug, getSlugFromCategory } from '../utils/slugify';
import { useProductSEO } from '../hooks/useSEO';
import { useProductView } from '../hooks/useAnalytics';
import { notifyDetailMounted } from '../utils/viewTransition';
import { getAppScroller } from '../context/ScrollContext';

const ProductDetailPage = () => {
  const { id, productSku, categorySlug } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { selectedCategory, setSelectedCategory } = useFilter();
  const [product, setProduct] = useState(null);
  const [status, setStatus] = useState('loading');
  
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

  // Resolucion por categoria: la ruta canonica ya trae el slug; el alias
  // /producto/:id se resuelve contra el search-index liviano y despues
  // se carga solo el chunk de esa categoria.
  useEffect(() => {
    let cancelled = false;
    setStatus('loading');
    setProduct(null);

    const findByIdInCategory = async (category, productId) => {
      if (!category) return null;
      const categoryProducts = await loadCategoryProducts(category);
      return categoryProducts.find((p) => p.id === productId) ?? null;
    };

    const resolve = async () => {
      if (id) {
        const parsed = parseInt(id, 10);
        if (Number.isNaN(parsed)) return null;
        const bySearchId = await findByIdInCategory(
          (await findCategoryById(parsed))?.category,
          parsed
        );
        if (bySearchId) return bySearchId;
        return null;
      }

      if (productSku) {
        const category = categorySlug ? getCategoryFromSlug(categorySlug) : null;
        const categoryProducts = category ? await loadCategoryProducts(category) : [];
        const stateProductId = location.state?.productId;
        if (stateProductId) {
          return categoryProducts.find((p) => p.id === stateProductId) ?? null;
        }
        return (
          categoryProducts.find((p) => generateSKU(p.name, p.brand) === productSku) ??
          null
        );
      }

      return null;
    };

    const findCategoryById = async (productId) => {
      const index = await fetchWithCache('/data/search-index.json', {}, {
        ttl: 5 * 60 * 1000,
      });
      return Array.isArray(index) ? index.find((p) => p.id === productId) ?? null : null;
    };

    resolve()
      .then((found) => {
        if (cancelled) return;
        setProduct(found);
        setStatus(found ? 'found' : 'notfound');
      })
      .catch(() => {
        if (cancelled) return;
        setProduct(null);
        setStatus('notfound');
      });

    return () => {
      cancelled = true;
    };
  }, [id, productSku, categorySlug, location.state]);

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
    return (
      <div className="flex-1 w-full px-0 sm:px-6 py-4 sm:py-8" aria-busy="true">
        <PageSkeleton />
      </div>
    );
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
      <div className="flex-1 w-full px-0 sm:px-6 py-4 sm:py-8">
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
