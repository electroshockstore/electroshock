import { useMemo } from 'react';
import { normalizeFilterValue } from '../utils/filterNormalizers';
import { getAllowedFilters, getFilterKey } from '../utils/filterConfig';
import { getSorterForFilter } from '../utils/filterSorters';

export const useCategoryFilters = (selectedCategory, products) => {
  return useMemo(() => {
    if (selectedCategory === 'Todos') return {};

    const categoryProducts = products.filter(p => p.category === selectedCategory);
    const dynamicFilters = {};
    const allowedFilters = getAllowedFilters(selectedCategory);

    categoryProducts.forEach(product => {
      if (!product.specifications) return;

      Object.entries(product.specifications).forEach(([key, value]) => {
        const filterKey = getFilterKey(key);
        
        if (!allowedFilters.includes(filterKey)) return;
        
        if (!dynamicFilters[filterKey]) {
          dynamicFilters[filterKey] = new Set();
        }
        
        if (value) {
          const normalized = normalizeFilterValue(filterKey, value);
          if (normalized) {
            dynamicFilters[filterKey].add(normalized);
          }
        }
      });
    });

    const result = {};
    Object.entries(dynamicFilters).forEach(([key, valueSet]) => {
      if (valueSet.size > 0) {
        const sorter = getSorterForFilter(key);
        result[key] = Array.from(valueSet).sort(sorter);
      }
    });

    return result;
  }, [selectedCategory, products]);
};
