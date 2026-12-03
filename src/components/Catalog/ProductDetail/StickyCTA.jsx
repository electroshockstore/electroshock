import { useEffect, useRef, useState } from 'react';
import { Share2 } from 'lucide-react';
import CTAPill from '../../ui/CTAPill';
import WhatsAppIcon from '../../ui/WhatsAppIcon';
import { formatPriceNumber } from '../../../utils/formatPrice';
import { trackWhatsAppClick, trackShareProduct } from '../../../utils/analytics';

import { openExternalUrl } from '../../../utils/openExternalUrl';
import { WHATSAPP_PHONE } from '../../../constants/contact';

const StickyCTA = ({ product, productName, price, triggerRef }) => {
  const [visible, setVisible] = useState(false);
  const barRef = useRef(null);

  useEffect(() => {
    const el = triggerRef?.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(!entry.isIntersecting && entry.boundingClientRect.bottom <= 0);
      },
      { threshold: 0 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [triggerRef]);

  useEffect(() => {
    const root = document.documentElement;
    if (visible) root.classList.add('has-sticky-cta');
    else root.classList.remove('has-sticky-cta');
    return () => root.classList.remove('has-sticky-cta');
  }, [visible]);

  const handleWhatsApp = () => {
    if (product) trackWhatsAppClick(product, 'sticky');
    const priceText = product?.price ? `$${product.price.toLocaleString('es-AR')}` : '';
    const message =
      `Hola! Vi este producto en su catalogo web:\n\n` +
      `Producto: ${productName}\n` +
      `Precio: ${priceText}\n\n` +
      `Necesitaria mas informacion. Podrian ayudarme?`;
    openExternalUrl(
      `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`
    );
  };

  const handleShare = async () => {
    if (typeof window === 'undefined') return;
    const url = window.location.href;
    const title = productName || 'Producto';
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        trackShareProduct(product, 'native');
        return;
      } catch {
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      trackShareProduct(product, 'clipboard');
    } catch {
    }
  };

  const formattedPrice =
    price != null ? `$ ${formatPriceNumber(price)}` : 'Consultar';

  return (
    <div
      ref={barRef}
      className="sticky-cta lg:hidden"
      data-visible={visible ? 'true' : 'false'}
      aria-hidden={!visible}
    >
      <div className="sticky-cta-inner">
        <div className="sticky-cta-price">
          <span className="sticky-cta-label">Precio</span>
          <span className="sticky-cta-amount tnum">{formattedPrice}</span>
        </div>

        <div className="sticky-cta-actions">
          <button
            type="button"
            onClick={handleShare}
            className="sticky-cta-icon-btn"
            aria-label="Compartir producto"
          >
            <Share2 className="h-5 w-5" strokeWidth={2.5} />
          </button>

          <CTAPill
            variant="green"
            size="sm"
            label="Consultar"
            prefix={<WhatsAppIcon className="h-4 w-4 shrink-0" />}
            onClick={handleWhatsApp}
            ariaLabel="Consultar por WhatsApp"
          />
        </div>
      </div>
    </div>
  );
};

export default StickyCTA;
