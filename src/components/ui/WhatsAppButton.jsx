import { memo, useCallback } from 'react';
import { useWhatsAppConsult } from '../../hooks/useWhatsAppConsult';
import PickupPointModal from './PickupPointModal';
import CTAPill from './CTAPill';
import WhatsAppIcon from './WhatsAppIcon';

const WhatsAppButton = ({ productName, product, className = '' }) => {
  const buildMessage = useCallback(
    (point) => {
      const price = product?.price ? `$${product.price.toLocaleString('es-AR')}` : '';

      let message = `Hola! Vi este producto en su catalogo web:\n\n`;
      message += `Producto: ${productName}\n`;
      message += `Precio: ${price}\n`;

      if (point) {
        message += `\nPunto de retiro seleccionado:\n`;
        message += `${point.name} - ${point.address}\n`;
      }

      message += `\nNecesitaria mas informacion. Podrian ayudarme?`;
      return message;
    },
    [product, productName]
  );

  const { showModal, selectedPoint, openModal, closeModal, handleSelectAndSend } =
    useWhatsAppConsult({ product, eventType: 'consult', buildMessage });

  return (
    <>
      <CTAPill
        variant="green"
        caption="Consultar por WhatsApp"
        label="Más información"
        prefix={<WhatsAppIcon className="h-5 w-5 shrink-0 sm:h-6 sm:w-6" />}
        onClick={openModal}
        className={className}
        style={{ WebkitTapHighlightColor: 'transparent', cursor: 'pointer' }}
      />

      <PickupPointModal
        isOpen={showModal}
        onClose={closeModal}
        onSelectPoint={handleSelectAndSend}
        selectedPoint={selectedPoint}
        subtitle={productName}
      />
    </>
  );
};

export default memo(WhatsAppButton);
