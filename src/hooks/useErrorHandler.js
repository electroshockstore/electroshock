import { useEffect, useState } from 'react';
import { isChunkLoadError } from '../utils/lazyWithRetry';

export const useErrorHandler = () => {
  const [networkError, setNetworkError] = useState(null);
  const [resourceError, setResourceError] = useState(null);

  useEffect(() => {
    if (networkError) {
      const timer = setTimeout(() => {
        setNetworkError(null);
      }, 8000);
      return () => clearTimeout(timer);
    }
  }, [networkError]);

  useEffect(() => {
    if (resourceError) {
      const timer = setTimeout(() => {
        setResourceError(null);
      }, 8000);
      return () => clearTimeout(timer);
    }
  }, [resourceError]);

  useEffect(() => {
    const handleOnline = () => {
      setNetworkError(null);
    };

    const handleOffline = () => {
      setNetworkError({
        type: 'network',
        message: 'Sin conexión a internet',
        action: 'Verifica tu conexión y recarga la página'
      });
    };

    const handleResourceError = (event) => {
      const target = event.target || event.srcElement;
      
      if (target.tagName === 'LINK' && target.rel === 'stylesheet' && 
          target.href && (target.href.includes(window.location.hostname) || target.href.startsWith('/'))) {
        setResourceError({
          type: 'css',
          message: 'Error al cargar estilos',
          action: 'Recarga la página para intentar nuevamente'
        });
      } else if (target.tagName === 'SCRIPT' && 
                 target.src && (target.src.includes(window.location.hostname) || target.src.startsWith('/')) &&
                 !target.src.includes('google') && !target.src.includes('analytics')) {
        setResourceError({
          type: 'js',
          message: 'Error al cargar la aplicación',
          action: 'Recarga la página para intentar nuevamente'
        });
      }
    };

    const handleUnhandledRejection = (event) => {
      if (isChunkLoadError(event.reason)) {
        setResourceError({
          type: 'chunk',
          message: 'Se actualizó la aplicación',
          action: 'Recarga la página para continuar'
        });
      }
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    window.addEventListener('error', handleResourceError, true);
    window.addEventListener('unhandledrejection', handleUnhandledRejection);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('error', handleResourceError, true);
      window.removeEventListener('unhandledrejection', handleUnhandledRejection);
    };
  }, []);

  const clearErrors = () => {
    setNetworkError(null);
    setResourceError(null);
  };

  return {
    networkError,
    resourceError,
    clearErrors,
    hasErrors: networkError || resourceError
  };
};