import { useViewTransition } from '../../hooks/useViewTransition';

/**
 * Wrapper para aplicar View Transitions a cambios de estado
 * Útil para filtros, modales, y otros cambios de UI
 */
export const ViewTransitionWrapper = ({ children, onUpdate }) => {
  const { startTransition } = useViewTransition();

  const handleUpdate = (...args) => {
    startTransition(() => {
      onUpdate?.(...args);
    });
  };

  return children({ handleUpdate });
};

/**
 * HOC para agregar View Transitions a cualquier componente
 */
export const withViewTransition = (Component) => {
  const WrappedComponent = (props) => {
    const { startTransition } = useViewTransition();
    return <Component {...props} startTransition={startTransition} />;
  };
  WrappedComponent.displayName = `withViewTransition(${Component.displayName || Component.name || 'Component'})`;
  return WrappedComponent;
};

export default ViewTransitionWrapper;
