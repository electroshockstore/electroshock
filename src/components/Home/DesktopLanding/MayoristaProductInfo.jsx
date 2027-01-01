import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { formatPrice } from '../../../utils/formatPrice';
import TextMotion from '../../ui/TextMotion';
import TechBarcode from './TechBarcode';
import BrandFist from '../BrandFist';

const MayoristaProductInfo = ({ item, packSize, index, total }) => {
  const product = item.product || {};
  const stats = [
    ['Pack', `x${packSize} unidades`],
    product.fixedDiscount != null && [
      'Descuento',
      `Ahorrás ${formatPrice(product.fixedDiscount * packSize)}`,
    ],
    product.stock != null && ['Stock', `${product.stock} u.`],
  ].filter(Boolean);
  const title = item.brand || item.name;
  const productCode = `ES-${String(item.id).padStart(4, '0')}`;

  return (
    <>
      <div className="mb-2 flex items-center gap-2">
        <span className="landing-pixel bg-[#0e0e0e] px-2 py-1 text-[9px] leading-none text-[#c8f519]">
          REF {productCode}
        </span>
        <span className="font-landing text-[9px] font-black uppercase leading-none tracking-[0.18em] text-[#0e0e0e]/60">
          Mayorista
        </span>
        <span aria-hidden="true" className="h-px flex-1 bg-black/20" />
        <BrandFist className="mayorista-brand" />
        <TechBarcode className="h-3 w-10" />
        <p className="mayorista-product-count" aria-label={`Producto ${index + 1} de ${total}`}>
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </p>
      </div>
      <h3 className="mayorista-product-title">
        {item.detailPath ? <Link to={item.detailPath} title={item.fullName}><TextMotion>{title}</TextMotion></Link> : <TextMotion>{title}</TextMotion>}
      </h3>
      <span aria-hidden="true" className="mt-1 block h-[5px] w-16 bg-[#c8f519]" />
      {item.model && <p className="mayorista-model">{item.model}</p>}

      <dl className="mayorista-product-stats">
        {stats.map(([label, value]) => (
          <div key={label} className={label === 'Descuento' ? 'mayorista-discount-stat' : undefined}>
            <dt>
              <span aria-hidden="true" className="inline-block h-1.5 w-1.5 shrink-0 bg-[#c8f519]" />
              {label}
            </dt>
            <dd>
              {label === 'Stock' ? (
                <>
                  <span className="mayorista-desktop-label">{value}</span>
                  <span className="mayorista-mobile-label">{product.stock} {product.stock === 1 ? 'unidad' : 'unidades'}</span>
                </>
              ) : label === 'Descuento' ? (
                <>
                  <span className="mayorista-desktop-label">{value}</span>
                  <span className="mayorista-mobile-label">{formatPrice(product.fixedDiscount * packSize)}</span>
                </>
              ) : value}
            </dd>
          </div>
        ))}
      </dl>
      <div className="mt-2 flex items-center gap-2">
        <span className="font-landing text-[10px] font-black uppercase leading-none tracking-[0.18em] text-[#0e0e0e]/60">
          Precio del pack
        </span>
        <span aria-hidden="true" className="h-px flex-1 bg-black/20" />
        {item.priceOriginal && <del className="mayorista-original-price">{item.priceOriginal}</del>}
      </div>
      <div className="mayorista-product-price-row">
        <span className="mayorista-product-price">{item.priceCurrent}</span>
      </div>
      <div className="mayorista-product-actions">
        {item.unitPrice && (
          <p className="mayorista-unit-price">
            <span className="mayorista-desktop-label">{item.unitPrice} por unidad</span>
            <span className="mayorista-mobile-label">{item.unitPrice} c/u</span>
          </p>
        )}
        <div className="mayorista-cta">{item.cta}</div>
      </div>
    </>
  );
};

MayoristaProductInfo.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    brand: PropTypes.string,
    model: PropTypes.string,
    fullName: PropTypes.string,
    detailPath: PropTypes.string,
    priceCurrent: PropTypes.string,
    priceOriginal: PropTypes.string,
    unitPrice: PropTypes.string,
    savingsLabel: PropTypes.string,
    product: PropTypes.object,
    cta: PropTypes.node,
  }).isRequired,
  packSize: PropTypes.number.isRequired,
  index: PropTypes.number.isRequired,
  total: PropTypes.number.isRequired,
};

export default MayoristaProductInfo;
