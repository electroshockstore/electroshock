import { useEffect, useState } from 'react';
import { mayoristaConfig } from '../data/mayoristaConfig';
import { fetchWithCache } from '../utils/api/fetchWithRetry';

// Cambiar la selección invalida también la caché del listado generado.
const FEATURED_URL = `/data/featured-products.json?ids=${mayoristaConfig.products.map(({ id }) => id).join('-')}`;
const FEATURED_TTL = 5 * 60 * 1000;

export const useMayoristaProducts = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    let cancelled = false;

    fetchWithCache(FEATURED_URL, {}, { ttl: FEATURED_TTL })
      .then((featured) => {
        if (cancelled) return;

        const byId = new Map(featured.map((product) => [product.id, product]));
        const packProducts = mayoristaConfig.products
          .map(({ id, discountAmount }) => {
            const product = byId.get(id);
            if (!product) return null;

            return { ...product, fixedDiscount: discountAmount, discountPercentage: 0 };
          })
          .filter(Boolean);

        setProducts(packProducts);
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, []);

  return { products, config: mayoristaConfig };
};

export default useMayoristaProducts;
