import { useMemo } from 'react';
import { products as allProducts } from '../data';

export const useProducts = () => {
  return useMemo(() => ({
    products: allProducts,
    getProductById: (id) => allProducts.find(p => p.id === id),
    getProductsByCategory: (category) => 
      category === 'Todos' ? allProducts : allProducts.filter(p => p.category === category),
  }), []);
};
