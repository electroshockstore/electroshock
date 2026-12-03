export const Z_INDEX = {
  MODAL_MAX: 2147483647,
  MODAL_BACKDROP: 2147483646,
  MODAL_STANDARD: 999999,
  
  FLOATING_BUTTON: 99999,
  FLOATING_BACKDROP: 99998,
  HEADER: 50,
  DROPDOWN: 40,
  TOOLTIP: 30,
  
  BASE: 1
};

export const BREAKPOINTS = {
  MOBILE: 768
};

export const detectPerformance = () => {
  if (typeof window === 'undefined') {
    return {
      tier: 'high',
      isLowEnd: false,
      fps: 60,
      cores: 4,
      memory: 8
    };
  }

  const result = {
    tier: 'high',
    isLowEnd: false,
    fps: 60,
    cores: navigator.hardwareConcurrency || 4,
    memory: navigator.deviceMemory || 8
  };

  const factors = {
    lowMemory: result.memory <= 2,
    
    lowCores: result.cores <= 2,
    
    highResolution: window.innerWidth * window.innerHeight > 2073600,
    
    highDPR: window.devicePixelRatio > 2,
    
    integratedGPU: /Intel|HD Graphics|UHD Graphics/i.test(navigator.userAgent)
  };

  const score = Object.values(factors).filter(Boolean).length;

  if (score >= 3) {
    result.tier = 'low';
    result.isLowEnd = true;
  } else if (score >= 2) {
    result.tier = 'medium';
    result.isLowEnd = false;
  } else {
    result.tier = 'high';
    result.isLowEnd = false;
  }

  if (import.meta.env.DEV) {
    console.log('[Performance Detection]', {
      tier: result.tier,
      factors,
      score,
      resolution: `${window.innerWidth}x${window.innerHeight}`,
      dpr: window.devicePixelRatio,
      cores: result.cores,
      memory: result.memory
    });
  }

  return result;
};

export const getModalStyles = (isIOS = false) => {
  return {
    zIndex: isIOS ? Z_INDEX.MODAL_MAX : Z_INDEX.MODAL_STANDARD
  };
};

export const getBackdropStyles = (isIOS = false) => {
  return {
    zIndex: isIOS ? Z_INDEX.MODAL_BACKDROP : Z_INDEX.MODAL_STANDARD - 1
  };
};
