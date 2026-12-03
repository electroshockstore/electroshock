import { useEffect } from 'react';

const PreloadResources = () => {
  useEffect(() => {
    const preconnectDomains = [
      'https://www.googletagmanager.com',
      'https://raw.githubusercontent.com'
    ];

    preconnectDomains.forEach(domain => {
      const link = document.createElement('link');
      link.rel = 'preconnect';
      link.href = domain;
      link.crossOrigin = 'anonymous';
      document.head.appendChild(link);
    });
  }, []);

  return null;
};

export default PreloadResources;
