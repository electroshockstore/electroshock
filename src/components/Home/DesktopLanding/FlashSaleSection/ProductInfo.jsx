import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';

const NAME_CLASS =
  'line-clamp-2 text-[clamp(1.35rem,min(2vw,3.4vh),1.9rem)] font-bold leading-tight text-black';

const buildStats = (product, item) => {
  const percent = product.fixedDiscount != null
    ? Math.round((product.fixedDiscount / product.price) * 100)
    : product.discountPercentage;

  return [
    product.brand && ['Marca', product.brand],
    percent > 0 && ['Descuento', `${String(percent).replace('.', ',')}% OFF`],
    item.stockLabel && ['Stock', item.stockLabel],
  ].filter(Boolean);
};

const ProductInfo = ({ item, product }) => {
  const titleContent = item.detailPath ? (
    <Link to={item.detailPath} title={item.fullName} className={`${NAME_CLASS} hover:underline`}>
      {item.name}
    </Link>
  ) : <p className={NAME_CLASS}>{item.name}</p>;

  return (
    <>
      {titleContent}
      <dl className="mt-3 flex border-y border-black/10 py-2">
        {buildStats(product, item).map(([label, value]) => (
          <div key={label} className="min-w-0 flex-1 border-l border-black/10 px-3 first:border-l-0 first:pl-0">
            <dt className="text-xs font-medium text-black/50">{label}</dt>
            <dd className="truncate text-sm font-bold text-black">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-2 flex flex-wrap items-baseline gap-x-3">
        <span className="text-[clamp(2.25rem,min(3.6vw,7vh),4rem)] font-extrabold leading-tight tracking-tight text-black">
          {item.priceCurrent}
        </span>
        {item.priceOriginal && (
          <del className="text-[clamp(1rem,1.3vw,1.4rem)] font-semibold text-black/40 decoration-red-600 decoration-2">
            {item.priceOriginal}
          </del>
        )}
      </div>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
        {item.savingsLabel && (
          <span className="rounded-full bg-[#d9f99d] px-4 py-1.5 text-sm font-bold text-[#166534]">
            {item.savingsLabel}
          </span>
        )}
        <div key={item.id} className="ml-auto">{item.cta}</div>
      </div>
    </>
  );
};

ProductInfo.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    fullName: PropTypes.string,
    detailPath: PropTypes.string,
    priceCurrent: PropTypes.string,
    priceOriginal: PropTypes.string,
    savingsLabel: PropTypes.string,
    stockLabel: PropTypes.string,
    cta: PropTypes.node,
  }).isRequired,
  product: PropTypes.shape({
    brand: PropTypes.string,
    price: PropTypes.number,
    discountPercentage: PropTypes.number,
    fixedDiscount: PropTypes.number,
  }).isRequired,
};

export default ProductInfo;
