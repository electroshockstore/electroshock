import { useRef, useState } from 'react';
import { Package, ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import Portal from '../../ui/Portal';
import ProductThumb from './ProductThumb';
import StockBadge from '../shared/StockBadge';
import { useImageGallery } from '../../../hooks/useImageGallery';
import { useLightbox } from '../../../hooks/useLightbox';
import { nextIndex, previousIndex, resolveGalleryImage } from '../../../utils/galleryIndex';
import { canUseViewTransition, productImageTransitionName } from '../../../utils/viewTransition';

const ProductImageSection = ({ images = [], name, stock, isUsed = false, productId }) => {
  const gallery = useImageGallery(images);
  const lightbox = useLightbox(images);

  const [failedUrls, setFailedUrls] = useState(() => new Set());
  const [loadedUrls, setLoadedUrls] = useState(() => new Set());
  const [displayedUrl, setDisplayedUrl] = useState(null);
  const [hasNavigated, setHasNavigated] = useState(false);
  const initialIndexRef = useRef(gallery.currentIndex);

  const image = resolveGalleryImage(images, gallery.currentIndex, failedUrls);

  const goToImage = (index) => {
    setHasNavigated(true);
    if (loadedUrls.has(images[index])) setDisplayedUrl(images[index]);
    gallery.goTo(index);
  };

  const showNextImage = () => {
    goToImage(nextIndex(gallery.currentIndex, images.length));
  };

  const showPrevImage = () => {
    goToImage(previousIndex(gallery.currentIndex, images.length));
  };

  const markImageFailed = (url) => {
    if (!url) return;

    setFailedUrls((prev) => {
      if (prev.has(url)) return prev;
      const updated = new Set(prev);
      updated.add(url);
      return updated;
    });
  };

  const markImageLoaded = (url, isActive) => {
    if (!url) return;
    if (isActive) setDisplayedUrl(url);

    setLoadedUrls((prev) => {
      if (prev.has(url)) return prev;
      const updated = new Set(prev);
      updated.add(url);
      return updated;
    });
  };

  const touchStart = useRef(null);
  const swiped = useRef(false);

  const handleTouchStart = (e) => {
    const t = e.touches[0];
    touchStart.current = { x: t.clientX, y: t.clientY };
    swiped.current = false;
  };

  const handleTouchEnd = (e) => {
    if (!touchStart.current || !gallery.hasMultiple) return;

    const t = e.changedTouches[0];
    const dx = t.clientX - touchStart.current.x;
    const dy = t.clientY - touchStart.current.y;

    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      swiped.current = true;

      if (dx < 0) showNextImage();
      else showPrevImage();
    }

    touchStart.current = null;
  };

  const handleFrameClick = () => {
    if (swiped.current) {
      swiped.current = false;
      return;
    }

    lightbox.open(gallery.currentIndex);
  };

  const sharedImageName =
    canUseViewTransition() && productId
      ? productImageTransitionName(productId)
      : undefined;

  return (
    <>
      <div className="pis-root">
        <div
          className="pis-frame"
          onClick={handleFrameClick}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {images.map((src, i) => {
            if (!src || failedUrls.has(src)) return null;

            const isActive = i === gallery.currentIndex;
            const isLoaded = loadedUrls.has(src);
            const isInitial = !hasNavigated && i === initialIndexRef.current;

            return (
              <img
                key={`${src}-${i}`}
                src={isActive || loadedUrls.has(src) ? src : undefined}
                alt={isActive ? `${name} — ${i + 1}` : ''}
                aria-hidden={isActive ? undefined : 'true'}
                className={`pis-img${isLoaded ? ' loaded' : ''}${isActive ? ' active' : ''}${isInitial ? ' initial' : ''}${!isActive && displayedUrl === src && !loadedUrls.has(images[gallery.currentIndex]) ? ' previous' : ''}`}
                style={sharedImageName && isActive ? { viewTransitionName: sharedImageName } : undefined}
                loading="eager"
                fetchPriority={i === 0 ? 'high' : 'auto'}
                decoding="async"
                width="800"
                height="800"
                onLoad={() => markImageLoaded(src, isActive)}
                onError={() => markImageFailed(src)}
              />
            );
          })}

          <div className={`pis-fallback${image.showFallback ? ' visible' : ''}`}>
            <Package className="w-16 h-16 text-slate-300" />
          </div>

          <div className="pis-hover-overlay">
            <div className="pis-zoom-hint">
              <ZoomIn className="w-3.5 h-3.5" />
              Click para ampliar
            </div>
          </div>

          <div className="pis-stock-slot">
            <StockBadge stock={stock} isUsed={isUsed} expanded />
          </div>

          {gallery.hasMultiple && (
            <>
              <button
                className="pis-nav-btn left"
                onClick={(e) => {
                  e.stopPropagation();
                  showPrevImage();
                }}
                aria-label="Imagen anterior"
              >
                <ChevronLeft className="w-4 h-4 text-slate-700" />
              </button>

              <button
                className="pis-nav-btn right"
                onClick={(e) => {
                  e.stopPropagation();
                  showNextImage();
                }}
                aria-label="Imagen siguiente"
              >
                <ChevronRight className="w-4 h-4 text-slate-700" />
              </button>
            </>
          )}

          {gallery.hasMultiple && (
            <div className="pis-dots lg:hidden" role="tablist" aria-label="Seleccionar imagen">
              {images.map((img, i) => (
                <button
                  key={`dot-${i}`}
                  type="button"
                  role="tab"
                  aria-selected={i === gallery.currentIndex}
                  aria-label={`Ir a imagen ${i + 1}`}
                  className={`pis-dot ${i === gallery.currentIndex ? 'active' : ''}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    goToImage(i);
                  }}
                />
              ))}
              <span className="pis-dots-count">
                {gallery.currentIndex + 1} / {images.length}
              </span>
            </div>
          )}
        </div>

        {gallery.hasMultiple && (
          <div className="pis-thumbs-band">
            {images.map((img, i) => (
              <button
                key={`${img}-${i}`}
                className={`pis-thumb ${i === gallery.currentIndex ? 'active' : ''}`}
                onClick={() => goToImage(i)}
                aria-label={`Ver imagen ${i + 1}`}
              >
                <ProductThumb
                  src={img}
                  alt={`Miniatura ${i + 1}`}
                  loading="lazy"
                  decoding="async"
                  width="160"
                  height="160"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {lightbox.isOpen && (
        <Portal>
          <div
            className="pis-lb-backdrop"
            style={{
              zIndex: 2147483647,
              WebkitTransform: 'translate3d(0,0,0)',
              transform: 'translate3d(0,0,0)',
              ...(lightbox.isIOS
                ? {
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: lightbox.viewportHeight,
                  }
                : {
                    position: 'fixed',
                    inset: 0,
                  }),
            }}
            onClick={lightbox.close}
            tabIndex={0}
          >
            <button
              className="pis-lb-close"
              onClick={lightbox.close}
              aria-label="Cerrar"
            >
              <X className="w-4.5 h-4.5 text-white" strokeWidth={2} />
            </button>

            <div
              className="pis-lb-img-wrap"
              onClick={(e) => e.stopPropagation()}
              style={{
                WebkitTransform: 'translate3d(0,0,0)',
                transform: 'translate3d(0,0,0)',
              }}
            >
              <img
                src={images[lightbox.currentIndex]}
                alt={`${name} — ${lightbox.currentIndex + 1}`}
                className="pis-lb-img"
                style={{
                  WebkitTransform: 'translate3d(0,0,0)',
                  transform: 'translate3d(0,0,0)',
                }}
              />

              {gallery.hasMultiple && (
                <>
                  <button
                    className="pis-lb-nav left"
                    onClick={(e) => {
                      e.stopPropagation();
                      lightbox.prev();
                    }}
                    aria-label="Anterior"
                  >
                    <ChevronLeft className="w-5 h-5 text-white" />
                  </button>

                  <button
                    className="pis-lb-nav right"
                    onClick={(e) => {
                      e.stopPropagation();
                      lightbox.next();
                    }}
                    aria-label="Siguiente"
                  >
                    <ChevronRight className="w-5 h-5 text-white" />
                  </button>
                </>
              )}
            </div>

            {gallery.hasMultiple && (
              <div className="pis-lb-thumbs">
                {images.map((img, i) => (
                  <button
                    key={i}
                    className={`pis-lb-thumb ${i === lightbox.currentIndex ? 'active' : ''}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      lightbox.goTo(i);
                    }}
                    aria-label={`Imagen ${i + 1}`}
                  >
                    <ProductThumb src={img} alt={`Miniatura ${i + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>
        </Portal>
      )}
    </>
  );
};

export default ProductImageSection;
