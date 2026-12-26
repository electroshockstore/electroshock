import ComboEntregaSection from './DesktopLanding/ComboEntregaSection';
import MayoristaSection from './DesktopLanding/MayoristaSection';
import { HotSaleSection } from './FlashSale';

const MobileHomeBelowFold = ({ flashSale }) => (
  <>
    {flashSale.enabled && (
      <div className="relative">
        <HotSaleSection targetMs={flashSale.targetMs} durationMs={flashSale.durationMs} products={flashSale.products} />
      </div>
    )}

    <div className="relative">
      <ComboEntregaSection />
    </div>

    <div className="relative">
      <MayoristaSection />
    </div>
  </>
);

export default MobileHomeBelowFold;
