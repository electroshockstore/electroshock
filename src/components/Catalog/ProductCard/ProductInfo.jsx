const stripLeadingBrand = (name, brand) => {
  if (!name || !brand) return name;
  const esc = brand.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const short = name.replace(new RegExp(`^${esc}\\s*[-–—:]?\\s*`, 'i'), '').trim();
  return short || name;
};

const ProductInfo = ({ name, brand, isUsed = false }) => {
  const displayName = isUsed
    ? `${stripLeadingBrand(name, brand)} - USADA`
    : stripLeadingBrand(name, brand);

  return (
    <div className="min-w-0 text-left">
      <p className="text-xs font-bold uppercase tracking-wider text-blue-600 truncate">
        {brand}
      </p>

      <h3 className="mt-1 text-base sm:text-lg font-black !leading-[1.1] text-gray-900 line-clamp-2
                    min-h-[2.2em] break-words">
        {displayName}
      </h3>
    </div>
  );
};

export default ProductInfo;
