import ComboEntregaSection from './ComboEntregaSection';
import FlashSaleSection from './FlashSaleSection';
import MayoristaSection from './MayoristaSection';

const DesktopBelowFold = ({ flashSale }) => (
  <>
    <ComboEntregaSection />

    {flashSale?.enabled && (
      <FlashSaleSection
        targetMs={flashSale.targetMs}
        products={flashSale.products}
        onNavigate={flashSale.onNavigate}
      />
    )}

    <MayoristaSection />
  </>
);

export default DesktopBelowFold;
