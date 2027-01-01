import { useNavigate } from 'react-router-dom';
import { ChevronRight, Wrench } from 'lucide-react';

import MotionReveal from '../../../ui/MotionReveal';
import TextMotion from '../../../ui/TextMotion';
import BrandFist from '../../BrandFist';
import './mobileConfigurador.css';

const RULER_MARKS = Array.from({ length: 22 }, (_, index) => index * 5);
const ANGLE_TICKS = Array.from({ length: 7 }, (_, index) => index * 15);
const MAT_RINGS = [6, 12, 18, 24, 30, 36, 42];

const MobileConfiguradorCard = () => {
  const navigate = useNavigate();

  return (
    <article data-configurador-mobile className="mc-mat">
      <div className="relative z-10 flex items-stretch justify-between border-b-[3px] border-[#0e0e0e] bg-[#0e0e0e]">
        <span className="font-landing inline-flex items-center gap-1.5 bg-[#c8f519] px-3 py-2 text-[clamp(9px,2.7vw,11px)] font-black uppercase tracking-[0.1em] text-[#0e0e0e]">
          <Wrench className="h-3.5 w-3.5 shrink-0" strokeWidth={3} />
          Elegí tus componentes
        </span>

        <span className="font-landing inline-flex items-center whitespace-nowrap px-3 text-[clamp(9px,2.7vw,11px)] font-black uppercase tracking-[0.16em] text-[#c8f519]">
          PC BUILD / 01
        </span>
      </div>

      <div className="mc-mat__stage">
        <svg className="mc-mat__mat" aria-hidden="true" focusable="false">
          <defs>
            <pattern id="mc-mat-grid" width="11" height="11" patternUnits="userSpaceOnUse">
              <path d="M0.5 0V11M0 0.5H11" fill="none" stroke="rgba(196,232,210,0.13)" strokeWidth="1" />
            </pattern>
            <pattern id="mc-mat-grid-major" width="55" height="55" patternUnits="userSpaceOnUse">
              <path d="M0.5 0V55M0 0.5H55" fill="none" stroke="rgba(206,238,219,0.32)" strokeWidth="1" />
            </pattern>
            <pattern id="mc-mat-ticks-minor" width="11" height="15" patternUnits="userSpaceOnUse">
              <path d="M0.5 0V4" stroke="rgba(220,240,228,0.26)" strokeWidth="1" />
            </pattern>
            <pattern id="mc-mat-ticks-major" width="55" height="15" patternUnits="userSpaceOnUse">
              <path d="M0.5 0V7" stroke="rgba(220,240,228,0.5)" strokeWidth="1" />
            </pattern>
            <pattern id="mc-mat-stripes" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
              <rect width="5" height="12" fill="rgba(140,220,150,0.3)" />
            </pattern>
            <pattern id="mc-mat-dots" width="8" height="8" patternUnits="userSpaceOnUse">
              <circle cx="4" cy="4" r="1.5" fill="rgba(140,220,150,0.4)" />
            </pattern>
          </defs>

          <rect width="100%" height="100%" fill="url(#mc-mat-grid)" />
          <rect width="100%" height="100%" fill="url(#mc-mat-grid-major)" />

          <g fill="none" stroke="rgba(206,238,219,0.16)" strokeWidth="1">
            {MAT_RINGS.map((radius) => (
              <circle key={radius} cx="50%" cy="46%" r={`${radius}%`} />
            ))}
          </g>

          <rect x="0" y="93%" width="34%" height="7%" fill="url(#mc-mat-stripes)" />

          <rect width="100%" height="15" fill="url(#mc-mat-ticks-minor)" />
          <rect width="100%" height="15" fill="url(#mc-mat-ticks-major)" />
          <g fill="rgba(220,240,228,0.62)" fontFamily="'Roboto Mono', monospace" fontSize="7" fontWeight="700">
            {RULER_MARKS.map((mark, index) => (
              <text key={mark} x={5 + index * 55} y={14}>{mark}</text>
            ))}
          </g>
        </svg>

        <svg className="mc-mat__angle" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
          <g fill="none" stroke="currentColor" strokeWidth="0.8">
            <path d="M96 100 A96 96 0 0 0 0 4" />
            <path d="M72 100 A72 72 0 0 0 0 28" opacity="0.65" />
            <line x1="0" y1="100" x2="67.9" y2="32.1" opacity="0.5" strokeDasharray="2 3" />
            {ANGLE_TICKS.map((deg) => {
              const rad = (deg * Math.PI) / 180;
              const cos = Math.cos(rad);
              const sin = Math.sin(rad);
              return (
                <line
                  key={deg}
                  x1={cos * 82}
                  y1={100 - sin * 82}
                  x2={cos * 96}
                  y2={100 - sin * 96}
                />
              );
            })}
          </g>
        </svg>

        <span aria-hidden="true" className="es-brand-pattern mc-mat__pattern" />

        <div className="mc-mat__copy">
          <MotionReveal className="mc-mat__meta" animation="fade-in" duration={0.5}>
            <span className="mc-mat__chip">Configurador</span>
            <span className="mc-mat__stripes" aria-hidden="true" />
          </MotionReveal>

          <h3 className="mc-mat__title">
            <span className="mc-mat__title-row">
              <TextMotion when="view">Armá tu</TextMotion>
              <BrandFist className="mc-mat__title-mark" />
            </span>
            <TextMotion when="view" variant="words" delay={70} className="mc-mat__title-accent">
              Combo ideal
            </TextMotion>
          </h3>

          <div className="mc-mat__art">
            <span className="mc-mat__glow" aria-hidden="true" />

            <svg className="mc-mat__mat" aria-hidden="true" focusable="false">
              <rect x="2%" y="22%" width="24%" height="20%" fill="url(#mc-mat-stripes)" />
              <rect x="72%" y="58%" width="26%" height="34%" fill="url(#mc-mat-dots)" />
              <g stroke="rgba(200,245,25,0.85)" strokeWidth="2" strokeLinecap="round">
                <line x1="8%" y1="50%" x2="13%" y2="47%" />
                <line x1="9%" y1="57%" x2="15%" y2="57%" />
                <line x1="8%" y1="64%" x2="13%" y2="67%" />
              </g>
            </svg>

            <img
              src="/pc_build.webp"
              alt="Armá tu combo ideal"
              loading="lazy"
              decoding="async"
              width="699"
              height="988"
              draggable={false}
              className="mc-mat__collage"
            />
          </div>

          <MotionReveal className="mc-mat__body" animation="slide-up" duration={0.6} delay={0.08}>
            <p className="mc-mat__lead">
              Seleccioná cada pieza por tu cuenta.{' '}
              <span className="mc-mat__lead-hl">
                Te avisamos si algún componente no es compatible.
              </span>
            </p>

            <div className="mc-mat__tags">
              <span className="mc-mat__tag">Pieza por pieza</span>
              <span className="mc-mat__tag mc-mat__tag--lime">Compatibilidad</span>
            </div>
          </MotionReveal>

          <MotionReveal animation="slide-up" duration={0.6} delay={0.14}>
            <button
              type="button"
              onClick={() => navigate('/armatupc')}
              className="
                font-landing group/cta relative z-10 flex w-full touch-manipulation items-center justify-between gap-2
                rounded-full border-[3px] border-[#0e0e0e] bg-[#c8f519] px-5 py-3
                text-[clamp(11px,3.4vw,13px)] font-black uppercase tracking-[0.1em] text-[#0e0e0e]
                shadow-[5px_5px_0_0_#0e0e0e]
                transition-[background-color,transform,box-shadow] duration-150
                active:translate-x-[3px] active:translate-y-[3px] active:bg-[#b6e000] active:shadow-none
              "
            >
              <span className="flex items-center gap-2 whitespace-nowrap">
                <Wrench className="h-4 w-4 shrink-0" strokeWidth={3} />
                Empezar a elegir
              </span>
              <ChevronRight
                className="h-4 w-4 shrink-0 transition-transform duration-200 group-active/cta:translate-x-0.5"
                strokeWidth={3}
              />
            </button>
          </MotionReveal>
        </div>
      </div>
    </article>
  );
};

export default MobileConfiguradorCard;
