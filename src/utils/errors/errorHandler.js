import { AppError } from './AppError';

const getCurrentUrl = () =>
  typeof window !== 'undefined' && window.location ? window.location.href : '';

const getUserAgent = () =>
  typeof navigator !== 'undefined' ? navigator.userAgent : '';

class ErrorLogger {
  constructor() {
    this.isDevelopment = import.meta.env.DEV;
    this.isProduction = import.meta.env.PROD;
  }

  log(error, context = {}) {
    const errorInfo = this._buildErrorInfo(error, context);
    
    if (this.isDevelopment || error.isOperational) {
      this._logToConsole(errorInfo);
    }
    
    if (this.isProduction) {
      this._sendToExternalService(errorInfo);
    }
    
    return errorInfo;
  }

  warn(message, context = {}) {
    const warnInfo = {
      level: 'warning',
      message,
      context,
      timestamp: new Date().toISOString(),
      url: getCurrentUrl()
    };
    
    console.warn('[APP WARNING]', warnInfo);
    
    if (this.isProduction) {
      this._sendToExternalService(warnInfo);
    }
  }

  info(message, context = {}) {
    if (this.isDevelopment) {
      console.info('[APP INFO]', { message, context, timestamp: new Date().toISOString() });
    }
  }

  _buildErrorInfo(error, context) {
    const isAppError = error instanceof AppError;
    
    return {
      level: 'error',
      message: error.message,
      code: isAppError ? error.code : 'UNKNOWN_ERROR',
      isOperational: isAppError ? error.isOperational : false,
      statusCode: isAppError ? error.statusCode : 500,
      stack: error.stack,
      context: {
        ...context,
        url: getCurrentUrl(),
        userAgent: getUserAgent(),
        timestamp: new Date().toISOString(),
        ...(isAppError && error.field && { field: error.field }),
        ...(isAppError && error.resource && { resource: error.resource }),
        ...(isAppError && error.timeout && { timeout: error.timeout })
      }
    };
  }

  _logToConsole(errorInfo) {
    const style = errorInfo.isOperational 
      ? 'color: #f59e0b; font-weight: bold;' 
      : 'color: #ef4444; font-weight: bold;';
    
    console.group(`%c[${errorInfo.isOperational ? 'OPERATIONAL' : 'CRITICAL'} ERROR]`, style);
    console.error('Message:', errorInfo.message);
    console.error('Code:', errorInfo.code);
    console.error('Context:', errorInfo.context);
    if (errorInfo.stack) {
      console.error('Stack:', errorInfo.stack);
    }
    console.groupEnd();
  }

  _sendToExternalService(errorInfo) {
    if (typeof window === 'undefined' || !window.Sentry) return;

    if (errorInfo.level === 'error') {
      window.Sentry.captureException(new Error(errorInfo.message), {
        level: 'error',
        extra: errorInfo.context,
        tags: {
          code: errorInfo.code,
          isOperational: errorInfo.isOperational
        }
      });
    } else if (errorInfo.level === 'warning') {
      window.Sentry.captureMessage(errorInfo.message, {
        level: 'warning',
        extra: errorInfo.context
      });
    }
  }
}

export const errorLogger = new ErrorLogger();

export const handleError = (error, context = {}) => {
  const errorInfo = errorLogger.log(error, context);
  
  return {
    message: getUserFriendlyMessage(error),
    code: errorInfo.code,
    canRetry: isRetryable(error),
    timestamp: errorInfo.context.timestamp
  };
};

const isRetryable = (error) => {
  if (error instanceof AppError) {
    return ['NETWORK_ERROR', 'TIMEOUT_ERROR'].includes(error.code);
  }
  return false;
};

const getUserFriendlyMessage = (error) => {
  if (error instanceof AppError) {
    const messages = {
      'NETWORK_ERROR': 'No pudimos conectar con el servidor. Verifica tu conexión a internet.',
      'TIMEOUT_ERROR': 'La operación tardó demasiado. Por favor, intenta nuevamente.',
      'VALIDATION_ERROR': error.message,
      'NOT_FOUND': error.message,
      'DATA_ERROR': 'Hubo un problema con los datos. Por favor, intenta nuevamente.'
    };
    
    return messages[error.code] || error.message;
  }
  
  return 'Ocurrió un error inesperado. Por favor, intenta nuevamente.';
};

export const withErrorHandling = (fn, context = {}) => {
  return async (...args) => {
    try {
      return await fn(...args);
    } catch (error) {
      handleError(error, { ...context, args });
      throw error;
    }
  };
};

export default errorLogger;
