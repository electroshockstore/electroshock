import { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import MayoristaProductInfo from './MayoristaProductInfo';
import TextMotion from '../../ui/TextMotion';
import './MayoristaShowcase.css';

const wrap = (index, total) => ((index % total) + total) % total;

const ProductImage = ({ item, thumbnail = false, preview = false }) => (
  <img
    src={item.image}
    alt={thumbnail || preview ? '' : item.fullName || item.name}
    loading={thumbnail || preview ? 'lazy' : 'eager'}
    decoding="async"
    draggable={false}
    className={thumbnail ? 'mayorista-thumb-image' : preview ? 'mayorista-preview-image' : 'mayorista-product-image'}
    style={{ '--image-scale': preview || (thumbnail && item.scale <= 1.5) ? 1 : item.scale || 1 }}
    onError={(event) => {
      const image = event.currentTarget;
      if (item.fallbackImage && !image.dataset.fallback && image.getAttribute('src') !== item.fallbackImage) {
        image.dataset.fallback = 'true';
        image.style.setProperty('--image-scale', '1');
        image.src = item.fallbackImage;
      } else {
        image.style.visibility = 'hidden';
      }
    }}
  />
);

const NEIGHBOR_POSITIONS = [
  [-1, 'left-near'], [1, 'right-near'], [-2, 'left-far'], [2, 'right-far'],
];

const getNeighbors = (items, index) => {
  const seen = new Set([index]);
  return NEIGHBOR_POSITIONS.flatMap(([offset, position]) => {
    const neighborIndex = wrap(index + offset, items.length);
    if (seen.has(neighborIndex)) return [];
    seen.add(neighborIndex);
    return [{ item: items[neighborIndex], position }];
  });
};

const MayoristaShowcase = ({ items, packSize }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const buttons = useRef([]);
  const list = useRef(null);
  const touchStart = useRef(null);
  const total = items.length;
  const index = Math.min(activeIndex, Math.max(0, total - 1));
  const active = items[index];

  const selectIndex = (next, travel = next >= index ? 1 : -1) => {
    if (next === index) return;
    setDirection(travel);
    setActiveIndex(next);
  };
  const move = (step) => {
    if (total) selectIndex(wrap(index + step, total), step > 0 ? 1 : -1);
  };

  useEffect(() => {
    const rail = list.current;
    const button = buttons.current[index];
    if (!rail || !button) return;
    const railBounds = rail.getBoundingClientRect();
    const buttonBounds = button.getBoundingClientRect();
    if (rail.scrollWidth > rail.clientWidth) {
      if (buttonBounds.left < railBounds.left) rail.scrollLeft += buttonBounds.left - railBounds.left - 4;
      if (buttonBounds.right > railBounds.right) rail.scrollLeft += buttonBounds.right - railBounds.right + 4;
    }
    if (rail.scrollHeight > rail.clientHeight) {
      if (buttonBounds.top < railBounds.top) rail.scrollTop += buttonBounds.top - railBounds.top - 4;
      if (buttonBounds.bottom > railBounds.bottom) rail.scrollTop += buttonBounds.bottom - railBounds.bottom + 4;
    }
  }, [index]);

  const handleListKeyDown = (event, itemIndex) => {
    const directions = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    if (!(event.key in directions) && event.key !== 'Home' && event.key !== 'End') return;
    event.preventDefault();
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? total - 1 : wrap(itemIndex + directions[event.key], total);
    selectIndex(next);
    buttons.current[next]?.focus();
  };

  if (!active) return null;

  const feature = <ProductImage item={active} />;

  return (
    <div className="mayorista-showcase">
      <span aria-hidden="true" className="es-brand-pattern mayorista-pattern" />
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <span className="absolute left-2 top-2 h-3 w-3 border-l-2 border-t-2 border-[#0e0e0e]" />
        <span className="absolute right-2 top-2 h-3 w-3 border-r-2 border-t-2 border-[#0e0e0e]" />
        <span className="absolute bottom-2 left-2 h-3 w-3 border-b-2 border-l-2 border-[#0e0e0e]" />
        <span className="absolute bottom-2 right-2 h-3 w-3 border-b-2 border-r-2 border-[#0e0e0e]" />
      </div>

      <div
        className="mayorista-scene"
        onTouchStart={(event) => {
          touchStart.current = { x: event.touches[0].clientX, y: event.touches[0].clientY };
        }}
        onTouchEnd={(event) => {
          if (!touchStart.current) return;
          const dx = event.changedTouches[0].clientX - touchStart.current.x;
          const dy = event.changedTouches[0].clientY - touchStart.current.y;
          touchStart.current = null;
          if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) move(dx > 0 ? -1 : 1);
        }}
        onTouchCancel={() => { touchStart.current = null; }}
      >
        <span aria-hidden="true" className="hero-scan pointer-events-none absolute inset-0 z-0" />
        <div className="mayorista-scene-glow" aria-hidden="true" />
        <div className="mayorista-scene-floor" aria-hidden="true" />
        <div className="mayorista-neighbors" aria-hidden="true">
          {getNeighbors(items, index).map(({ item, position }) => (
            <div key={`${item.id}-${position}`} className={`mayorista-neighbor mayorista-neighbor--${position}`}>
              <ProductImage item={item} preview />
            </div>
          ))}
        </div>
        <div className="mayorista-contact-shadow" aria-hidden="true" />
        <div
          key={active.id}
          className={`mayorista-feature${active.stageLayout ? ` mayorista-feature--${active.stageLayout}` : ''}`}
          style={{ '--feature-scale': active.scale || 1, '--travel': direction }}
        >
          {active.detailPath ? (
            <Link to={active.detailPath} aria-label={`Ver ficha de ${active.fullName || active.name}`}>
              {feature}
            </Link>
          ) : feature}
        </div>
        <h2 id="mayorista-title" className="mayorista-scene-word">
          <TextMotion variant="mark" when="view" style={{ '--text-mark': '#c8f519' }}>Mayorista</TextMotion>
        </h2>

        <ol ref={list} className="mayorista-list" aria-label="Productos mayoristas">
          {items.map((item, itemIndex) => (
            <li key={item.id}>
              <button
                ref={(element) => { buttons.current[itemIndex] = element; }}
                type="button"
                className="mayorista-list-button relative"
                aria-label={item.name}
                aria-pressed={itemIndex === index}
                style={{ '--thumb-index': itemIndex }}
                title={item.name}
                onClick={() => selectIndex(itemIndex)}
                onFocus={() => selectIndex(itemIndex)}
                onPointerMove={(event) => {
                  if (event.pointerType === 'mouse') selectIndex(itemIndex);
                }}
                onKeyDown={(event) => handleListKeyDown(event, itemIndex)}
              >
                <ProductImage item={item} thumbnail />
                <span
                  aria-hidden="true"
                  className="landing-pixel absolute left-1 top-1 bg-[#0e0e0e] px-1 py-0.5 text-[8px] leading-none text-[#c8f519]"
                >
                  {String(itemIndex + 1).padStart(2, '0')}
                </span>
              </button>
            </li>
          ))}
        </ol>

      </div>

      <div className="mayorista-scene-info" key={active.id}>
        <MayoristaProductInfo
          item={active}
          packSize={packSize}
          index={index}
          total={total}
        />
      </div>
    </div>
  );
};

const itemShape = PropTypes.shape({
  id: PropTypes.number.isRequired,
  name: PropTypes.string.isRequired,
  fullName: PropTypes.string,
  brand: PropTypes.string,
  model: PropTypes.string,
  image: PropTypes.string,
  fallbackImage: PropTypes.string,
  scale: PropTypes.number,
  stageLayout: PropTypes.oneOf(['wide', 'upright']),
  detailPath: PropTypes.string,
  priceCurrent: PropTypes.string,
  priceOriginal: PropTypes.string,
  unitPrice: PropTypes.string,
  savingsLabel: PropTypes.string,
  product: PropTypes.object,
  cta: PropTypes.node,
});

ProductImage.propTypes = {
  item: itemShape.isRequired,
  thumbnail: PropTypes.bool,
  preview: PropTypes.bool,
};

MayoristaShowcase.propTypes = {
  items: PropTypes.arrayOf(itemShape).isRequired,
  packSize: PropTypes.number.isRequired,
};

export default MayoristaShowcase;
