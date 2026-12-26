import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { formatPrice } from '../../../utils/formatPrice';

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
  return (
    <>
      <p className="mayorista-product-count" aria-label={`Producto ${index + 1} de ${total}`}>
        {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
      </p>
      {item.brand && <p className="mayorista-product-brand">{item.brand}</p>}
      <h3 className="mayorista-product-title">
        {item.detailPath ? <Link to={item.detailPath} title={item.fullName}>{item.name}</Link> : item.name}
      </h3>
      {item.model && <p className="mayorista-model">{item.model}</p>}

      <dl className="mayorista-product-stats">
        {stats.map(([label, value]) => (
          <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
        ))}
      </dl>
      <div className="mayorista-product-price-row">
        <span className="mayorista-product-price">{item.priceCurrent}</span>
        {item.priceOriginal && <del className="mayorista-original-price">{item.priceOriginal}</del>}
      </div>
      <div className="mayorista-product-actions">
        {item.unitPrice && <p className="mayorista-unit-price">{item.unitPrice} por unidad</p>}
        <div className="mayorista-cta">{item.cta}</div>
      </div>
    </>
  );
};

MayoristaProductInfo.propTypes = {
  item: PropTypes.shape({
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
