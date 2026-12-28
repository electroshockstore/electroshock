import ComboEntregaSection from './DesktopLanding/ComboEntregaSection';
import MayoristaSection from './DesktopLanding/MayoristaSection';
import { HotSaleSection } from './FlashSale';

const MobileHomeBelowFold = ({ flashSale }) => (
  <>
    {flashSale.enabled && (
      <HotSaleSection targetMs={flashSale.targetMs} durationMs={flashSale.durationMs} products={flashSale.products} />
    )}

    <ComboEntregaSection />

    <MayoristaSection />
  </>
);

export default MobileHomeBelowFold;
