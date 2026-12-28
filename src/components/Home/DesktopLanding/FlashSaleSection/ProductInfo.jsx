import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import TechBarcode from '../TechBarcode';

const NAME_CLASS =
  'line-clamp-2 text-[clamp(1.35rem,min(2vw,3.4vh),1.9rem)] font-black leading-tight text-[#0e0e0e]';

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
  const productCode = `ES-${String(item.id).padStart(4, '0')}`;
  const titleContent = item.detailPath ? (
    <Link to={item.detailPath} title={item.fullName} className={`${NAME_CLASS} hover:underline`}>
      {item.name}
    </Link>
  ) : <p className={NAME_CLASS}>{item.name}</p>;

  return (
    <>
      <div className="mb-2 flex items-center gap-2">
        <span className="landing-pixel bg-[#0e0e0e] px-2 py-1 text-[9px] leading-none text-[#c8f519]">
          REF {productCode}
        </span>
        <span className="font-landing text-[9px] font-black uppercase leading-none tracking-[0.18em] text-[#0e0e0e]/60">
          Oferta relámpago
        </span>
        <span aria-hidden="true" className="h-px flex-1 bg-black/20" />
        <TechBarcode className="h-3 w-10" />
      </div>

      {titleContent}

      <dl className="mt-3 flex border-y border-[#0e0e0e] py-2.5">
        {buildStats(product, item).map(([label, value], index) => (
          <div key={label} className="min-w-0 flex-1 border-l border-black/10 px-3 first:border-l-0 first:pl-0">
            <dt className="flex items-center gap-1 font-landing text-xs font-black uppercase tracking-[0.1em] text-[#0e0e0e]/60">
              <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 bg-[#c8f519]" />
              {String(index + 1).padStart(2, '0')} / {label}
            </dt>
            <dd className="truncate font-landing text-sm font-black uppercase tracking-[0.02em] text-[#0e0e0e]">
              {value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-2">
        <div className="flex items-center gap-2">
          <span className="font-landing text-[9px] font-black uppercase leading-none tracking-[0.18em] text-[#0e0e0e]/60">
            Precio oferta
          </span>
          <span aria-hidden="true" className="h-px flex-1 bg-black/20" />
          {item.priceOriginal && (
            <del className="font-landing text-[11px] font-bold text-black/40 decoration-red-600 decoration-2">
              {item.priceOriginal}
            </del>
          )}
        </div>
        <div className="mt-1">
          <span className="block text-[clamp(2.75rem,min(4.6vw,9vh),5.5rem)] font-black leading-[0.9] tracking-[-0.04em] text-[#0e0e0e]">
            {item.priceCurrent}
          </span>
        </div>
      </div>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
        {item.savingsLabel && (
          <span className="font-landing inline-flex items-center gap-1.5 border-2 border-[#0e0e0e] bg-[#c8f519] px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.14em] text-[#0e0e0e] shadow-[3px_3px_0_0_#0e0e0e]">
            <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 bg-[#0e0e0e]" />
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
