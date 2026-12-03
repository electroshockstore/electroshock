import { getFilterKey } from './filterConfig.js';

export const sortCapacity = (a, b) => {
  const extractValue = (str) => {
    const match = str.match(/(\d+)\s*(GB|TB)/i);
    if (!match) return 0;
    
    const num = parseInt(match[1]);
    const unit = match[2].toUpperCase();
    
    return unit === 'TB' ? num * 1000 : num;
  };
  
  return extractValue(a) - extractValue(b);
};

export const sortStorageFormat = (a, b) => {
  const order = {
    'M.2': 1,
    'SATA': 2,
    'HDD': 3,
    'Externo': 4
  };

  const orderA = order[a] || 999;
  const orderB = order[b] || 999;

  if (orderA !== orderB) return orderA - orderB;
  return a.localeCompare(b);
};

export const sortPower = (a, b) => {
  const num = (s) => {
    const m = s.match(/(\d+(?:[.,]\d+)?)/);
    return m ? parseFloat(m[1].replace(',', '.')) : 0;
  };
  return num(a) - num(b);
};

export const sortMonitorSize = (a, b) => {
  const num = (s) => {
    const m = s.match(/(\d+(?:[.,]\d+)?)/);
    return m ? parseFloat(m[1].replace(',', '.')) : 0;
  };
  return num(a) - num(b);
};

export const SORTER_MAP = {
  'Capacidad': sortCapacity,
  'Memoria': sortCapacity,
  'Memoria RAM': sortCapacity,
  'Almacenamiento': sortCapacity,
  'Formato': sortStorageFormat,
  'Potencia': sortPower,
  'TDP': sortPower,
  'Tamaño pantalla': sortMonitorSize,
  'Frecuencia base': sortPower,
  'Frecuencia refresco': sortPower,
  'DPI': sortPower
};

export const getSorterForFilter = (filterType) => {
  return SORTER_MAP[getFilterKey(filterType)] || SORTER_MAP[filterType] || ((a, b) => a.localeCompare(b));
};
