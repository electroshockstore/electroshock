import { NetworkError, TimeoutError } from '../errors/AppError';
import { errorLogger } from '../errors/errorHandler';

const DEFAULT_CONFIG = {
  retries: 3,
  timeout: 5000,
  retryDelay: 1000,
  retryOn: [408, 429, 500, 502, 503, 504],
  shouldRetry: null
};

export const fetchWithRetry = async (url, options = {}, config = {}) => {
  const finalConfig = { ...DEFAULT_CONFIG, ...config };
  const { retries, timeout, retryDelay, retryOn, shouldRetry } = finalConfig;
  
  let lastError;
  
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), timeout);
      
      try {
        const response = await fetch(url, {
          ...options,
          signal: controller.signal
        });
        
        clearTimeout(timeoutId);
        
        if (!response.ok) {
          const shouldRetryRequest = shouldRetry 
            ? shouldRetry(response, attempt)
            : retryOn.includes(response.status);
          
          if (shouldRetryRequest && attempt < retries) {
            errorLogger.warn(`Fetch failed with status ${response.status}, retrying...`, {
              url,
              attempt: attempt + 1,
              status: response.status
            });
            
            await delay(retryDelay * (attempt + 1));
            continue;
          }
          
          throw new NetworkError(
            `HTTP ${response.status}: ${response.statusText}`,
            { status: response.status, url },
            false
          );
        }
        
        return response;
        
      } catch (fetchError) {
        clearTimeout(timeoutId);
        
        if (fetchError.name === 'AbortError') {
          throw new TimeoutError(`Fetch to ${url}`, timeout);
        }
        
        throw fetchError;
      }
      
    } catch (error) {
      lastError = error;
      
      if (attempt === retries) {
        errorLogger.log(error, {
          operation: 'fetchWithRetry',
          url,
          attempts: attempt + 1
        });
        throw error;
      }
      
      if (
        error instanceof TimeoutError ||
        error instanceof TypeError ||
        (error instanceof NetworkError && error.retryable)
      ) {
        errorLogger.warn(`Fetch attempt ${attempt + 1} failed, retrying...`, {
          url,
          error: error.message
        });
        
        await delay(retryDelay * (attempt + 1));
        continue;
      }
      
      throw error;
    }
  }
  
  throw lastError;
};

export const fetchJSON = async (url, options = {}, config = {}) => {
  try {
    const response = await fetchWithRetry(url, options, config);
    
    const contentType = response.headers.get('content-type');
    if (!contentType || !contentType.includes('application/json')) {
      throw new NetworkError('La respuesta no es JSON válido', null, false);
    }
    
    const data = await response.json();
    return data;
    
  } catch (error) {
    if (error instanceof SyntaxError) {
      throw new NetworkError('Error al parsear JSON', error, false);
    }
    throw error;
  }
};

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const cache = new Map();
const inFlight = new Map();
const MAX_CACHE_ENTRIES = 50;
const DEFAULT_CACHE_TTL = 5 * 60 * 1000;

const buildCacheKey = (url, options = {}) => {
  const method = (options.method || 'GET').toUpperCase();
  const headers = options.headers ? JSON.stringify(options.headers) : '';
  return `${method}:${url}:${headers}`;
};

export const fetchWithCache = async (url, options = {}, config = {}) => {
  const ttl = config.ttl ?? DEFAULT_CACHE_TTL;
  const cacheKey = buildCacheKey(url, options);
  const cached = cache.get(cacheKey);

  if (cached) {
    if (Date.now() - cached.timestamp < ttl) {
      // Refresh recency so the eviction policy behaves like an LRU.
      cache.delete(cacheKey);
      cache.set(cacheKey, cached);
      errorLogger.info('Returning cached data', { url });
      return cached.data;
    }
    cache.delete(cacheKey);
  }

  if (inFlight.has(cacheKey)) {
    return inFlight.get(cacheKey);
  }

  const request = fetchJSON(url, options, config)
    .then((data) => {
      cache.set(cacheKey, { data, timestamp: Date.now() });

      if (cache.size > MAX_CACHE_ENTRIES) {
        const oldestKey = cache.keys().next().value;
        cache.delete(oldestKey);
      }

      return data;
    })
    .finally(() => {
      inFlight.delete(cacheKey);
    });

  inFlight.set(cacheKey, request);

  return request;
};

export const clearCache = () => {
  cache.clear();
};

export default fetchWithRetry;
