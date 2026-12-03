export const getPackPricing = ({
  price,
  discountPercentage = 0,
  fixedDiscount = null,
  packSize = 1,
} = {}) => {
  const unitOriginal = Math.max(0, Number(price) || 0);

  const unitDiscounted = fixedDiscount != null
    ? Math.max(0, unitOriginal - fixedDiscount)
    : Math.max(0, Math.round(unitOriginal * (1 - discountPercentage / 100)));

  const originalPrice = unitOriginal * packSize;
  const discountedPrice = unitDiscounted * packSize;

  return {
    unitOriginal,
    unitDiscounted,
    originalPrice,
    discountedPrice,
    savings: originalPrice - discountedPrice,
    packSize,
  };
};

export default getPackPricing;
