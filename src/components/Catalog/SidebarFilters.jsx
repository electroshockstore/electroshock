import { useState, useMemo } from 'react';
import { ChevronDown, ChevronUp, X, SlidersHorizontal, Check } from 'lucide-react';
import { useProducts } from '../../hooks/useProducts';
import { useCategoryFilters } from '../../hooks/useCategoryFilters';
import { useIsDesktop } from '../../hooks/useMediaQuery';
import { getFilterLabel } from '../../utils/filterConfig';
import { matchesSubFilters } from '../../utils/productFilter';
import BottomSheet from '../ui/BottomSheet';

// Imágenes por categoría (usadas en el sidebar desktop y como miniatura en mobile)
const CATEGORY_IMAGES = {
  'Fuentes': '/images/category_filter/fuentes.webp',
  'Almacenamiento': '/images/category_filter/almacenamiento.webp',
  'Memorias RAM': '/images/category_filter/memorias_ram.webp',
  'Motherboards': '/images/category_filter/motherboard.webp',
  'Procesadores': '/images/category_filter/procesadores.webp',
  'Refrigeración': '/images/category_filter/refrigeracion.webp',
  'Auriculares': '/images/category_filter/auriculares.webp',
  'Conectividad': '/images/category_filter/conectividad.webp',
  'Monitores': '/images/category_filter/monitores.webp',
  'Joystick': '/images/category_filter/Joystikc.webp',
  'Placas de Video': '/images/category_filter/placas_video.webp',
  'Portátiles': '/images/category_filter/portatiles.webp',
  'Teclados': '/images/category_filter/teclado_mouse.webp',
  'Mouse': '/images/category_filter/teclado_mouse.webp'
};

