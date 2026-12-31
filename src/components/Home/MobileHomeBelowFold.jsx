import ComboEntregaSection from './DesktopLanding/ComboEntregaSection';
import EnviosSection from './DesktopLanding/EnviosSection';
import MayoristaSection from './DesktopLanding/MayoristaSection';
import { HotSaleSection } from './FlashSale';

const MobileHomeBelowFold = ({ flashSale }) => (
  <>
    {flashSale.enabled && (
      <HotSaleSection targetMs={flashSale.targetMs} durationMs={flashSale.durationMs} products={flashSale.products} />
    )}

    <ComboEntregaSection />

    <EnviosSection />

    <MayoristaSection />
  </>
);

export default MobileHomeBelowFold;
