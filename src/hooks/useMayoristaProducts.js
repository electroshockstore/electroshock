import { useEffect, useState } from 'react';
import { mayoristaConfig } from '../data/mayoristaConfig';
import { loadFeaturedProducts } from '../data/featuredProducts';

export const useMayoristaProducts = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    let cancelled = false;

    loadFeaturedProducts()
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
