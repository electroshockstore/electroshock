import { useEffect, useMemo, useState } from 'react';
import { useDebouncedValue } from './useDebouncedValue';
import { fetchWithCache } from '../utils/api/fetchWithRetry';
import { normalizeText } from '../utils/normalizeText';

const SEARCH_INDEX_URL = '/data/search-index.json';
const SEARCH_INDEX_TTL = 5 * 60 * 1000;

const normalize = normalizeText;

const buildIndex = (products) =>
  products.map((product) => ({
    product,
    name: normalize(product.name),
    brand: normalize(product.brand),
    model: normalize(product.model),
    sku: normalize(product.sku),
    category: normalize(product.category),
  }));

export const useProductSearch = (query, { limit = 6, delay = 200 } = {}) => {
  const debouncedQuery = useDebouncedValue(query, delay);
  const term = normalize(debouncedQuery);
  const [index, setIndex] = useState(null);

  useEffect(() => {
    if (term.length < 2 || index) return;

    let cancelled = false;

    fetchWithCache(SEARCH_INDEX_URL, {}, { ttl: SEARCH_INDEX_TTL })
      .then((products) => {
        if (!cancelled) setIndex(buildIndex(products));
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [term, index]);

  const { results, total } = useMemo(() => {
    if (!index || term.length < 2) return { results: [], total: 0 };

    const scored = [];
    for (const entry of index) {
      let score = 0;
      if (entry.name.startsWith(term)) score = 100;
      else if (entry.name.includes(term)) score = 80;
      else if (entry.brand.startsWith(term)) score = 60;
      else if (entry.model.startsWith(term)) score = 57;
      else if (entry.model.includes(term)) score = 55;
      else if (entry.sku.includes(term)) score = 50;
      else if (entry.brand.includes(term)) score = 40;
      else if (entry.category.includes(term)) score = 20;

      if (score > 0) scored.push({ product: entry.product, score });
    }

    scored.sort(
      (a, b) => b.score - a.score || a.product.name.localeCompare(b.product.name)
    );

    return {
      results: scored.slice(0, limit).map((s) => s.product),
      total: scored.length,
    };
  }, [index, term, limit]);

  return {
    results,
    total,
    term: debouncedQuery,
    isStale: query !== debouncedQuery,
  };
};
