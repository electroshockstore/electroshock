export const nextIndex = (current, length) =>
  length > 0 ? (current + 1) % length : 0;

export const previousIndex = (current, length) =>
  length > 0 ? (current - 1 + length) % length : 0;

export const clampIndex = (current, length) =>
  Number.isInteger(current) && current >= 0 && current < length ? current : 0;

export const resolveGalleryImage = (images, index, failedUrls) => {
  const safeIndex = clampIndex(index, images.length);
  const src = images[safeIndex];

  return {
    src,
    index: safeIndex,
    showFallback: !src || failedUrls.has(src),
  };
};
