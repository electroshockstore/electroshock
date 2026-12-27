import { useEffect, useState } from 'react';
import { flashSaleConfig } from '../data/flashSaleConfig';
import { loadFeaturedProducts, peekFeaturedProducts } from '../data/featuredProducts';

const buildFlashProducts = (featured) => {
  if (!Array.isArray(featured)) return [];

  const byId = new Map(featured.map((product) => [product.id, product]));
  return flashSaleConfig.products
    .map(({ id, discountPercentage = 0, discountAmount = null, stock }) => {
      const product = byId.get(id);
      if (!product) return null;

      return {
        ...product,
        discountPercentage,
        fixedDiscount: discountAmount,
        stock: stock ?? product.stock,
      };
    })
    .filter(Boolean);
};

export const useFlashSaleProducts = () => {
  const [products, setProducts] = useState(() => buildFlashProducts(peekFeaturedProducts()));
  const [isLoading, setIsLoading] = useState(() => peekFeaturedProducts() === null);

  useEffect(() => {
    if (peekFeaturedProducts() !== null) return undefined;

    let cancelled = false;

    loadFeaturedProducts()
      .then((featured) => {
        if (cancelled) return;
        setProducts(buildFlashProducts(featured));
        setIsLoading(false);
      })
      .catch(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return { products, isLoading, config: flashSaleConfig };
};
