import { useEffect } from 'react';
import { getCategoryFromSlug } from '../utils/slugify';

export const useCatalogSync = (categorySlug, selectedCategory, setSelectedCategory, clearSubFilters) => {
  useEffect(() => {
    if (categorySlug) {
      const category = getCategoryFromSlug(categorySlug);
      if (category && category !== selectedCategory) {
        clearSubFilters();
        setSelectedCategory(category);
      }
    }
  }, [categorySlug, selectedCategory, setSelectedCategory, clearSubFilters]);

  return false;
};
