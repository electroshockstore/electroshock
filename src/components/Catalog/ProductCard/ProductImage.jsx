import { forwardRef, useState } from 'react';
import { Package } from 'lucide-react';

// Las tarjetas del catalogo muestran la imagen a ~250-300 px. Servir el
// original de ~1200 px cuesta varias veces mas bytes, asi que se intenta la
// variante `_card.webp` y, si no existe, se cae al original.
const toCardSrc = (src) =>
  typeof src === 'string' && src.startsWith('/images/') && /\.webp$/i.test(src)
    ? src.replace(/\.webp$/i, '_card.webp')
    : src;

const ProductImage = forwardRef(({ src, alt, className = "", loading = "lazy", fetchpriority = "auto" }, ref) => {
  const [currentSrc, setCurrentSrc] = useState(() => toCardSrc(src));
  const [failed, setFailed] = useState(false);

  const handleError = () => {
    if (currentSrc !== src) {
      setCurrentSrc(src);
      return;
    }
    setFailed(true);
  };

  return (
    <div className={`relative w-full h-full bg-white p-6 ${className}`}>
      {!failed && (
        <img
          ref={ref}
          src={currentSrc}
          alt={alt}
          className="w-full h-full object-contain transition-transform duration-500 sm:group-hover:scale-110"
          loading={loading}
          fetchPriority={fetchpriority}
          decoding="async"
          onError={handleError}
        />
      )}
      <div className={`w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 
                    items-center justify-center rounded-xl ${failed ? 'flex' : 'hidden'}`}>
        <Package className="h-16 w-16 text-gray-400" />
      </div>
      
      <div className="hidden sm:block absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
    </div>
  );
});

ProductImage.displayName = 'ProductImage';

export default ProductImage;
