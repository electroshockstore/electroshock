import { useState, useEffect } from 'react';
import { useIsIOS } from './useDevice';
import { useLockAppScroll } from '../context/ScrollContext';
import { nextIndex, previousIndex, clampIndex } from '../utils/galleryIndex';

export const useLightbox = (images = []) => {
  const isIOS = useIsIOS();
  const [isOpen, setIsOpen] = useState(false);
  const [rawIndex, setRawIndex] = useState(0);
  const [viewportHeight, setViewportHeight] = useState(window.innerHeight);

  const currentIndex = clampIndex(rawIndex, images.length);

  const open = (index = 0) => {
    setRawIndex(clampIndex(index, images.length));
    setIsOpen(true);
  };

  const close = () => {
    setIsOpen(false);
  };

  const next = () => {
    if (images.length === 0) return;
    setRawIndex(nextIndex(currentIndex, images.length));
  };

  const prev = () => {
    if (images.length === 0) return;
    setRawIndex(previousIndex(currentIndex, images.length));
  };

  const goTo = (index) => {
    if (images.length === 0) return;
    setRawIndex(clampIndex(index, images.length));
  };

  useLockAppScroll(isOpen);

  useEffect(() => {
    if (!isOpen) return;

    if (isIOS) {
      setViewportHeight(window.innerHeight);
    }

    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, [isOpen, isIOS]);

  useEffect(() => {
    if (!isOpen || !isIOS) return;

    const handleResize = () => setViewportHeight(window.innerHeight);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isOpen, isIOS]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
      if (images.length === 0) return;
      if (e.key === 'ArrowRight') setRawIndex(nextIndex(clampIndex(rawIndex, images.length), images.length));
      if (e.key === 'ArrowLeft') setRawIndex(previousIndex(clampIndex(rawIndex, images.length), images.length));
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, images.length, rawIndex]);

  return {
    isOpen,
    currentIndex,
    viewportHeight,
    isIOS,
    open,
    close,
    next,
    prev,
    goTo,
  };
};
