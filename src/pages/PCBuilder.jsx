import { useScrollToTop } from '../hooks/useScrollToTop';
import { useSEO } from '../hooks/useSEO';
import { builderMetadata } from '../seo/metadata';
import ManualMode from '../components/PCBuilder/ManualMode';

const PCBuilder = () => {
  useScrollToTop();
  useSEO(builderMetadata());

  return <ManualMode />;
};

export default PCBuilder;
