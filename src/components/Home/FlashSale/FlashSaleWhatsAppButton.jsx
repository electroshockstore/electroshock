import { memo, useCallback, useState } from 'react';
import PropTypes from 'prop-types';
import { trackWhatsAppClick } from '../../../utils/analytics';
import PickupPointModal from '../../ui/PickupPointModal';
import CTAPill from '../../ui/CTAPill';
import WhatsAppIcon from '../../ui/WhatsAppIcon';
import { formatPrice } from '../../../utils/formatPrice';
import { getPackPricing } from '../../../utils/packPricing';

/**
 * Botón de WhatsApp para ofertas relámpago y packs mayoristas.
 * Incluye mensaje personalizado con descuento, cantidad y urgencia.
 */
const FlashSaleWhatsAppButton = ({
  product,
  discountPercentage,
  packSize = 1,
  fixedDiscount = null,
  label = 'Lo Quiero',
}) => {
  const [showModal, setShowModal] = useState(false);
  const [selectedPoint, setSelectedPoint] = useState(null);

  const sendWhatsAppMessage = useCallback((point) => {
    if (product) {
      trackWhatsAppClick(product, packSize > 1 ? 'mayorista' : 'flash_sale');
    }

    const phoneNumber = '5491125718382';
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

    // Construir mensaje específico para oferta relámpago o pack mayorista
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
      message += `Descuento: ${discountPercentage}% OFF\n`;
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

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');

    // Limpiar estado
    setShowModal(false);
    setSelectedPoint(null);
  }, [product, discountPercentage, packSize, fixedDiscount]);

  const handleOpenModal = () => {
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedPoint(null);
  };

  const handleSelectAndSend = (point) => {
    setSelectedPoint(point);
    // Pequeño delay para mostrar la selección antes de enviar
    setTimeout(() => {
      sendWhatsAppMessage(point);
    }, 300);
  };

  return (
    <>
      <CTAPill
        variant="green"
        size="sm"
        label={label}
        prefix={<WhatsAppIcon className="h-5 w-5 shrink-0" />}
        onClick={handleOpenModal}
        className="w-full font-sans text-[11px] font-black uppercase tracking-widest hover:brightness-110"
        style={{
          WebkitTapHighlightColor: 'transparent',
          cursor: 'pointer'
        }}
      />

      {/* Modal de selección de punto de retiro */}
      <PickupPointModal
        isOpen={showModal}
        onClose={handleCloseModal}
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
};

export default memo(FlashSaleWhatsAppButton);
