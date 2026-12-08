import ComboEntregaSection from './DesktopLanding/ComboEntregaSection';
import MayoristaSection from './DesktopLanding/MayoristaSection';
import { HotSaleSection } from './FlashSale';

const MobileHomeBelowFold = ({ flashSale }) => (
  <>
    {flashSale.enabled && (
      <div className="relative">
        <div className="landing-grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
        <HotSaleSection targetMs={flashSale.targetMs} products={flashSale.products} />
      </div>
    )}

    <div className="relative">
      <div className="landing-grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <ComboEntregaSection />
    </div>

    <div className="relative">
      <div className="landing-grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <MayoristaSection />
    </div>
  </>
);

export default MobileHomeBelowFold;
