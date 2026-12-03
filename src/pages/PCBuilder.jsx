import { useScrollToTop } from '../hooks/useScrollToTop';
import ManualMode from '../components/PCBuilder/ManualMode';

const PCBuilder = () => {
  useScrollToTop();

  return <ManualMode />;
};

export default PCBuilder;
