import { useState, useMemo, useEffect, useRef } from 'react';
import Header from '../../Shared/Header';
import { X } from 'lucide-react';

import CategorySidebar from './CategorySidebar';
import ProductGrid from './ProductGrid';
import ProductPreviewPanel from './ProductPreviewPanel';
import { usePCBuilder } from '../../../context/PCBuilderContext';
import { products } from '../../../data';
import { getCompatibleProducts } from '../../../utils/compatibilityEngine';

const ManualMode = ({ onGoHome }) => {
  const { pcBuild, selectComponent, recommendedWattage, totalWattage, evaluatePSU, removeComponent } = usePCBuilder();
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Ref para el contenedor con scroll en mobile
  const mobileScrollContainerRef = useRef(null);

  // Scroll al inicio cuando se selecciona un producto en mobile
  useEffect(() => {
    if (selectedProduct && mobileScrollContainerRef.current) {
      mobileScrollContainerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [selectedProduct]);

  const compatibleProducts = selectedCategory 
    ? getCompatibleProducts(pcBuild, products, selectedCategory)
    : [];
  
  const filteredProducts = compatibleProducts;

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setSelectedProduct(null);
  };

  const handleProductClick = (product) => {
    setSelectedProduct(product);
  };

  const handleAddProduct = (product) => {
    if (product.compatibilityResult?.status !== 'red') {
      selectComponent(selectedCategory, product);
      setSelectedCategory(null);
      setSelectedProduct(null);
    }
  };

  const getSelectedProductId = (category) => {
    const categoryMap = {
      'Procesadores': 'cpu',
      'Motherboards': 'motherboard',
      'Memorias RAM': 'ram',
      'Fuentes': 'psu',
      'Refrigeración': 'cooling',
      'Almacenamiento': 'storage'
    };
    
    const buildKey = categoryMap[category];
    if (!buildKey) return null;
    
    const value = pcBuild[buildKey];
    if (Array.isArray(value)) {
      return value.length > 0 ? value[0].id : null;
    }
    return value ? value.id : null;
  };

  const selectedProductId = selectedCategory ? getSelectedProductId(selectedCategory) : null;

  return (
    <div className="pcb-light h-screen w-full flex flex-col overflow-clip bg-[#e4e4e4]">
      <Header 
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onGoHome={onGoHome}
        hideSearchOnMobile={true}
      />
      
    
      <main className="hidden lg:flex flex-1 w-full overflow-hidden">
        <CategorySidebar 
          selectedCategory={selectedCategory}
          onCategoryChange={handleCategoryChange}
        />
        
        <div className="flex-1 overflow-y-auto p-4 xl:p-8">
          <ProductGrid
            selectedCategory={selectedCategory}
            products={filteredProducts}
            selectedProductId={selectedProductId}
            onProductClick={handleProductClick}
            onAddProduct={handleAddProduct}
            onSkipCategory={() => {
              const categories = ['Procesadores', 'Motherboards', 'Memorias RAM', 'Placas de Video', 'Refrigeración', 'Almacenamiento', 'Fuentes', 'Monitores'];
              const currentIndex = categories.indexOf(selectedCategory);
              
              if (currentIndex !== -1 && currentIndex < categories.length - 1) {
                setSelectedCategory(categories[currentIndex + 1]);
                setSelectedProduct(null);
              }
            }}
          />
        </div>
        
        {selectedProduct && (
          <ProductPreviewPanel
            selectedProduct={selectedProduct}
            selectedCategory={selectedCategory}
            onBack={() => setSelectedProduct(null)}
            onAdd={() => {
              handleAddProduct(selectedProduct);
              setSelectedProduct(null);
            }}
          />
        )}
      </main>

      {/* Mobile Layout: Sidebar OR Product Grid (full screen) */}
      <main className="flex lg:hidden flex-1 w-full overflow-hidden">
        {!selectedCategory ? (
          /* Show Sidebar when no category selected */
          <CategorySidebar 
            selectedCategory={selectedCategory}
            onCategoryChange={handleCategoryChange}
          />
        ) : (
          /* Show Product Grid full screen when category selected */
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Header con botón volver */}
            <div className="flex-shrink-0 border-b-[3px] border-[#0e0e0e] bg-[#e4e4e4] p-4">
              <div className="flex items-center gap-3 mb-3">
                <button
                  onClick={() => {
                    setSelectedCategory(null);
                    setSelectedProduct(null);
                  }}
                  className="p-2 border-2 border-[#0e0e0e] bg-[#f6f6f6] shadow-[3px_3px_0_0_#0e0e0e] transition-all active:translate-x-[3px] active:translate-y-[3px] active:shadow-none"
                >
                  <svg className="w-5 h-5 text-[#0e0e0e]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <div>
                  <p className="landing-mono text-[10px] font-black text-[#0e0e0e]/55 uppercase tracking-[0.14em]">
                    Paso {['Procesadores', 'Motherboards', 'Memorias RAM', 'Placas de Video', 'Refrigeración', 'Almacenamiento', 'Fuentes', 'Monitores'].indexOf(selectedCategory) + 1} de 8
                  </p>
                  <h2 className="text-lg font-black uppercase tracking-tight text-[#0e0e0e]">{selectedCategory}</h2>
                </div>
              </div>
              
              <div className="border-2 border-[#0e0e0e] bg-[#f6f6f6] p-3 shadow-[4px_4px_0_0_rgba(14,14,14,0.18)]">
                <div className="flex items-start gap-2">
                  <div className="p-1.5 bg-[#0e0e0e] flex-shrink-0">
                    <svg className="w-4 h-4 text-[#c8f519]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <p className="landing-mono text-xs font-bold text-[#0e0e0e] leading-relaxed">
                      <span className="bg-[#c8f519] px-1">Tocá la imagen</span> para ver detalles o el botón <span className="bg-[#c8f519] px-1">"Agregar"</span> para seleccionar
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Product Grid or Preview */}
            {!selectedProduct ? (
              <div className="flex-1 overflow-y-auto p-4" ref={mobileScrollContainerRef}>
                <ProductGrid
                  selectedCategory={selectedCategory}
                  products={filteredProducts}
                  selectedProductId={selectedProductId}
                  onProductClick={handleProductClick}
                  onAddProduct={handleAddProduct}
                  onSkipCategory={() => {
                    const categories = ['Procesadores', 'Motherboards', 'Memorias RAM', 'Placas de Video', 'Refrigeración', 'Almacenamiento', 'Fuentes', 'Monitores'];
                    const currentIndex = categories.indexOf(selectedCategory);
                    
                    if (currentIndex !== -1 && currentIndex < categories.length - 1) {
                      setSelectedCategory(categories[currentIndex + 1]);
                      setSelectedProduct(null);
                    } else {
                      setSelectedCategory(null);
                    }
                  }}
                />
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto" ref={mobileScrollContainerRef}>
                <ProductPreviewPanel
                  selectedProduct={selectedProduct}
                  selectedCategory={selectedCategory}
                  onBack={() => setSelectedProduct(null)}
                  onAdd={() => {
                    handleAddProduct(selectedProduct);
                    setSelectedProduct(null);
                  }}
                />
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default ManualMode;
