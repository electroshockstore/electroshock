import { useState, useEffect, useRef, useMemo } from 'react';

import CategorySidebar from './CategorySidebar';
import ProductGrid from './ProductGrid';
import ProductPreviewPanel from './ProductPreviewPanel';
import TextMotion from '../../ui/TextMotion';
import { usePCBuilder } from '../../../context/PCBuilderContext';
import { loadAllProducts } from '../../../data/catalogRepository';
import { getCompatibleProducts } from '../../../utils/compatibilityEngine';
import { PC_BUILDER_CATEGORIES, buildKeyForCategory } from '../../../constants/pcBuilderSlots';

const ManualMode = () => {
  const { pcBuild, selectComponent } = usePCBuilder();
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [allProducts, setAllProducts] = useState(null);

  useEffect(() => {
    let cancelled = false;
    loadAllProducts()
      .then((loaded) => {
        if (!cancelled) setAllProducts(loaded);
      })
      .catch(() => {
        if (!cancelled) setAllProducts([]);
      });
    return () => {
      cancelled = true;
    };
  }, []);
  
  const mobileScrollContainerRef = useRef(null);

  useEffect(() => {
    if (selectedProduct && mobileScrollContainerRef.current) {
      mobileScrollContainerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [selectedProduct]);

  const compatibleProducts = useMemo(
    () => selectedCategory && allProducts
      ? getCompatibleProducts(pcBuild, allProducts, selectedCategory)
      : [],
    [pcBuild, allProducts, selectedCategory]
  );
  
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
    const buildKey = buildKeyForCategory(category);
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
      <div className="hidden lg:flex flex-1 w-full overflow-hidden">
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
              const currentIndex = PC_BUILDER_CATEGORIES.indexOf(selectedCategory);
              
              if (currentIndex !== -1 && currentIndex < PC_BUILDER_CATEGORIES.length - 1) {
                setSelectedCategory(PC_BUILDER_CATEGORIES[currentIndex + 1]);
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
      </div>

      <div className="flex lg:hidden flex-1 w-full overflow-hidden">
        {!selectedCategory ? (
          <CategorySidebar 
            selectedCategory={selectedCategory}
            onCategoryChange={handleCategoryChange}
          />
        ) : (
          <div className="flex-1 flex flex-col overflow-hidden">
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
                  <p className="font-landing text-[10px] font-black text-[#0e0e0e]/55 uppercase tracking-[0.14em]">
                    Paso {PC_BUILDER_CATEGORIES.indexOf(selectedCategory) + 1} de {PC_BUILDER_CATEGORIES.length}
                  </p>
                  <h2 className="text-lg font-black uppercase tracking-tight text-[#0e0e0e]">
                    <TextMotion key={selectedCategory}>{selectedCategory}</TextMotion>
                  </h2>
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
                    <p className="font-landing text-xs font-bold text-[#0e0e0e] leading-relaxed">
                      <span className="bg-[#c8f519] px-1">Tocá la imagen</span> para ver detalles o el botón <span className="bg-[#c8f519] px-1">&quot;Agregar&quot;</span> para seleccionar
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {!selectedProduct ? (
              <div className="flex-1 overflow-y-auto p-4" ref={mobileScrollContainerRef}>
                <ProductGrid
                  selectedCategory={selectedCategory}
                  products={filteredProducts}
                  selectedProductId={selectedProductId}
                  onProductClick={handleProductClick}
                  onAddProduct={handleAddProduct}
                  onSkipCategory={() => {
                    const currentIndex = PC_BUILDER_CATEGORIES.indexOf(selectedCategory);
                    
                    if (currentIndex !== -1 && currentIndex < PC_BUILDER_CATEGORIES.length - 1) {
                      setSelectedCategory(PC_BUILDER_CATEGORIES[currentIndex + 1]);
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
      </div>
    </div>
  );
};

export default ManualMode;
