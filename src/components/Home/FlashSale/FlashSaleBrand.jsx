import { useId, useLayoutEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';

const FlashSaleBrand = ({
  brand,
  className,
  gradientStart = '#9a9a9a',
  gradientEnd = '#d8d8d8',
  fontFamily = "Inter, 'Plus Jakarta Sans', Arial, sans-serif",
  fontWeight = 900,
}) => {
  const gradientId = `brand-fill-${useId().replace(/:/g, '')}`;
  const textRef = useRef(null);
  const [bounds, setBounds] = useState(null);

  useLayoutEffect(() => {
    let active = true;
    const measure = () => {
      if (!active || !textRef.current?.getBBox) return;
      const box = textRef.current.getBBox();
      if (!box.width || !box.height) return;
      const padding = 4;
      setBounds({
        brand,
        viewBox: `${box.x - padding} ${box.y - padding} ${box.width + padding * 2} ${box.height + padding * 2}`,
      });
    };

    measure();
    document.fonts?.ready.then(measure);
    document.fonts?.addEventListener?.('loadingdone', measure);
    return () => {
      active = false;
      document.fonts?.removeEventListener?.('loadingdone', measure);
    };
  }, [brand]);

  return (
    <svg
      aria-hidden="true"
      viewBox={bounds?.brand === brand ? bounds.viewBox : `-4 -15 ${Math.max(110, brand.length * 110) + 8} 145`}
      preserveAspectRatio="none"
      className={className || 'pointer-events-none absolute left-1/2 top-[1%] h-[38%] w-[97%] -translate-x-1/2 select-none'}
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={gradientStart} />
          <stop offset="100%" stopColor={gradientEnd} />
        </linearGradient>
      </defs>
      <text
        ref={textRef}
        x="0"
        y="100"
        fill={`url(#${gradientId})`}
        fontSize="100"
        fontWeight={fontWeight}
        fontFamily={fontFamily}
      >
        {brand}
      </text>
    </svg>
  );
};

FlashSaleBrand.propTypes = {
  brand: PropTypes.string.isRequired,
  className: PropTypes.string,
  gradientStart: PropTypes.string,
  gradientEnd: PropTypes.string,
  fontFamily: PropTypes.string,
  fontWeight: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
};

export default FlashSaleBrand;
