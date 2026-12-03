import { useEffect, useRef } from 'react';
import {
  trackViewItemList,
  trackViewItem,
  trackViewCategory
} from '../utils/analytics';

export const useProductView = (product) => {
  const trackedId = useRef(null);

  useEffect(() => {
    if (!product) return;
    if (trackedId.current === product.id) return;

    trackViewItem(product);
    trackedId.current = product.id;
  }, [product]);
};

export const useProductListView = (products, listName = 'Product List') => {
  const hasTracked = useRef(false);
  const lastProductIds = useRef('');

  useEffect(() => {
    if (!products || products.length === 0) return;

    const currentProductIds = products.map(p => p.id).join(',');

    if (currentProductIds !== lastProductIds.current) {
      trackViewItemList(products, listName);
      lastProductIds.current = currentProductIds;
      hasTracked.current = true;
    }
  }, [products, listName]);
};

export const useCategoryTracking = (category, productCount) => {
  const previousCategory = useRef(category);

  useEffect(() => {
    if (category && category !== previousCategory.current && category !== 'Todos') {
      trackViewCategory(category, productCount);
      previousCategory.current = category;
    }
  }, [category, productCount]);
};
