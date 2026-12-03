import { createContext, useContext, useState, useCallback, useMemo } from 'react';
import { getPsuRequirements, evaluatePsu } from '../utils/compatibility/powerCalculator';
import { buildKeyForCategory, SLOT_BY_CATEGORY } from '../constants/pcBuilderSlots';

const PCBuilderContext = createContext(null);

export const usePCBuilder = () => {
  const context = useContext(PCBuilderContext);
  if (!context) {
    throw new Error('usePCBuilder must be used within PCBuilderProvider');
  }
  return context;
};

export const PCBuilderProvider = ({ children }) => {
  const [pcBuild, setPcBuild] = useState({
    cpu: null,
    motherboard: null,
    ram: [],
    gpu: null,
    psu: null,
    storage: [],
    case: null,
    cooling: null,
    monitor: null
  });
  
  const [compatibilityStatus, setCompatibilityStatus] = useState(new Map());
  const [warnings, setWarnings] = useState([]);
  
  const totalPrice = useMemo(() => {
    return Object.values(pcBuild).reduce((total, component) => {
      if (Array.isArray(component)) {
        return total + component.reduce((sum, item) => sum + (item?.price || 0), 0);
      }
      return total + (component?.price || 0);
    }, 0);
  }, [pcBuild]);
  
  const {
    consumption: totalWattage,
    minRequired: minimumWattage,
    recommended: recommendedWattage,
  } = useMemo(() => getPsuRequirements(pcBuild), [pcBuild]);

  const evaluatePSU = useCallback(
    (psuWattage) => evaluatePsu(psuWattage, pcBuild),
    [pcBuild]
  );
  
  const selectComponent = useCallback((category, product) => {
    setPcBuild(prev => {
      const key = buildKeyForCategory(category);
      if (!key) return prev;

      const slot = SLOT_BY_CATEGORY.get(category);
      const isMultiple = slot ? slot.multiple : (key === 'ram' || key === 'storage');

      if (isMultiple) {
        const current = Array.isArray(prev[key]) ? prev[key] : [];
        return {
          ...prev,
          [key]: [...current, product]
        };
      }

      return {
        ...prev,
        [key]: product
      };
    });
  }, []);
  
  const removeComponent = useCallback((category, productId = null) => {
    setPcBuild(prev => {
      const key = buildKeyForCategory(category);
      if (!key) return prev;

      const slot = SLOT_BY_CATEGORY.get(category);
      const isMultiple = slot ? slot.multiple : (key === 'ram' || key === 'storage');

      if (isMultiple) {
        const current = Array.isArray(prev[key]) ? prev[key] : [];
        return {
          ...prev,
          [key]: productId ? current.filter(item => item.id !== productId) : []
        };
      }

      return {
        ...prev,
        [key]: null
      };
    });
  }, []);
  
  const clearConfiguration = useCallback(() => {
    setPcBuild({
      cpu: null,
      motherboard: null,
      ram: [],
      gpu: null,
      psu: null,
      storage: [],
      case: null,
      cooling: null,
      monitor: null
    });
    setWarnings([]);
    setCompatibilityStatus(new Map());
  }, []);
  
  const loadConfiguration = useCallback((config) => {
    if (config && typeof config === 'object') {
      setPcBuild(config);
    }
  }, []);
  
  const value = useMemo(() => ({
    pcBuild,
    selectComponent,
    removeComponent,
    compatibilityStatus,
    setCompatibilityStatus,
    warnings,
    setWarnings,
    totalPrice,
    totalWattage,
    minimumWattage,
    recommendedWattage,
    evaluatePSU,
    clearConfiguration,
    loadConfiguration
  }), [
    pcBuild,
    selectComponent,
    removeComponent,
    compatibilityStatus,
    warnings,
    totalPrice,
    totalWattage,
    minimumWattage,
    recommendedWattage,
    evaluatePSU,
    clearConfiguration,
    loadConfiguration
  ]);
  
  return (
    <PCBuilderContext.Provider value={value}>
      {children}
    </PCBuilderContext.Provider>
  );
};
