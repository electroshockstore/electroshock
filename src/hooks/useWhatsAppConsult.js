import { useCallback, useState } from 'react';
import { WHATSAPP_PHONE } from '../constants/contact';
import { trackWhatsAppClick } from '../utils/analytics';
import { openExternalUrl } from '../utils/openExternalUrl';

/**
 * Flujo comun de consulta por WhatsApp: modal de punto de retiro, tracking
 * y apertura de wa.me. Cada boton aporta solo su builder de mensaje.
 *
 * @param {object} opts
 * @param {object} [opts.product] producto para tracking (opcional)
 * @param {string} [opts.eventType] tipo de evento de analytics (opcional)
 * @param {(point: object|null) => string} opts.buildMessage
 */
export const useWhatsAppConsult = ({ product, eventType, buildMessage }) => {
  const [showModal, setShowModal] = useState(false);
  const [selectedPoint, setSelectedPoint] = useState(null);

  const closeModal = useCallback(() => {
    setShowModal(false);
    setSelectedPoint(null);
  }, []);

  const sendWithPoint = useCallback(
    (point) => {
      if (product && eventType) {
        trackWhatsAppClick(product, eventType);
      }
      const whatsappUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(buildMessage(point))}`;
      openExternalUrl(whatsappUrl);
      closeModal();
    },
    [product, eventType, buildMessage, closeModal]
  );

  const handleSelectAndSend = useCallback(
    (point) => {
      setSelectedPoint(point);
      setTimeout(() => sendWithPoint(point), 300);
    },
    [sendWithPoint]
  );

  return {
    showModal,
    selectedPoint,
    openModal: useCallback(() => setShowModal(true), []),
    closeModal,
    handleSelectAndSend,
  };
};
