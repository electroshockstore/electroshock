const SIZES = {
  sm: {
    electro: 'text-[14px]',
    shock: 'text-[17px] -mt-0.5',
    mark: 'h-[52px]',
    overlap: '-ml-8',
  },
  md: {
    electro: 'text-[18px] lg:text-[20px] xl:text-[22px]',
    shock: 'text-[23px] lg:text-[26px] xl:text-[29px] -mt-1',
    mark: 'h-[82px] lg:h-[94px]',
    overlap: '-ml-12',
  },
  lg: {
    electro: 'text-[40px] xl:text-[56px]',
    shock: 'text-[52px] xl:text-[70px] -mt-2',
    mark: 'h-[130px] xl:h-[180px]',
    overlap: '-ml-16 xl:-ml-20',
  },
};

const BrandLockup = ({
  onClick,
  size = 'md',
  className = '',
  label = 'ElectroShock — inicio',
}) => {
  const s = SIZES[size] || SIZES.md;
  const Tag = onClick ? 'a' : 'span';

  const handleClick = onClick
    ? (event) => {
        if (
          event.defaultPrevented ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey
        ) {
          return;
        }
        event.preventDefault();
        onClick();
      }
    : undefined;

  return (
    <Tag
      href={onClick ? '/' : undefined}
      onClick={handleClick}
      className={`group flex shrink-0 select-none items-center transition-transform duration-300 focus:outline-none ${className}`}
      aria-label={label}
    >
      <span className="relative flex items-center">
        <span className="relative z-10 flex -skew-x-12 flex-col items-start leading-none">
          <span
            className={`font-sans font-black tracking-tight text-white ${s.electro} [text-shadow:0_0_8px_rgba(0,180,255,0.8),1px_1px_0_#000,-1px_-1px_0_#000,1px_-1px_0_#000,-1px_1px_0_#000]`}
          >
            ELECTRO
          </span>

          <span
            className={`font-sans font-black tracking-tighter text-[#ffd700] ${s.shock} [text-shadow:2px_2px_0_#000,-1px_-1px_0_#000,1px_-1px_0_#000,-1px_1px_0_#000,0_0_12px_rgba(255,200,0,0.6)]`}
          >
            SHOCK
          </span>
        </span>

        <span className={`pointer-events-none relative z-20 shrink-0 ${s.overlap}`}>
          <img
            src="/images/brand/logotipo-320.webp"
            srcSet="/images/brand/logotipo-160.webp 160w, /images/brand/logotipo-320.webp 320w, /images/brand/logotipo-581.webp 581w"
            sizes="(max-width: 640px) 78px, 141px"
            alt=""
            aria-hidden="true"
            draggable={false}
            width="581"
            height="387"
            className={`${s.mark} w-auto transition-transform duration-300 ease-out group-hover:scale-110 drop-shadow-[0_0_10px_rgba(255,200,0,0.5)]`}
          />
        </span>
      </span>
    </Tag>
  );
};

export default BrandLockup;
