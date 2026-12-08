import { useNavigate, useLocation } from 'react-router-dom';

const Logo = ({ onGoHome, isMobile = false }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleClick = () => {
    if (location.pathname === '/') {
      return;
    }
    navigate('/');
    onGoHome?.();
  };

  const handleAnchorClick = (event) => {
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
    handleClick();
  };

  if (isMobile) {
    return (
      <a
        href="/"
        onClick={handleAnchorClick}
        aria-label="ElectroShock, ir al inicio"
        className="flex items-center hover:opacity-80 transition-opacity flex-shrink-0"
      >
        <img
          src="/images/brand/logotipo-320.webp"
          srcSet="/images/brand/logotipo-160.webp 160w, /images/brand/logotipo-320.webp 320w, /images/brand/logotipo-581.webp 581w"
          sizes="84px"
          alt="ElectroShock Logo"
          width="581"
          height="387"
          className="h-14 w-auto object-contain"
        />
      </a>
    );
  }

  return (
    <a
      href="/"
      onClick={handleAnchorClick}
      aria-label="ElectroShock, ir al inicio"
      className="relative flex items-center gap-4 flex-shrink-0 group"
    >
      <div className="absolute -inset-4 bg-gradient-to-r from-blue-600/20 via-purple-600/15 to-blue-600/20 blur-xl rounded-full animate-pulse" style={{ animationDuration: '6s' }} />

      <div className="relative">
        <div className="absolute inset-0 bg-blue-500/30 blur-lg rounded-full" />

        <div className="relative p-2.5 bg-gradient-to-br from-gray-900 via-gray-800 to-black rounded-2xl border border-white/20 shadow-[0_0_20px_rgba(59,130,246,0.3)]">
          <img
            src="/images/brand/logotipo-320.webp"
            srcSet="/images/brand/logotipo-160.webp 160w, /images/brand/logotipo-320.webp 320w, /images/brand/logotipo-581.webp 581w"
            sizes="60px"
            alt="ElectroShock Logo"
            width="581"
            height="387"
            className="h-10 w-auto object-contain relative z-10 filter drop-shadow-[0_0_12px_rgba(59,130,246,0.8)]"
          />
        </div>
      </div>

      <div className="relative z-10 flex flex-col items-start">
        <span className="text-5xl font-black tracking-tighter bg-gradient-to-r from-white via-blue-200 to-white bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
          Shock Store
        </span>
        <div className="flex items-center gap-2">
          <div className="h-[3px] w-10 bg-gradient-to-r from-blue-400 to-transparent rounded-full shadow-[0_0_8px_rgba(59,130,246,0.6)]" />
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-400 drop-shadow-[0_0_5px_rgba(96,165,250,0.5)]">
            Catálogo
          </span>
        </div>
      </div>
    </a>
  );
};

export default Logo;
