import { memo } from 'react';

const STAR_PATH =
  'M12 2.6l2.86 5.8 6.4.93-4.63 4.51 1.09 6.37L12 17.2l-5.72 3.01 1.09-6.37L2.74 9.33l6.4-.93L12 2.6z';

const Star = ({ filled = false }) => (
  <svg viewBox="0 0 24 24" className="product-card-star shrink-0" aria-hidden="true">
    <path d={STAR_PATH} className={filled ? 'fill-yellow-400' : 'fill-gray-300'} />
  </svg>
);

const RATING_LABEL = '4.8';
const REVIEWS_LABEL = '128';

const RatingStars = memo(() => (
  <div className="flex items-center gap-1.5" aria-hidden="true">
    <div className="relative inline-flex shrink-0">
      <div className="flex">
        <Star />
        <Star />
        <Star />
        <Star />
        <Star />
      </div>
      <div className="absolute inset-y-0 left-0 w-[90%] overflow-hidden">
        <div className="flex w-max">
          <Star filled />
          <Star filled />
          <Star filled />
          <Star filled />
          <Star filled />
        </div>
      </div>
    </div>

    <span className="product-card-rating-label font-bold text-gray-500 leading-none tabular-nums whitespace-nowrap">
      {RATING_LABEL}
      <span className="product-card-rating-count"> ({REVIEWS_LABEL})</span>
    </span>
  </div>
));

RatingStars.displayName = 'RatingStars';
export default RatingStars;