const SidebarFilters = ({ selectedCategory, filters, onFilterChange, onClearFilters }) => {
  const [expandedSections, setExpandedSections] = useState({});
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const { products } = useProducts();
  const isDesktop = useIsDesktop();

  // Hook personalizado que maneja toda la lógica de filtros
  const categoryFilters = useCategoryFilters(selectedCategory, products);

  const categoryImage = CATEGORY_IMAGES[selectedCategory] || null;

  const totalProducts = useMemo(() => {
    return products.filter((p) => p.category === selectedCategory).length;
  }, [products, selectedCategory]);

  const hasActiveFilters = Object.values(filters).some((arr) => arr && arr.length > 0);
  const activeFiltersCount = Object.values(filters).reduce((acc, arr) => acc + (arr?.length || 0), 0);

  // Disponibilidad dinámica (facetas): una opción se habilita si existe al
  // menos 1 producto que combine las selecciones de los OTROS grupos + esa
  // opción. Las opciones sin stock se muestran en gris/desactivadas, así el
  // usuario ve qué combinaciones no existen y nunca cae en el EmptyState.
  const optionAvailability = useMemo(() => {
    const categoryProducts = products.filter((p) => p.category === selectedCategory);
    const activeEntries = Object.entries(filters).filter(([, values]) => values?.length > 0);
    const availability = {};

    Object.entries(categoryFilters).forEach(([filterType, options]) => {
      const otherFilters = Object.fromEntries(
        activeEntries.filter(([key]) => key !== filterType)
      );

      const perOption = {};
      options.forEach((option) => {
        perOption[option] = categoryProducts.some((product) =>
          matchesSubFilters(product, { ...otherFilters, [filterType]: [option] })
        );
      });
      availability[filterType] = perOption;
    });

    return availability;
  }, [products, selectedCategory, filters, categoryFilters]);

  if (selectedCategory === 'Todos' || Object.keys(categoryFilters).length === 0) {
    return null;
  }

  const toggleSection = (section) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const handleFilterToggle = (filterType, value) => {
    const currentFilters = filters[filterType] || [];
    const newFilters = currentFilters.includes(value)
      ? currentFilters.filter((v) => v !== value)
      : [...currentFilters, value];

    onFilterChange(filterType, newFilters);
  };

  // Acordeón de filtros (compartido por mobile y desktop)
  const filterSections = (
    <div className="space-y-3">
      {Object.entries(categoryFilters).map(([filterType, options]) => {
        const isExpanded = expandedSections[filterType] !== false;
        const activeCount = (filters[filterType] || []).length;

        return (
          <div
            key={filterType}
            className="group overflow-hidden rounded-xl border border-gray-200 bg-white transition-all duration-300 hover:border-blue-300 hover:shadow-md"
          >
            <button
              onClick={() => toggleSection(filterType)}
              className="flex w-full items-center justify-between p-4 transition-all duration-300 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50"
            >
              <div className="flex items-center gap-3">
                <span className="text-base font-semibold text-gray-800 transition-colors group-hover:text-blue-600">
                  {getFilterLabel(filterType)}
                </span>
                {activeCount > 0 && (
                  <span className="flex h-6 min-w-[24px] items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-purple-500 px-2 text-xs font-bold text-white shadow-md">
                    {activeCount}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                {isExpanded ? (
                  <ChevronUp className="h-5 w-5 text-gray-400 transition-all duration-300 group-hover:scale-110 group-hover:text-blue-600" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-gray-400 transition-all duration-300 group-hover:scale-110 group-hover:text-blue-600" />
                )}
              </div>
            </button>

            {isExpanded && (
              <div className="space-y-2 bg-gradient-to-b from-gray-50/50 to-transparent px-4 pb-4">
                {options.map((option) => {
                  const isSelected = (filters[filterType] || []).includes(option);
                  const isDisabled = !isSelected && optionAvailability[filterType]?.[option] === false;
                  return (
                    <label
                      key={option}
                      className={`flex items-center gap-3 rounded-lg p-3 transition-all duration-300 ${
                        isDisabled
                          ? 'cursor-not-allowed border border-gray-200 bg-white opacity-45'
                          : isSelected
                            ? 'cursor-pointer bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg hover:scale-[1.02] hover:shadow-md'
                            : 'cursor-pointer border border-gray-200 bg-white hover:scale-[1.02] hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 hover:shadow-md'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isSelected}
                        disabled={isDisabled}
                        onChange={() => handleFilterToggle(filterType, option)}
                        className={`h-5 w-5 rounded-md border-2 transition-all focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${isDisabled ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                        style={{ accentColor: isSelected ? '#3b82f6' : undefined }}
                      />
                      <span
                        className={`text-sm font-medium transition-colors ${
                          isDisabled ? 'text-gray-400' : isSelected ? 'text-white' : 'text-gray-700'
                        }`}
                      >
                        {option}
                      </span>
                    </label>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );

  return (
    <>
      {/* Botón para abrir filtros - SOLO MOBILE */}
      <button
        onClick={() => setIsSheetOpen(true)}
        className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-gray-100 px-3 text-gray-600 shadow-[0_2px_8px_rgba(0,0,0,0.06)] transition-all duration-200 hover:bg-gray-50 hover:text-gray-900 sm:h-12 sm:px-4 lg:hidden"
      >
        <SlidersHorizontal className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={2.5} />
        <span className="text-xs font-bold sm:text-sm">Filtros</span>
        {hasActiveFilters && (
          <span className="flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-blue-600 px-1 text-[10px] font-bold text-white">
            {activeFiltersCount}
          </span>
        )}
      </button>

      {/* Filtros mobile: bottom sheet en vivo (aplican al instante) */}
      {!isDesktop && (
        <BottomSheet
          isOpen={isSheetOpen}
          onClose={() => setIsSheetOpen(false)}
          label="Filtros"
          panelClassName="bg-[#f6f6f6]"
          contentClassName="overflow-hidden"
        >
          <div className="flex h-full min-h-0 flex-col">
            {/* Header brutalista: miniatura + título + acciones */}
            <div className="flex flex-shrink-0 items-center gap-3 border-b-2 border-[#0e0e0e] px-5 pb-4">
              {categoryImage && (
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center border-2 border-[#0e0e0e] bg-white p-1.5 shadow-[3px_3px_0_0_#0e0e0e]">
                  <img
                    src={categoryImage}
                    alt={selectedCategory}
                    className="h-full w-full object-contain"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              )}

              <div className="min-w-0 flex-1">
                <h2 className="landing-pixel text-base leading-none text-[#0e0e0e]">
                  Filtros
                </h2>
                <p className="font-landing mt-1.5 truncate text-[11px] font-bold uppercase tracking-[0.08em] text-[#0e0e0e]/55">
                  <span className="font-black text-[#0e0e0e]">{totalProducts}</span> productos · {selectedCategory}
                </p>
              </div>

              <div className="flex flex-shrink-0 items-center gap-2">
                {hasActiveFilters && (
                  <button
                    onClick={onClearFilters}
                    className="font-landing border-2 border-[#0e0e0e] bg-white px-2.5 py-1.5 text-[10px] font-black uppercase tracking-[0.08em] text-[#0e0e0e] shadow-[2px_2px_0_0_#0e0e0e] transition-transform active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
                  >
                    Limpiar
                  </button>
                )}
                <button
                  onClick={() => setIsSheetOpen(false)}
                  aria-label="Cerrar filtros"
                  className="flex h-9 w-9 items-center justify-center border-2 border-[#0e0e0e] bg-white text-[#0e0e0e] shadow-[3px_3px_0_0_#0e0e0e] transition-transform active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
                >
                  <X className="h-4 w-4" strokeWidth={3} />
                </button>
              </div>
            </div>

            {/* Cuerpo scrolleable: grupos con chips (sin acordeón ni checkboxes) */}
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5">
              <div className="flex flex-col gap-6">
                {Object.entries(categoryFilters).map(([filterType, options]) => {
                  const activeCount = (filters[filterType] || []).length;

                  return (
                    <section key={filterType}>
                      <div className="mb-3 flex items-center gap-2">
                        <span className="h-2.5 w-2.5 border border-[#0e0e0e] bg-[#c8f519]" aria-hidden="true" />
                        <h3 className="font-landing text-[11px] font-black uppercase tracking-[0.14em] text-[#0e0e0e]">
                          {getFilterLabel(filterType)}
                        </h3>
                        {activeCount > 0 && (
                          <span className="font-landing flex h-5 min-w-[20px] items-center justify-center bg-[#0e0e0e] px-1.5 text-[10px] font-black text-[#c8f519]">
                            {activeCount}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {options.map((option) => {
                          const isSelected = (filters[filterType] || []).includes(option);
                          const isDisabled = !isSelected && optionAvailability[filterType]?.[option] === false;

                          return (
                            <button
                              key={option}
                              type="button"
                              onClick={() => handleFilterToggle(filterType, option)}
                              disabled={isDisabled}
                              aria-pressed={isSelected}
                              title={isDisabled ? 'Sin stock con los filtros actuales' : undefined}
                              className={`font-landing inline-flex items-center gap-1.5 border-2 px-3 py-2 text-[12px] font-bold transition-transform ${
                                isDisabled
                                  ? 'cursor-not-allowed border-[#bdbdbd] bg-[#ececec] text-[#9e9e9e] line-through'
                                  : `border-[#0e0e0e] shadow-[2px_2px_0_0_#0e0e0e] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none ${
                                      isSelected
                                        ? 'bg-[#c8f519] text-[#0e0e0e]'
                                        : 'bg-white text-[#0e0e0e] hover:bg-[#ececec]'
                                    }`
                              }`}
                            >
                              {isSelected && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                              {option}
                            </button>
                          );
                        })}
                      </div>
                    </section>
                  );
                })}
              </div>
            </div>

            {/* Footer fijo: resumen + cerrar */}
            <div className="flex flex-shrink-0 items-center gap-3 border-t-2 border-[#0e0e0e] bg-[#f6f6f6] px-5 py-4">
              <span className="font-landing text-[10px] font-black uppercase tracking-[0.1em] text-[#0e0e0e]/55">
                {activeFiltersCount > 0
                  ? `${activeFiltersCount} ${activeFiltersCount === 1 ? 'filtro' : 'filtros'}`
                  : 'Sin filtros'}
              </span>
              <button
                onClick={() => setIsSheetOpen(false)}
                className="font-landing ml-auto flex-1 border-2 border-[#0e0e0e] bg-[#0e0e0e] px-4 py-3 text-[12px] font-black uppercase tracking-[0.1em] text-[#c8f519] shadow-[4px_4px_0_0_#9e9e9e] transition-transform active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
              >
                Listo
              </button>
            </div>
          </div>
        </BottomSheet>
      )}

      {/* Sidebar desktop - sin cambios */}
      <div className="hidden w-full lg:block lg:w-80">
        <div className="mt-6 h-full overflow-y-auto rounded-2xl border border-gray-200/50 bg-gradient-to-br from-white to-gray-50 p-5 shadow-2xl shadow-gray-300/50 backdrop-blur-sm">
          {/* Imagen de categoría - SIN framer-motion, solo CSS */}
          {categoryImage && (
<div className="animate-category-fade-in will-change-[opacity,transform] motion-reduce:animate-none" key={selectedCategory}>
              <div className="relative flex flex-col items-center">
                {/* Sombra flotante debajo de la imagen */}
                <div className="absolute bottom-12 left-1/2 h-10 w-48 -translate-x-1/2 rounded-full bg-gray-400/20 blur-2xl" />

                {/* Contenedor de la imagen - tamaño máximo */}
                <div className="relative -mt-5 flex h-84 w-full max-w-[280px] items-center justify-center">
                  <img
                    src={categoryImage}
                    alt={selectedCategory}
                    className="h-full w-full object-contain drop-shadow-2xl filter"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
            </div>
          )}

          <div className="mb-5 flex items-center justify-between">
            <h2 className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-xl font-bold text-transparent">
              Filtros
            </h2>
            {hasActiveFilters && (
              <button
                onClick={onClearFilters}
                className="group flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium text-red-500 transition-all duration-300 hover:scale-105 hover:bg-red-50 hover:text-red-600"
              >
                <X className="h-4 w-4 transition-transform duration-300 group-hover:rotate-90" />
                Limpiar
              </button>
            )}
          </div>

          <div className="mb-5 flex items-center gap-2 border-b border-gray-200 pb-5 text-sm">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-500 text-xs font-bold text-white shadow-md">
              {totalProducts}
            </div>
            <span className="font-medium text-gray-700">productos disponibles</span>
          </div>

          {filterSections}
        </div>
      </div>
    </>
  );
};

export default SidebarFilters;
