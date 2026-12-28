import { getSpecValue } from './filterConfig';
import { normalizeFilterValue } from './filterNormalizers';
import { normalizeText } from './normalizeText';

export { normalizeText };

const SEARCH_FIELDS = ['name', 'brand', 'model', 'sku', 'category'];
const searchTextCache = new WeakMap();

const getSearchText = (product) => {
  if (!product || typeof product !== 'object') return '';
  const cached = searchTextCache.get(product);
  if (cached && SEARCH_FIELDS.every((field, index) => product[field] === cached.values[index])) {
    return cached.text;
  }
  const values = SEARCH_FIELDS.map((field) => product[field]);
  const text = values.map(normalizeText).join(' ');
  searchTextCache.set(product, { values, text });
  return text;
};

const matchesTokens = (product, tokens) => {
  if (!tokens.length) return true;
  const text = getSearchText(product);
  return tokens.every((token) => text.includes(token));
};

export function matchesSearch(product, query) {
  const tokens = normalizeText(query).split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return true;
  return matchesTokens(product, tokens);
}

export function matchesSubFilters(product, subFilters) {
  const activeFilters = Object.entries(subFilters ?? {}).filter(
    ([, values]) => values?.length > 0
  );
  if (activeFilters.length === 0) return true;
  if (!product.specifications) return false;

  return activeFilters.every(([filterType, selectedValues]) => {
    const specValue = getSpecValue(product.specifications, filterType);
    if (!specValue) return false;
    const normalizedProductValue = normalizeFilterValue(filterType, specValue);
    if (!normalizedProductValue || normalizedProductValue === '' || normalizedProductValue === 'null') {
      return false;
    }
    return selectedValues.some((selectedValue) => {
      const normalizedSelected = normalizeFilterValue(filterType, selectedValue);
      if (!normalizedSelected || normalizedSelected === '' || normalizedSelected === 'null') {
        return false;
      }
      return (
        normalizedProductValue.toString().toLowerCase().trim() ===
        normalizedSelected.toString().toLowerCase().trim()
      );
    });
  });
}

export function applyProductFilters(products, { query = '', category = null, subFilters = {} } = {}) {
  const q = (query ?? '').trim();
  const tokens = q ? normalizeText(q).split(/\s+/).filter(Boolean) : [];
  return (products ?? []).filter((p) => {
    if (category && p.category !== category) return false;
    if (tokens.length && !matchesTokens(p, tokens)) return false;
    if (!matchesSubFilters(p, subFilters)) return false;
    return true;
  });
}
