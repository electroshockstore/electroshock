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
// Acciones estables: quien solo dispara cambios no se suscribe al estado
// (antes cada keystroke del buscador re-renderizaba a todos los consumidores).
const FilterActionsContext = createContext(null);

const getInitialCategoryFromURL = () => {
  const path = window.location.pathname;
  const match = path.match(/\/categoria\/([^/]+)/);

  if (match && match[1]) {
    return getCategoryFromSlug(match[1]);
  }

  return null;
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
      setSubFilters((prev) => ({
        ...prev,
        [filterType]: values,
      }));
    },
    []
  );

  const clearFilters = useCallback(() => {
    setSearchQuery('');
    setSelectedCategory(null);
    setSubFilters({});
  }, []);

  const clearSubFilters = useCallback(() => {
    setSubFilters({});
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

  const actionsValue = useMemo(
    () => ({
      setSearchQuery,
      setSelectedCategory,
      handleSubFilterChange,
      clearFilters,
      clearSubFilters,
    }),
    [setSearchQuery, setSelectedCategory, handleSubFilterChange, clearFilters, clearSubFilters]
  );

  return (
    <FilterActionsContext.Provider value={actionsValue}>
      <FilterContext.Provider value={value}>{children}</FilterContext.Provider>
    </FilterActionsContext.Provider>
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

export function useFilterActions() {
  const context = useContext(FilterActionsContext);

  if (context === undefined || context === null) {
    throw new Error(
      'useFilterActions must be used within a FilterProvider'
    );
  }

  return context;
}
