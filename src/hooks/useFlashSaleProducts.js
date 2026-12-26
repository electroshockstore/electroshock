import { useEffect, useState } from 'react';
import { flashSaleConfig } from '../data/flashSaleConfig';
import { fetchWithCache } from '../utils/api/fetchWithRetry';

const FEATURED_URL = '/data/featured-products.json';
const FEATURED_TTL = 5 * 60 * 1000;

export const useFlashSaleProducts = () => {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    fetchWithCache(FEATURED_URL, {}, { ttl: FEATURED_TTL })
      .then((featured) => {
        if (cancelled) return;

        const byId = new Map(featured.map((product) => [product.id, product]));
        const flashProducts = flashSaleConfig.products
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

        setProducts(flashProducts);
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
