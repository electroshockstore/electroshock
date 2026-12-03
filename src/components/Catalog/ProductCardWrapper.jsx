import { memo } from 'react';
import ProductCard from './ProductCard/index';

const ProductCardWrapper = memo(({ product, viewMode, onClick, index = 0, listName = 'Product List', style, isFeatured = false }) => {
  return (
<div className="animate-card-enter motion-reduce:animate-none h-full" style={style}>
      <ProductCard
        product={product}
        viewMode={viewMode}
        onClick={onClick}
        index={index}
        listName={listName}
        isFeatured={isFeatured}
      />
    </div>
  );
}, (prevProps, nextProps) => {
  return (
    prevProps.product.id === nextProps.product.id &&
    prevProps.index === nextProps.index &&
    prevProps.viewMode === nextProps.viewMode &&
    prevProps.isFeatured === nextProps.isFeatured
  );
});

ProductCardWrapper.displayName = 'ProductCardWrapper';
export default ProductCardWrapper;
