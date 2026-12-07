import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

const RouteAnalytics = () => {
  const location = useLocation();
  const lastPath = useRef(null);

  useEffect(() => {
    const current = `${location.pathname}${location.search}`;

    if (lastPath.current === current) return;
    lastPath.current = current;

    if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;

    const timer = window.setTimeout(() => {
      window.gtag('event', 'page_view', {
        page_title: document.title,
        page_location: window.location.href,
        page_path: current,
      });
    }, 0);

    return () => window.clearTimeout(timer);
  }, [location.pathname, location.search]);

  return null;
};

export default RouteAnalytics;
