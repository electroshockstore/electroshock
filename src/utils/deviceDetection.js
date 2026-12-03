export const isMobile = () => {
  if (typeof window === 'undefined') return false;
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
};

export const isLowEndDevice = () => {
  if (typeof window === 'undefined') return false;

  const cores = navigator.hardwareConcurrency;
  const memory = navigator.deviceMemory;

  const lowCores = typeof cores === 'number' && cores <= 2;
  const lowMemory = typeof memory === 'number' && memory <= 2;

  return lowCores || lowMemory;
};

export const prefersReducedMotion = () => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

export const shouldReduceAnimations = () => {
  return isLowEndDevice() || prefersReducedMotion();
};

export const isIOS = () => {
  if (typeof window === 'undefined') return false;
  return /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
};

export const isAndroid = () => {
  if (typeof window === 'undefined') return false;
  return /Android/i.test(navigator.userAgent);
};

export const getConnectionType = () => {
  if (typeof window === 'undefined') return 'unknown';
  
  const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  
  if (!connection) return 'unknown';
  
  return connection.effectiveType || 'unknown';
};

export const isSlowConnection = () => {
  const connectionType = getConnectionType();
  return connectionType === 'slow-2g' || connectionType === '2g';
};

export const getPerformanceLevel = () => {
  if (shouldReduceAnimations()) return 'low';
  if (isLowEndDevice()) return 'medium';
  return 'high';
};

export const getAnimationConfig = () => {
  const level = getPerformanceLevel();
  
  return {
    enableBlur: level === 'high',
    enableParticles: level === 'high',
    enableComplexAnimations: level !== 'low',
    blurAmount: level === 'high' ? 'full' : level === 'medium' ? 'reduced' : 'none',
    animationDuration: level === 'high' ? 'normal' : 'fast',
  };
};

export const addDeviceClasses = () => {
  if (typeof document === 'undefined') return;
  
  const body = document.body;
  
  if (isMobile()) body.classList.add('is-mobile');
  if (isIOS()) body.classList.add('is-ios');
  if (isAndroid()) body.classList.add('is-android');
  if (isLowEndDevice()) body.classList.add('is-low-end');
  if (shouldReduceAnimations()) body.classList.add('reduce-animations');
};

export const initDeviceDetection = () => {
  addDeviceClasses();
  
  if (import.meta.env?.DEV) {
    console.log('🔍 Device Detection:', {
      isMobile: isMobile(),
      isIOS: isIOS(),
      isAndroid: isAndroid(),
      isLowEnd: isLowEndDevice(),
      shouldReduceAnimations: shouldReduceAnimations(),
      performanceLevel: getPerformanceLevel(),
      connectionType: getConnectionType(),
    });
  }
};
