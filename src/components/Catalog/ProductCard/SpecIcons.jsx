import { memo } from 'react';

const DDR_LOGOS = {
  DDR5: '/images/ram/ddr5_logo.webp',
  DDR4: '/images/ram/ddr4_logo.webp'
};

const CERT_LOGOS = {
  '80_PLUS_GOLD': '/images/fuentes/80_plusgold.webp',
  '80_PLUS_BRONZE': '/images/fuentes/80_plusbz.webp'
};

const LOGO_CLASS = 'product-card-spec-icon w-auto object-contain select-none';

const SpecIcons = memo(({ hasRGB = false, certType, ddrType }) => {
  const ddrLogo = DDR_LOGOS[ddrType];
  const certLogo = CERT_LOGOS[certType];

  if (!hasRGB && !ddrLogo && !certLogo) return null;

  return (
    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
      {ddrLogo && (
        <img src={ddrLogo} alt={ddrType} className={LOGO_CLASS} loading="lazy" decoding="async" />
      )}

      {certLogo && (
        <img
          src={certLogo}
          alt={certType.replace(/_/g, ' ')}
          className={LOGO_CLASS}
          loading="lazy"
          decoding="async"
        />
      )}

      {hasRGB && (
        <img src="/images/rgb.webp" alt="RGB" className={LOGO_CLASS} loading="lazy" decoding="async" />
      )}
    </div>
  );
});

SpecIcons.displayName = 'SpecIcons';
export default SpecIcons;
