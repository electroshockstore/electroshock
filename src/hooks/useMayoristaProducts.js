import { useMemo } from 'react';
import { products as allProducts } from '../data';
import { mayoristaConfig } from '../data/mayoristaConfig';

/**
 * Resuelve los productos de la sección Mayorista contra el catálogo y les
 * adjunta el descuento fijo por unidad que define la configuración.
 */
export const useMayoristaProducts = () => {
  const products = useMemo(
    () =>
      mayoristaConfig.products
        .map(({ id, discountAmount }) => {
          const product = allProducts.find((item) => item.id === id);
          if (!product) return null;

          return { ...product, fixedDiscount: discountAmount, discountPercentage: 0 };
        })
        .filter(Boolean),
    [],
  );

  return { products, config: mayoristaConfig };
};

export default useMayoristaProducts;
