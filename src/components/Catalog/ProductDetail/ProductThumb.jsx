import { useState } from 'react';

// Las miniaturas de la galeria se renderizan a ~72 px. Servir la imagen completa
// (hasta 2000 px) para eso cuesta decenas de veces mas bytes, y en un producto con
// 10 fotos se descargan las 10 completas solo para las miniaturas.
const toThumbSrc = (src) =>
  typeof src === 'string' && src.startsWith('/images/') && /\.webp$/i.test(src)
    ? src.replace(/\.webp$/i, '_thumb.webp')
    : src;

const ProductThumb = ({ src, alt, ...props }) => {
  const [current, setCurrent] = useState(() => toThumbSrc(src));

  const handleError = () => {
    if (current !== src) setCurrent(src);
  };

  return <img src={current} alt={alt} onError={handleError} {...props} />;
};

export default ProductThumb;
