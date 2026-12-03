import { useState } from 'react';
import { nextIndex, previousIndex, clampIndex } from '../utils/galleryIndex';

export const useImageGallery = (images = []) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [imageLoaded, setImageLoaded] = useState(false);

  const hasMultiple = images.length > 1;
  const safeIndex = clampIndex(currentIndex, images.length);
  const currentImage = images[safeIndex];

  const next = () => {
    if (images.length === 0) return;
    setImageLoaded(false);
    setCurrentIndex(nextIndex(safeIndex, images.length));
  };

  const prev = () => {
    if (images.length === 0) return;
    setImageLoaded(false);
    setCurrentIndex(previousIndex(safeIndex, images.length));
  };

  const goTo = (index) => {
    if (images.length === 0) return;
    setImageLoaded(false);
    setCurrentIndex(clampIndex(index, images.length));
  };

  const onLoad = () => {
    setImageLoaded(true);
  };

  return {
    currentIndex: safeIndex,
    currentImage,
    imageLoaded,
    hasMultiple,
    next,
    prev,
    goTo,
    onLoad,
  };
};
