import { useState } from 'react';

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
