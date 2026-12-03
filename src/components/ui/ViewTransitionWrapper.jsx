import { useViewTransition } from '../../hooks/useViewTransition';

export const ViewTransitionWrapper = ({ children, onUpdate }) => {
  const { startTransition } = useViewTransition();

  const handleUpdate = (...args) => {
    startTransition(() => {
      onUpdate?.(...args);
    });
  };

  return children({ handleUpdate });
};

export const withViewTransition = (Component) => {
  const WrappedComponent = (props) => {
    const { startTransition } = useViewTransition();
    return <Component {...props} startTransition={startTransition} />;
  };
  WrappedComponent.displayName = `withViewTransition(${Component.displayName || Component.name || 'Component'})`;
  return WrappedComponent;
};

export default ViewTransitionWrapper;
