import { Cpu, Tag, ExternalLink, MapPin, Banknote, MessageCircle } from 'lucide-react';
import WhatsAppButton from '../../ui/WhatsAppButton';
import ShareButton from '../../ui/ShareButton';
import TextMotion from '../../ui/TextMotion';
import { formatPriceNumber } from '../../../utils/formatPrice';

const ProductInfoCard = ({
  name,
  brand,
  model,
  description,
  price,
  product,
  ctasRef
}) => {
  return (
    <div className="pic-root">
      <div className="pic-badges">
        <span className="pic-badge-brand">
          <Cpu style={{ width: 10, height: 10 }} />
          {brand}
        </span>
        <span className="pic-badge-model">
          <Tag style={{ width: 10, height: 10 }} />
          {model}
        </span>
        {product.manufacturerUrl && (
          <a
            href={product.manufacturerUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Web oficial"
            className="pic-badge-url"
          >
            Web<span className="hidden sm:inline"> oficial</span>
            <ExternalLink style={{ width: 10, height: 10 }} aria-hidden="true" />
          </a>
        )}
      </div>

      <div className="pic-title-zone">
        <h1 className="pic-title"><TextMotion key={name}>{name}</TextMotion></h1>
      </div>

      <div className="pic-desc-zone">
        <p className="pic-desc">{description}</p>
      </div>

      <div className="pic-price-zone">
        <div>
          <div className="pic-price-label">Precio</div>
          <div className="pic-price-value">
            <span className="pic-price-currency">$</span>
            <span className="pic-price-number">{formatPriceNumber(price)}</span>
          </div>
        </div>
        <div className="flex flex-col items-center gap-1.5">
          <div className="pic-stock-dot" />
          <span className="pic-stock-label">Stock</span>
        </div>
      </div>

      <div className="pic-ctas" ref={ctasRef}>
        <ShareButton productName={name} product={product} />
        <WhatsAppButton productName={name} product={product} />
      </div>

      <div className="pic-trust" aria-label="Información de compra">
        <div className="pic-trust-item">
          <MapPin className="pic-trust-icon" strokeWidth={2.25} aria-hidden="true" />
          <span>Puntos Retiro</span>
        </div>
        <div className="pic-trust-item">
          <Banknote className="pic-trust-icon" strokeWidth={2.25} aria-hidden="true" />
          <span>Efectivo o transferencia</span>
        </div>
        <div className="pic-trust-item">
          <MessageCircle className="pic-trust-icon" strokeWidth={2.25} aria-hidden="true" />
          <span>WhatsApp</span>
        </div>
      </div>
    </div>
  );
};

export default ProductInfoCard;
