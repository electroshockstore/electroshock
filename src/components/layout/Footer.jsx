import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, ExternalLink, MessageCircle } from 'lucide-react';
import { useIsDesktop } from '../../hooks/useMediaQuery';
import BrandLockup from './Header/shared/BrandLockup';
import { CATALOG_CATEGORIES } from '../../constants/catalogCategories';
import { categoryPath } from '../../seo/paths';
import TextMotion from '../ui/TextMotion';
import MotionReveal from '../ui/MotionReveal';
import TechBarcode from '../Home/DesktopLanding/TechBarcode';

const YEAR = 2024;
const LOGO_WIDTH = 701;
const LOGO_HEIGHT = 597;

const LOCATIONS = [
  {
    name: 'Bingo BZ Cruce (Puerta)',
    address: 'Cruce Florencio Varela, Provincia de Buenos Aires',
    mapsUrl: 'https://maps.app.goo.gl/ivNLJMo7kHxtdUJAA',
  },
  {
    name: 'Carrefour (Patio Comidas)',
    address: 'Av. Gral. José de San Martín 554. Florencio Varela, Provincia de Buenos Aires',
    mapsUrl: 'https://maps.app.goo.gl/kXdMaP1UVaRw5x767',
  },
];

const CONTACT = [
  { icon: Clock, label: 'Horarios', value: 'Lun - Dom: 9h a 21h' },
  { icon: Phone, label: 'Ventas', value: 'WhatsApp Oficial' },
  { icon: Mail, label: 'Email', value: 'info@electroshock.com' },
];

const SERVICE_NOTES = ['Sin local', 'Retiro personal', 'Envíos a todo el país'];

const CATALOG_MAPS_URL =
  'https://www.google.com/maps/search/Florencio+Varela,+Buenos+Aires/@-34.78,-58.28,13z';

const JLSTUDIO_WHATSAPP_MESSAGE =
  'Hola, me podrían dar información acerca de sus servicios de creación web y mobile.';
const JLSTUDIO_WHATSAPP_URL = `https://wa.me/541125718382?text=${encodeURIComponent(
  JLSTUDIO_WHATSAPP_MESSAGE,
)}`;

const TICK_HEIGHTS = [14, 22, 16, 28, 20, 26, 15, 21, 18];

const TITLE_CLASS =
  "[font-family:'Anton',Impact,sans-serif] text-lg lg:text-xl font-normal uppercase leading-none tracking-wide text-white";

const SECTION_HEAD_CLASS = 'flex items-center gap-3 border-b border-white/10 pb-3';

