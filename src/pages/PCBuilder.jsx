import { useScrollToTop } from '../hooks/useScrollToTop';
import { useSEO } from '../hooks/useSEO';
import { builderMetadata } from '../seo/metadata';
import { PCBuilderProvider } from '../context/PCBuilderContext';
import ManualMode from '../components/PCBuilder/ManualMode';

const PCBuilder = () => {
  useScrollToTop();
  useSEO(builderMetadata());

  return (
    <PCBuilderProvider>
      <ManualMode />
    </PCBuilderProvider>
  );
};

export default PCBuilder;
