import { useParams } from 'react-router-dom';
import { useFilter } from '../context/FilterContext';
import { FilterResultsProvider, useFilteredProducts } from '../context/FilterResultsContext';
import { useCatalogState } from '../hooks/useCatalogState';
import { useCatalogNavigation } from '../hooks/useCatalogNavigation';
import { useCatalogSync } from '../hooks/useCatalogSync';
import { useCategorySEO } from '../hooks/useSEO';
import { useProductListView, useCategoryTracking } from '../hooks/useAnalytics';
import { useScrollToTop } from '../hooks/useScrollToTop';
import { getCategoryFromSlug } from '../utils/slugify';
import { getCategoryIntro } from '../seo/site';
import SectionTitle from '../components/ui/SectionTitle';
import CategoryFilter from '../components/Catalog/CategoryFilter';
import CatalogContent from '../components/Catalog/CatalogContent';

const CatalogView = () => {
  const { categorySlug } = useParams();
  
  const { 
    searchQuery, 
    setSearchQuery, 
    selectedCategory, 
    setSelectedCategory,
    subFilters,
    handleSubFilterChange,
    clearSubFilters
  } = useFilter();

  const filteredProducts = useFilteredProducts();

  useScrollToTop();

  const { viewMode, sortOrder, sortedProducts, setSortOrder, toggleViewMode } = useCatalogState(filteredProducts);
  
  const {
    handleCategoryChange,
    handleProductClick,
    handleReset
  } = useCatalogNavigation(setSelectedCategory, setSearchQuery, clearSubFilters);

  useCatalogSync(categorySlug, selectedCategory, setSelectedCategory, clearSubFilters);

  const listName = selectedCategory && selectedCategory !== 'Todos' 
    ? `Category: ${selectedCategory}` 
    : 'All Products';
  useProductListView(sortedProducts, listName);
  useCategoryTracking(selectedCategory, sortedProducts.length);

  const knownCategory = categorySlug ? getCategoryFromSlug(categorySlug) : null;
  const isKnownCategory = Boolean(knownCategory);

  useCategorySEO(selectedCategory || knownCategory, filteredProducts.length, {
    isKnownCategory,
    canonicalPath: categorySlug ? `/categoria/${categorySlug}` : '/buscar',
    robots:
      !categorySlug || !isKnownCategory
        ? 'noindex, follow'
        : 'index, follow, max-image-preview:large',
  });

  const displayCategory = selectedCategory || knownCategory;
  const categoryIntro = displayCategory ? getCategoryIntro(displayCategory) : '';

  return (
    <div className="w-full catalog-bg overflow-clip relative">
      <div className="hidden sm:block px-4 sm:px-6 py-4 sm:py-6 relative z-30">
        <CategoryFilter 
          selectedCategory={selectedCategory}
          onCategoryChange={handleCategoryChange}
        />
      </div>

      {(displayCategory || searchQuery.trim()) && (
        <div className="px-4 sm:px-6 pt-4 sm:pt-6">
          {displayCategory ? (
            <SectionTitle
              as="h1"
              tone="dark"
              eyebrow={`Catálogo · ${sortedProducts.length} ${
                sortedProducts.length === 1 ? 'producto' : 'productos'
              }`}
              titleTop={displayCategory.toUpperCase()}
              titleAccent={`${sortedProducts.length} ${
                sortedProducts.length === 1 ? 'PRODUCTO' : 'PRODUCTOS'
              }`}
            />
          ) : (
            <SectionTitle
              as="h1"
              tone="dark"
              eyebrow={`Búsqueda · ${sortedProducts.length} ${
                sortedProducts.length === 1 ? 'resultado' : 'resultados'
              }`}
              titleTop="Resultados"
              titleAccent={`“${searchQuery.trim()}”`}
              action={
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="rounded-full border border-gray-200 bg-white px-3 py-1.5 text-xs font-semibold text-gray-600 shadow-sm transition-all duration-200 hover:bg-gray-50 hover:text-gray-900 active:scale-95 sm:text-sm"
                >
                  Limpiar búsqueda
                </button>
              }
            />
          )}
          {categoryIntro && (
            <p className="mt-3 max-w-3xl text-sm font-medium leading-relaxed text-gray-600 sm:text-base">
              {categoryIntro}
            </p>
          )}
        </div>
      )}

      <CatalogContent
        selectedCategory={selectedCategory}
        filters={subFilters}
        onFilterChange={handleSubFilterChange}
        onClearFilters={clearSubFilters}
        sortOrder={sortOrder}
        onSortChange={setSortOrder}
        viewMode={viewMode}
        onViewModeToggle={toggleViewMode}
        products={sortedProducts}
        onProductClick={handleProductClick}
        onReset={handleReset}
      />
    </div>
  );
};

const Catalog = () => (
  <FilterResultsProvider>
    <CatalogView />
  </FilterResultsProvider>
);

export default Catalog;
