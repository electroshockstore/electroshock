import {
  createContext,
  useContext,
  useRef,
  useMemo,
  useEffect,
  useState,
} from 'react';
import { useLocation } from 'react-router-dom';

let appScroller = null;

export const setAppScroller = (el) => {
  appScroller = el;
};

export const getAppScroller = () => {
  if (appScroller) return appScroller;
  if (typeof document !== 'undefined') {
    return document.querySelector('[data-app-scroll]');
  }
  return null;
};

export const getAppScrollTop = () => {
  const el = getAppScroller();
  if (el) return el.scrollTop;
  if (typeof window !== 'undefined') return window.scrollY;
  return 0;
};

export const scrollAppToTop = () => {
  const el = getAppScroller();
  if (el) {
    el.scrollTop = 0;
    return;
  }
  if (typeof window !== 'undefined') {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }
};

let lockCount = 0;

export const lockAppScroll = () => {
  const el = getAppScroller();
  if (!el) return;
  lockCount += 1;
  el.style.overflow = 'hidden';
};

export const unlockAppScroll = () => {
  const el = getAppScroller();
  if (!el) return;
  lockCount = Math.max(0, lockCount - 1);
  if (lockCount === 0) el.style.overflow = '';
};

const ScrollContext = createContext(null);

export const ScrollProvider = ({ children }) => {
  const scrollerRef = useRef(null);

  useEffect(() => {
    setAppScroller(scrollerRef.current);
    return () => setAppScroller(null);
  }, []);

  const value = useMemo(
    () => ({
      scrollerRef,
      getScroller: getAppScroller,
      getScrollTop: getAppScrollTop,
      scrollToTop: scrollAppToTop,
    }),
    []
  );

  return (
    <ScrollContext.Provider value={value}>
      <div ref={scrollerRef} data-app-scroll className="app-scroll">
        {children}
      </div>
    </ScrollContext.Provider>
  );
};

export const useScroll = () => useContext(ScrollContext);

export const useAppScrolled = (threshold = 20) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const el = getAppScroller();
    if (!el) {
      setScrolled(typeof window !== 'undefined' && window.scrollY > threshold);
      return;
    }

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setScrolled(el.scrollTop > threshold);
        ticking = false;
      });
    };

    onScroll();
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, [threshold]);

  return scrolled;
};

export const ScrollRestoration = () => {
  const location = useLocation();
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const el = getAppScroller();
    if (el) el.scrollTop = 0;
  }, [location.pathname]);

  return null;
};

export const useLockAppScroll = (active) => {
  useEffect(() => {
    if (!active) return;
    lockAppScroll();
    return () => unlockAppScroll();
  }, [active]);
};

export const useAppScrollListener = (handler) => {
  const handlerRef = useRef(handler);
  handlerRef.current = handler;

  useEffect(() => {
    const el = getAppScroller();
    if (!el) return;
    const onScroll = (e) => handlerRef.current(e, el.scrollTop);
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, []);
};
