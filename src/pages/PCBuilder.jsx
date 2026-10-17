import { useScrollToTop } from '../hooks/useScrollToTop';
import ManualMode from '../components/PCBuilder/ManualMode';

// AppShell (layouts/AppShell.jsx) provee Header + navegación global.
const PCBuilder = () => {
  useScrollToTop();

  return <ManualMode />;
};

export default PCBuilder;
