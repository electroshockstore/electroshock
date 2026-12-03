import { useState, useMemo, useCallback, useEffect } from 'react';
import { safeStorage } from '../utils/storage/safeStorage';

export const useCatalogState = (filteredProducts) => {
  const [viewMode, setViewMode] = useState(() =>
    safeStorage.getItem('catalogViewMode', 'grid')
  );
  const [sortOrder, setSortOrder] = useState(null);

  useEffect(() => {
    safeStorage.setItem('catalogViewMode', viewMode);
  }, [viewMode]);

  const sortedProducts = useMemo(() => {
    if (!sortOrder || filteredProducts.length === 0) return filteredProducts;
    
    const sorted = filteredProducts.slice();
    
    if (sortOrder === 'asc') {
      sorted.sort((a, b) => (a.price || 0) - (b.price || 0));
    } else {
      sorted.sort((a, b) => (b.price || 0) - (a.price || 0));
    }
    
    return sorted;
  }, [filteredProducts, sortOrder]);

  const toggleViewMode = useCallback(() => {
    setViewMode(prev => prev === 'grid' ? 'list' : 'grid');
  }, []);

  return {
    viewMode,
    sortOrder,
    sortedProducts,
    setSortOrder,
    toggleViewMode
  };
};
