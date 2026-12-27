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
import SectionHero from '../components/ui/SectionHero';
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

  const { products: filteredProducts, isLoading, sourceProducts } = useFilteredProducts();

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
            <SectionHero
              as="h1"
              eyebrow={`Catálogo · ${sortedProducts.length} ${
                sortedProducts.length === 1 ? 'producto' : 'productos'
              }`}
              title={displayCategory.toUpperCase()}
              count={String(sortedProducts.length).padStart(2, '0')}
              countLabel={sortedProducts.length === 1 ? 'PRODUCTO' : 'PRODUCTOS'}
              description={categoryIntro}
            />
          ) : (
            <SectionHero
              as="h1"
              animateTitle={false}
              eyebrow={`Búsqueda · ${sortedProducts.length} ${
                sortedProducts.length === 1 ? 'resultado' : 'resultados'
              }`}
              title={`“${searchQuery.trim()}”`}
              count={String(sortedProducts.length).padStart(2, '0')}
              countLabel={sortedProducts.length === 1 ? 'RESULTADO' : 'RESULTADOS'}
              description={categoryIntro}
              action={
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition-colors duration-200 hover:bg-white/20 active:scale-95 sm:text-sm"
                >
                  Limpiar búsqueda
                </button>
              }
            />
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
        sourceProducts={sourceProducts}
        isLoading={isLoading}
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
