import { useState, useEffect } from 'react';
import { fetchWithCache } from '../utils/api/fetchWithRetry';
import { handleError } from '../utils/errors/errorHandler';
import { DataError } from '../utils/errors/AppError';

export function usePriceHistory(productId) {
  const [history, setHistory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!productId) {
      setLoading(false);
      return;
    }

    let isMounted = true;

    async function fetchHistory() {
      try {
        setLoading(true);
        setError(null);

        const data = await fetchWithCache('/data/price-history.json', {}, {
          retries: 2,
          timeout: 8000
        });

        if (!data || typeof data !== 'object') {
          throw new DataError('Formato de datos inválido');
        }

        const productHistory = data[String(productId)];

        if (isMounted) {
          if (productHistory && productHistory.h && Array.isArray(productHistory.h)) {
            if (!productHistory.name) {
              throw new DataError('Falta el nombre del producto en el histórico');
            }

            const formattedHistory = productHistory.h.map(([timestamp, price]) => {
              if (!timestamp || typeof price !== 'number') {
                throw new DataError('Datos de histórico inválidos');
              }

              return {
                date: new Date(timestamp),
                price: price,
                formattedDate: new Date(timestamp).toLocaleDateString('es-AR', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric'
                })
              };
            });

            const currentPrice = formattedHistory[formattedHistory.length - 1]?.price;
            const previousPrice = formattedHistory.length > 1 
              ? formattedHistory[formattedHistory.length - 2]?.price 
              : formattedHistory[0]?.price;
            const oldestPrice = formattedHistory[0]?.price;
            
            const priceChange = formattedHistory.length > 1 
              ? currentPrice - previousPrice
              : 0;
            const priceChangePercent = formattedHistory.length > 1 && previousPrice > 0
              ? ((currentPrice - previousPrice) / previousPrice * 100).toFixed(1)
              : 0;

            setHistory({
              name: productHistory.name,
              data: formattedHistory,
              currentPrice,
              oldestPrice,
              priceChange,
              priceChangePercent
            });
          } else {
            setHistory(null);
          }
          setLoading(false);
        }
      } catch (err) {
        if (isMounted) {
          const errorInfo = handleError(err, {
            operation: 'fetchPriceHistory',
            productId
          });
          setError(errorInfo.message);
          setLoading(false);
        }
      }
    }

    fetchHistory();

    return () => {
      isMounted = false;
    };
  }, [productId]);

  return { history, loading, error };
}

export function useAllPriceHistory() {
  const [allHistory, setAllHistory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function fetchAllHistory() {
      try {
        setLoading(true);
        setError(null);

        const data = await fetchWithCache('/data/price-history.json', {}, {
          retries: 2,
          timeout: 8000
        });

        if (!data || typeof data !== 'object') {
          throw new DataError('Formato de datos inválido');
        }

        if (isMounted) {
          setAllHistory(data);
          setLoading(false);
        }
      } catch (err) {
        if (isMounted) {
          const errorInfo = handleError(err, {
            operation: 'fetchAllPriceHistory'
          });
          setError(errorInfo.message);
          setLoading(false);
        }
      }
    }

    fetchAllHistory();

    return () => {
      isMounted = false;
    };
  }, []);

  return { allHistory, loading, error };
}
