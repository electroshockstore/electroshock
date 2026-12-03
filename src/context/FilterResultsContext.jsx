import { createContext, useContext, useMemo } from 'react';

import { products as allProducts } from '../data';
import { applyProductFilters } from '../utils/productFilter';
import { useFilter } from './FilterContext';

const FilterResultsContext = createContext(null);

export function FilterResultsProvider({ children }) {
  const { debouncedSearchQuery, selectedCategory, subFilters } = useFilter();

  const filteredProducts = useMemo(
    () =>
      applyProductFilters(allProducts, {
        query: debouncedSearchQuery,
        category: selectedCategory,
        subFilters,
      }),
    [debouncedSearchQuery, selectedCategory, subFilters]
  );

  return (
    <FilterResultsContext.Provider value={filteredProducts}>
      {children}
    </FilterResultsContext.Provider>
  );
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