const Footer = () => {
  const isDesktop = useIsDesktop();

  return (
    <footer
      className="relative isolate w-full overflow-hidden"
      style={{
        backgroundColor: '#1a1a1a',
        color: '#e6e6e6',
        fontFamily: "'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 z-0"
        aria-hidden="true"
        style={{
          backgroundImage:
            'repeating-linear-gradient(to bottom, rgba(255,255,255,0.035) 0 1px, transparent 1px 4px)',
          maskImage: 'radial-gradient(ellipse at 50% 30%, #000 35%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 50% 30%, #000 35%, transparent 100%)',
        }}
      />

      <div
        className="relative z-10 py-8 lg:py-10"
        style={{ marginInline: 'clamp(24px, 7.4vw, 72px)' }}
      >
        <MotionReveal
          animation="fade-in"
          duration={0.55}
          disabled={!isDesktop}
          className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-0"
        >
          <div className="flex flex-col items-start gap-5 border-white/10 lg:col-span-4 lg:border-r lg:pr-8">
            <BrandLockup size="sm" />
            <p className="max-w-md text-[15px] font-medium leading-relaxed">
              Elevando tu experiencia tecnológica con componentes de alta gama y
              asesoramiento especializado.{' '}
              <strong className="font-extrabold text-[#c8f519]">
                Expertos en hardware de alto rendimiento.
              </strong>
            </p>
            <a
              href="https://wa.me/541125718382"
              target="_blank"
              rel="noopener noreferrer"
              className="landing-btn font-black transition duration-150 hover:translate-x-[2px] hover:translate-y-[2px] active:translate-x-[5px] active:translate-y-[5px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c8f519]"
              style={{ boxShadow: '5px 5px 0 0 rgba(200,245,25,0.35)' }}
            >
              <MessageCircle className="h-4 w-4" strokeWidth={3} />
              Hablanos por WhatsApp
            </a>
            <div className="flex flex-wrap items-center gap-2" data-footer-notes>
              <span className="hero-square" aria-hidden="true" />
              {SERVICE_NOTES.map((note, index) => (
                <span key={note} className="flex items-center gap-2">
                  {index > 0 && (
                    <span
                      className="font-landing text-[11px] font-black leading-none text-white/30"
                      aria-hidden="true"
                    >
                      /
                    </span>
                  )}
                  <span className="font-landing text-[11px] font-black uppercase leading-none tracking-[0.14em] text-white/60">
                    {note}
                  </span>
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-3 lg:px-8">
            <div className={SECTION_HEAD_CLASS}>
              <span className="hero-square" aria-hidden="true" />
              <h2 className={TITLE_CLASS}>
                <TextMotion
                  variant="mark"
                  when="view"
                  style={{ '--text-mark': '#c8f519' }}
                >
                  Contacto
                </TextMotion>
              </h2>
            </div>
            <ul className="flex flex-col">
              {CONTACT.map(({ icon: Icon, label, value }) => (
                <li
                  key={label}
                  className="group flex items-center gap-4 border-b border-white/10 py-3 transition duration-150 last:border-b-0 hover:translate-x-1 hover:border-[#c8f519]/60"
                >
                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center border border-white/25 bg-white/[0.06] text-[#c8f519] transition-colors duration-150 group-hover:bg-[#c8f519] group-hover:text-[#0e0e0e]"
                    style={{ boxShadow: '3px 3px 0 0 rgba(200,245,25,0.25)' }}
                  >
                    <Icon className="h-5 w-5" strokeWidth={2.5} />
                  </span>
                  <span className="min-w-0">
                    <span className="font-landing block text-[11px] font-black uppercase tracking-[0.18em] text-white/50">
                      {label}
                    </span>
                    <span className="block truncate text-base font-extrabold tracking-tight text-white">
                      {value}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-4 border-white/10 lg:col-span-5 lg:border-l lg:pl-8">
            <div className={SECTION_HEAD_CLASS}>
              <span className="hero-square" aria-hidden="true" />
              <h2 className={TITLE_CLASS}>
                <TextMotion
                  variant="mark"
                  when="view"
                  style={{ '--text-mark': '#c8f519' }}
                >
                  Puntos de retiro
                </TextMotion>
              </h2>
              <span
                className="font-landing ml-auto border bg-[#c8f519]/10 px-2 py-0.5 text-[10px] font-black uppercase tracking-[0.14em] text-[#c8f519]"
                style={{ borderColor: 'rgba(200,245,25,0.7)' }}
              >
                02 puntos
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-3">
                {LOCATIONS.map((loc) => (
                  <a
                    key={loc.name}
                    href={loc.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative flex flex-1 flex-col justify-center gap-1.5 border border-white/15 bg-[#0e0e0e] p-4 transition duration-150 hover:-translate-y-0.5 hover:border-[#c8f519] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c8f519]"
                    style={{ boxShadow: '5px 5px 0 0 rgba(255,255,255,0.06)' }}
                  >
                    <span
                      className="flex items-center gap-2"
                      style={{ paddingRight: 24 }}
                    >
                      <span
                        className="h-2.5 w-2.5 shrink-0 bg-[#c8f519]"
                        style={{ boxShadow: '0 0 10px rgba(200,245,25,0.9)' }}
                        aria-hidden="true"
                      />
                      <span className="text-sm font-extrabold uppercase leading-tight tracking-tight text-white">
                        {loc.name}
                      </span>
                    </span>
                    <span className="pl-5 text-xs font-medium leading-snug">
                      {loc.address}
                    </span>
                    <ExternalLink
                      className="absolute right-3 top-3 h-4 w-4 text-white/40 transition-colors group-hover:text-[#c8f519]"
                      aria-hidden="true"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 h-[3px] w-full origin-left scale-x-0 bg-[#c8f519] transition-transform duration-300 group-hover:scale-x-100"
                    />
                  </a>
                ))}
              </div>

              <a
                href={CATALOG_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block overflow-hidden border border-white/25 transition duration-200 hover:-translate-y-0.5 hover:border-[#c8f519] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c8f519]"
                style={{ minHeight: 190 }}
                aria-label="Ver ubicaciones en Google Maps"
              >
                <img
                  src="/images/map_location.webp"
                  alt="Mapa de ubicaciones ElectroShock"
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  style={{ filter: 'grayscale(0.4)' }}
                />
                <span
                  className="pointer-events-none absolute inset-0"
                  style={{ backgroundImage: 'linear-gradient(to top, rgba(10,10,10,0.55), transparent)' }}
                  aria-hidden="true"
                />
                <span className="font-landing absolute left-3 top-3 flex items-center gap-1.5 border border-[#0e0e0e] bg-[#c8f519] px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.12em] text-[#0e0e0e] shadow-[3px_3px_0_0_#0e0e0e]">
                  <MapPin className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                  Ver en Maps
                </span>
              </a>
            </div>
          </div>
        </MotionReveal>

        <nav
          aria-label="Categorías del catálogo"
          className="mt-10 border-t border-white/10 pt-8"
        >
          <div className={SECTION_HEAD_CLASS}>
            <span className="hero-square" aria-hidden="true" />
            <h2 className={TITLE_CLASS}>
              <TextMotion
                variant="mark"
                when="view"
                style={{ '--text-mark': '#c8f519' }}
              >
                Catálogo
              </TextMotion>
            </h2>
            <span
              className="font-landing ml-auto border bg-[#c8f519]/10 px-2 py-0.5 text-[10px] font-black uppercase tracking-[0.14em] text-[#c8f519]"
              style={{ borderColor: 'rgba(200,245,25,0.7)' }}
            >
              {CATALOG_CATEGORIES.length} categorías
            </span>
          </div>
          <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-7">
            {CATALOG_CATEGORIES.map((category, index) => (
              <li key={category}>
                <Link
                  to={categoryPath(category)}
                  className="group font-landing flex w-full items-center gap-2 border border-white/15 bg-white/[0.03] px-2.5 py-2 text-[10px] font-bold uppercase tracking-[0.12em] no-underline transition duration-150 hover:-translate-y-px hover:border-[#c8f519] hover:bg-[#c8f519] hover:text-[#0e0e0e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c8f519]"
                >
                  <span
                    className="text-[9px] leading-none text-white/30 group-hover:text-[#0e0e0e]"
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="truncate">{category}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-10 border-t border-white/10 pt-8" data-footer-legal>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <MotionReveal
              animation="fade-in"
              duration={0.55}
              disabled={!isDesktop}
              className="flex flex-1 flex-col gap-6"
            >
              <div className="flex flex-col items-start gap-4">
                <span className="landing-pixel text-[13px] uppercase tracking-[0.06em] text-[#c8f519]">
                  ELECTROSHOCK
                  <sup className="ml-0.5 text-[7px]">®</sup>
                </span>
                <h2
                  className="font-sans font-black uppercase leading-[0.9] tracking-tighter text-white"
                  style={{ fontSize: 'clamp(1.9rem, 4.6vw, 3.6rem)' }}
                >
                  <span className="block">
                    <TextMotion when="view">TODOS LOS DERECHOS</TextMotion>
                  </span>{' '}
                  <span className="block text-[#c8f519]">
                    <TextMotion when="view" delay={80}>RESERVADOS</TextMotion>
                  </span>
                </h2>
              </div>

              <div className="flex items-end gap-4">
                <div className="flex flex-col items-center gap-1.5 bg-white px-3 pb-1.5 pt-2 text-[#0e0e0e]">
                  <TechBarcode className="h-9 w-40" />
                  <span className="font-landing text-[10px] font-black tracking-[0.22em]">
                    8 901247 {YEAR}
                  </span>
                </div>
                <span className="flex items-end gap-1 pb-1" aria-hidden="true" data-footer-ticks>
                  {TICK_HEIGHTS.map((height, index) => (
                    <span
                      key={index}
                      className="block w-px bg-white/35"
                      style={{ height }}
                    />
                  ))}
                </span>
              </div>
            </MotionReveal>

            <div className="flex flex-col items-start gap-4 lg:items-end">
              <div className="flex items-center gap-3">
                <span className="font-landing text-[11px] font-black uppercase tracking-[0.18em] text-white/40">
                  © {YEAR}
                </span>
                <span
                  className="flex shrink-0 items-center gap-2"
                  aria-hidden="true"
                  data-footer-squares
                >
                  <span className="h-3.5 w-3.5 bg-[#c8f519]" />
                  <span className="h-3.5 w-3.5 border border-white/40" />
                  <span className="h-3.5 w-3.5 border border-white/40" />
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span className="font-landing text-[10px] font-black uppercase tracking-[0.18em] text-white/45">
                  Desarrollado por
                </span>
                <a
                  href={JLSTUDIO_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col items-center gap-1 border border-white/10 bg-white/[0.03] px-3 py-2 text-center no-underline transition duration-150 hover:-translate-y-0.5 hover:border-[#c8f519] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c8f519]"
                >
                  <img
                    src="/jldevstudio.webp"
                    alt=""
                    aria-hidden="true"
                    width={LOGO_WIDTH}
                    height={LOGO_HEIGHT}
                    loading="lazy"
                    decoding="async"
                    className="pointer-events-none block h-8 w-auto select-none object-contain transition-transform duration-150 group-hover:scale-105"
                  />
                  <span className="landing-pixel whitespace-nowrap text-[10px] uppercase leading-none tracking-[0.04em] text-white">
                    JLSTUDIO
                  </span>
                  <span className="sr-only">— escribir por WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Desktop-only breathing room so the fixed chat/scroll buttons
            (bottom corners) never cover the barcode or the JLStudio credit. */}
        <div className="hidden lg:block" style={{ height: 72 }} aria-hidden="true" />
      </div>

      <span className="block h-1 w-full bg-[#c8f519]" aria-hidden="true" />
    </footer>
  );
};

export default Footer;
