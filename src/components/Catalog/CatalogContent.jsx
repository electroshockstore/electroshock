import { memo } from 'react';
import SidebarFilters from './SidebarFilters';
import CatalogToolbar from './CatalogToolbar';
import ProductGrid from './ProductGrid';
import EmptyState from './EmptyState';

const CatalogContent = ({
  selectedCategory,
  filters,
  onFilterChange,
  onClearFilters,
  sortOrder,
  onSortChange,
  viewMode,
  onViewModeToggle,
  products,
  sourceProducts = [],
  onProductClick,
  onReset,
  isLoading = false
}) => {
  const showSidebar = selectedCategory && selectedCategory !== 'Todos';
  const hasProducts = products.length > 0;

  return (
    <div className="flex flex-col lg:flex-row gap-6 min-h-[60vh] px-2 sm:px-6 pb-8 pt-4 sm:pt-6">
      {showSidebar && (
        <aside className="hidden lg:block lg:flex-shrink-0 lg:pt-20 filters-sidebar">
          <SidebarFilters
            selectedCategory={selectedCategory}
            filters={filters}
            onFilterChange={onFilterChange}
            onClearFilters={onClearFilters}
            allProducts={sourceProducts}
          />
        </aside>
      )}
      
      <div className="flex-1 min-w-0 view-mode-container">
        <CatalogToolbar
          showFilters={showSidebar}
          selectedCategory={selectedCategory}
          filters={filters}
          onFilterChange={onFilterChange}
          onClearFilters={onClearFilters}
          sortOrder={sortOrder}
          onSortChange={onSortChange}
          viewMode={viewMode}
          onViewModeToggle={onViewModeToggle}
          hasProducts={hasProducts}
          sourceProducts={sourceProducts}
        />

        {isLoading ? (
          <div
            className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-1.5 sm:gap-4 animate-pulse"
            aria-busy="true"
            aria-label="Cargando productos"
          >
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="h-64 rounded-xl bg-slate-300/50" />
            ))}
          </div>
        ) : hasProducts ? (
          <ProductGrid
            products={products}
            viewMode={viewMode}
            openModal={onProductClick}
          />
        ) : (
          <EmptyState onReset={onReset} />
        )}
      </div>
    </div>
  );
};

export default memo(CatalogContent);
