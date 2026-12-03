const getStore = () => {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    return window.localStorage;
  } catch {
    return null;
  }
};

export const safeStorage = {
  getItem(key, fallback = null) {
    try {
      const store = getStore();
      if (!store) return fallback;
      const value = store.getItem(key);
      return value == null ? fallback : value;
    } catch {
      return fallback;
    }
  },

  setItem(key, value) {
    try {
      const store = getStore();
      if (!store) return false;
      store.setItem(key, String(value));
      return true;
    } catch {
      return false;
    }
  },

  removeItem(key) {
    try {
      const store = getStore();
      if (!store) return false;
      store.removeItem(key);
      return true;
    } catch {
      return false;
    }
  },

  getJSON(key, fallback = null) {
    const raw = safeStorage.getItem(key);
    if (raw == null) return fallback;
    try {
      return JSON.parse(raw);
    } catch {
      return fallback;
    }
  },

  setJSON(key, value) {
    try {
      return safeStorage.setItem(key, JSON.stringify(value));
    } catch {
      return false;
    }
  },
};

export default safeStorage;
