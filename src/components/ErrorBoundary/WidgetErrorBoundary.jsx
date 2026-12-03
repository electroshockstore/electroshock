import ErrorBoundary from './ErrorBoundary';

const WidgetErrorBoundary = ({ name = 'Widget', children, onError }) => (
  <ErrorBoundary
    name={name}
    onError={onError}
    fallback={() => null}
  >
    {children}
  </ErrorBoundary>
);

export default WidgetErrorBoundary;
