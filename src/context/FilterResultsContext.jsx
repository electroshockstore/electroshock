import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';

import { loadAllProducts, loadCategoryProducts } from '../data/catalogRepository';
import { applyProductFilters } from '../utils/productFilter';
import { getCategoryFromSlug } from '../utils/slugify';
import { useFilter } from './FilterContext';

const FilterResultsContext = createContext(null);

const ALL_KEY = '__all__';

export function FilterResultsProvider({ children }) {
  const { debouncedSearchQuery, selectedCategory, subFilters } = useFilter();
  const { categorySlug } = useParams();

  // La URL manda en el primer render: si hay categoria en la ruta se carga
  // solo ese chunk; sin categoria (o "Todos") se carga el catalogo completo.
  const routeCategory = categorySlug ? getCategoryFromSlug(categorySlug) : null;
  const effectiveCategory = selectedCategory ?? routeCategory ?? null;
  const neededKey =
    !effectiveCategory || effectiveCategory === 'Todos' ? ALL_KEY : effectiveCategory;

  const [sourceProducts, setSourceProducts] = useState([]);
  const [loadedKey, setLoadedKey] = useState(null);
  const requestRef = useRef(0);

  useEffect(() => {
    if (loadedKey === neededKey) return undefined;

    const requestId = (requestRef.current += 1);
    let cancelled = false;

    const loader =
      neededKey === ALL_KEY ? loadAllProducts() : loadCategoryProducts(neededKey);

    loader
      .then((products) => {
        if (cancelled || requestRef.current !== requestId) return;
        setSourceProducts(products);
        setLoadedKey(neededKey);
      })
      .catch(() => {
        if (cancelled || requestRef.current !== requestId) return;
        setSourceProducts([]);
        setLoadedKey(neededKey);
      });

    return () => {
      cancelled = true;
    };
  }, [neededKey, loadedKey]);

  const isLoading = loadedKey !== neededKey;

  const filteredProducts = useMemo(
    () =>
      applyProductFilters(sourceProducts, {
        query: debouncedSearchQuery,
        category: effectiveCategory,
        subFilters,
      }),
    [sourceProducts, debouncedSearchQuery, effectiveCategory, subFilters]
  );

  const value = useMemo(
    () => ({ products: filteredProducts, isLoading, sourceProducts }),
    [filteredProducts, isLoading, sourceProducts]
  );

  return <FilterResultsContext.Provider value={value}>{children}</FilterResultsContext.Provider>;
}

export function useFilteredProducts() {
  const context = useContext(FilterResultsContext);

  if (context === undefined || context === null) {
    throw new Error(
      'useFilteredProducts must be used within FilterResultsProvider'
    );
  }

  return context;
}
