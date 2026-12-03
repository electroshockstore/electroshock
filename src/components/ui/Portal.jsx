import { createPortal } from 'react-dom';

const Portal = ({ children }) => {
  const portalRoot = document.getElementById('portal-root');
  
  if (!portalRoot) {
    console.error('[Portal] ❌ portal-root NO ENCONTRADO en el DOM');
    return null;
  }

  return createPortal(children, portalRoot);
};

export default Portal;
