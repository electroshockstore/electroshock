import { useNavigate } from 'react-router-dom';
import BrandLockup from '../../layout/Header/shared/BrandLockup';
import ChamferedBar from '../../layout/Header/shared/ChamferedBar';
import CategoryFilter from '../../Catalog/CategoryFilter';

const LandingNav = ({ onCategoryChange }) => {
  const navigate = useNavigate();

  return (
    <header className="landing-root sticky top-0 z-50">
      <ChamferedBar chamfer={28} className="relative h-[104px]">
        <div className="relative flex h-full items-center">
          <BrandLockup onClick={() => navigate('/')} className="h-full pl-6 pr-2 hover:scale-[1.03]" />

          <span
            className="w-px shrink-0 self-stretch my-3 bg-[#9e9e9e]"
            aria-hidden="true"
          />

          <div className="flex min-w-0 flex-1 px-6">
            <div className="w-full">
              <CategoryFilter
                selectedCategory={null}
                onCategoryChange={onCategoryChange}
              />
            </div>
          </div>
        </div>
      </ChamferedBar>
    </header>
  );
};

export default LandingNav;