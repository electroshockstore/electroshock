import { memo, useCallback } from 'react';
import PropTypes from 'prop-types';
import { ArrowUpRight } from 'lucide-react';
import { useWhatsAppConsult } from '../../../hooks/useWhatsAppConsult';
import PickupPointModal from '../../ui/PickupPointModal';
import CTAPill from '../../ui/CTAPill';
import WhatsAppIcon from '../../ui/WhatsAppIcon';
import { formatPrice } from '../../../utils/formatPrice';
import { getPackPricing } from '../../../utils/packPricing';

const FlashSaleWhatsAppButton = ({
  product,
  discountPercentage,
  packSize = 1,
  fixedDiscount = null,
  label = 'Lo Quiero',
  discreet = false,
  darkPill = false,
}) => {
  const buildMessage = useCallback(
    (point) => {
      const {
        unitOriginal,
        unitDiscounted,
        originalPrice,
        discountedPrice,
        savings,
      } = getPackPricing({
        price: product.price,
        discountPercentage,
        fixedDiscount,
        packSize,
      });

      const isPack = packSize > 1;

      let message = isPack ? `📦 PACK MAYORISTA x${packSize} 📦\n\n` : `🔥 OFERTA RELAMPAGO 🔥\n\n`;
      message += isPack
        ? `Hola! Quiero aprovechar el pack mayorista:\n\n`
        : `Hola! Quiero aprovechar esta oferta relampago:\n\n`;
      message += `Producto: ${product.name}\n`;

      if (isPack) {
        message += `Cantidad: ${packSize} unidades iguales\n`;
        message += `Descuento: ${formatPrice(fixedDiscount)} por unidad\n`;
        message += `Precio unitario original: ${formatPrice(unitOriginal)}\n`;
        message += `Precio unitario con descuento: ${formatPrice(unitDiscounted)}\n`;
      } else {
        message += `Descuento: ${fixedDiscount != null ? formatPrice(fixedDiscount) : `${discountPercentage}% OFF`}\n`;
        message += `Precio original: ${formatPrice(originalPrice)}\n`;
      }

      message += `Precio ${isPack ? 'del pack' : 'oferta'}: ${formatPrice(discountedPrice)}\n`;
      message += `Ahorro: ${formatPrice(savings)}\n`;

      if (point) {
        message += `\nPunto de retiro seleccionado:\n`;
        message += `${point.name} - ${point.address}\n`;
      }

      message += isPack
        ? `\nQuiero reservar este pack antes de que termine la promoción!`
        : `\nQuiero reservar este producto antes de que termine la oferta!`;

      return message;
    },
    [product, discountPercentage, packSize, fixedDiscount]
  );

  const { showModal, selectedPoint, openModal, closeModal, handleSelectAndSend } =
    useWhatsAppConsult({
      product,
      eventType: packSize > 1 ? 'mayorista' : 'flash_sale',
      buildMessage,
    });

  return (
    <>
      {darkPill ? (
        <button
          type="button"
          onClick={openModal}
          className="group inline-flex items-center gap-2.5 rounded-full bg-[#0e0e0e] px-5 py-3 font-landing text-[13px] font-black uppercase tracking-[0.06em] text-white shadow-[0_12px_28px_rgba(14,14,14,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#262626] hover:shadow-[0_16px_32px_rgba(14,14,14,0.4)]"
          style={{ WebkitTapHighlightColor: 'transparent', cursor: 'pointer' }}
        >
          <WhatsAppIcon className="h-5 w-5 shrink-0 text-[#c8f519]" />
          {label}
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={2.5} aria-hidden="true" />
        </button>
      ) : discreet ? (
        <button
          type="button"
          onClick={openModal}
          className="group flex items-center gap-2 border-b-2 border-[#0e0e0e]/70 pb-1 font-landing text-[13px] font-black uppercase tracking-[0.06em] text-[#0e0e0e] transition-colors hover:border-[#65a30d] hover:text-[#3f6212]"
          style={{ WebkitTapHighlightColor: 'transparent', cursor: 'pointer' }}
        >
          <WhatsAppIcon className="h-4 w-4 shrink-0" />
          {label}
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={2.5} aria-hidden="true" />
        </button>
      ) : (
        <CTAPill
          variant="green"
          size="sm"
          label={label}
          prefix={<WhatsAppIcon className="h-5 w-5 shrink-0" />}
          onClick={openModal}
          className="w-full font-sans text-[11px] font-black uppercase tracking-widest shadow-[0_10px_28px_rgba(34,197,94,0.45)] hover:brightness-110"
          style={{
            WebkitTapHighlightColor: 'transparent',
            cursor: 'pointer'
          }}
        />
      )}

      <PickupPointModal
        isOpen={showModal}
        onClose={closeModal}
        onSelectPoint={handleSelectAndSend}
        selectedPoint={selectedPoint}
        subtitle={product?.name}
      />
    </>
  );
};

FlashSaleWhatsAppButton.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
  }).isRequired,
  discountPercentage: PropTypes.number.isRequired,
  packSize: PropTypes.number,
  fixedDiscount: PropTypes.number,
  label: PropTypes.string,
  discreet: PropTypes.bool,
  darkPill: PropTypes.bool,
};

export default memo(FlashSaleWhatsAppButton);
