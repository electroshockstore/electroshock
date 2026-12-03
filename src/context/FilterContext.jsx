import {
  createContext,
  useContext,
  useState,
  useEffect,
  useMemo,
  useCallback,
} from 'react';

import { useDebouncedValue } from '../hooks/useDebouncedValue';
import { getCategoryFromSlug } from '../utils/slugify';

const FilterContext = createContext(null);

const getInitialCategoryFromURL = () => {
  const path = window.location.pathname;
  const match = path.match(/\/categoria\/([^/]+)/);

  if (match && match[1]) {
    return getCategoryFromSlug(match[1]);
  }

  return null;
};

const applyViewTransition = (callback) => {
  const reduceMotion =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const perfLow =
    typeof document !== 'undefined' &&
    document.documentElement.classList.contains('perf-low');

  if (!document.startViewTransition || reduceMotion || perfLow) {
    callback();
    return;
  }

  document.startViewTransition(() => {
    callback();
  });
};

export function FilterProvider({ children }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(
    getInitialCategoryFromURL
  );
  const [subFilters, setSubFilters] = useState({});

  useEffect(() => {
    setSubFilters({});
  }, [selectedCategory]);

  const debouncedSearchQuery = useDebouncedValue(searchQuery, 250);

  const handleSubFilterChange = useCallback(
    (filterType, values) => {
      applyViewTransition(() => {
        setSubFilters((prev) => ({
          ...prev,
          [filterType]: values,
        }));
      });
    },
    []
  );

  const clearFilters = useCallback(() => {
    applyViewTransition(() => {
      setSearchQuery('');
      setSelectedCategory(null);
      setSubFilters({});
    });
  }, []);

  const clearSubFilters = useCallback(() => {
    applyViewTransition(() => {
      setSubFilters({});
    });
  }, []);

  const value = useMemo(
    () => ({
      searchQuery,
      debouncedSearchQuery,
      setSearchQuery,
      selectedCategory,
      setSelectedCategory,
      subFilters,
      handleSubFilterChange,
      clearFilters,
      clearSubFilters,
    }),
    [
      searchQuery,
      debouncedSearchQuery,
      selectedCategory,
      subFilters,
      handleSubFilterChange,
      clearFilters,
      clearSubFilters,
    ]
  );

  return (
    <FilterContext.Provider value={value}>
      {children}
    </FilterContext.Provider>
  );
}

export function useFilter() {
  const context = useContext(FilterContext);

  if (context === undefined || context === null) {
    throw new Error(
      'useFilter must be used within a FilterProvider'
    );
  }

  return context;
}
