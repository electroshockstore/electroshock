import { useState } from 'react';
import MotionReveal from '../../../ui/MotionReveal';
import EnergyRule from '../../../ui/EnergyRule';
import BrandFist from '../../BrandFist';
import TechBarcode from '../TechBarcode';
import { SHIPPING_CARRIERS as CARRIERS, SHIPPING_NOTES } from '../../../../data/shipping';
import './enviosSection.css';

const EnviosSection = () => {
  const [selected, setSelected] = useState('correo');
  const carrier = CARRIERS.find((option) => option.key === selected) ?? CARRIERS[0];

  return (
    <section className="envios-section" aria-labelledby="envios-title">
      <div className="envios-poster">
        <h2 id="envios-title" className="sr-only">{SHIPPING_NOTES.heading}</h2>

        <span aria-hidden="true" className="es-brand-pattern envios-poster__pattern" />

        <span className="envios-poster__word envios-poster__word--envios" aria-hidden="true">
          ENVÍOS
        </span>

        <div className="envios-poster__top">
          <div className="envios-poster__meta">
            <span className="hero-square" aria-hidden="true" />
            <span className="envios-poster__meta-label">Logística nacional</span>
            <EnergyRule className="envios-poster__energy min-w-0 flex-1 text-[#d7e800]" />
            <span className="landing-pixel envios-poster__meta-code">ENV·01</span>
          </div>

          <div className="envios-poster__logo">
            {CARRIERS.map((option) => {
              const active = option.key === carrier.key;
              return (
                <img
                  key={option.key}
                  className={`envios-poster__logo-img envios-poster__logo-img--${option.key}${active ? ' is-active' : ''}`}
                  src={option.logo}
                  alt={active ? `Logo de ${option.name}` : ''}
                  aria-hidden={active ? undefined : 'true'}
                  loading="lazy"
                  decoding="async"
                />
              );
            })}
          </div>

          <div className="envios-poster__choose-head">
            <span className="envios-poster__choose-label" aria-hidden="true">ELEGÍ:</span>
            <BrandFist className="envios-poster__brand" />
          </div>
          <div className="envios-poster__choose" role="group" aria-label="Elegí tu correo">
            {CARRIERS.map((option) => {
              const active = option.key === carrier.key;
              return (
                <button
                  key={option.key}
                  type="button"
                  className={`envios-poster__pill envios-poster__pill--${option.key}${active ? ' is-active' : ''}`}
                  aria-pressed={active}
                  aria-label={`Elegir ${option.name}`}
                  onClick={() => setSelected(option.key)}
                >
                  <span className="envios-poster__pill-icon" aria-hidden="true">
                    {option.icon === 'mail' ? (
                      <svg viewBox="0 0 24 24" className="envios-poster__pill-mail">
                        <rect x="2" y="5" width="20" height="14" rx="2" fill="currentColor" />
                        <path d="M3.5 7 12 13l8.5-6" fill="none" stroke="#0e0e0e" strokeWidth="2" />
                      </svg>
                    ) : (
                      '+'
                    )}
                  </span>
                  <span className="envios-poster__pill-name" aria-hidden="true">{option.name}</span>
                  <span className="envios-poster__pill-mark" aria-hidden="true">{active ? '✓' : '+'}</span>
                </button>
              );
            })}
          </div>

          <p className="envios-poster__pagos">{SHIPPING_NOTES.advancePayment}</p>
          <p className="envios-poster__min">{SHIPPING_NOTES.minimum}</p>
          <p className="envios-poster__ticker">{SHIPPING_NOTES.ticker}</p>
        </div>

        <div className="envios-poster__hero" aria-hidden="true">
          <span className="envios-poster__band" />
          <span className="envios-poster__cut" />
          <span className="envios-poster__ribbon" />
          <div className="envios-poster__fist">
            <MotionReveal
              className="envios-poster__fist-half envios-poster__fist-half--left"
              animation="slide-right"
              duration={0.5}
              style={{ '--motion-offset': 'translateX(-48px)' }}
            >
              <img src="/envios_brazo_izq.webp" alt="" loading="lazy" decoding="async" />
            </MotionReveal>
            <MotionReveal
              className="envios-poster__fist-half envios-poster__fist-half--right"
              animation="slide-left"
              duration={0.5}
              delay={0.06}
              style={{ '--motion-offset': 'translateX(48px)' }}
            >
              <img src="/envios_brazo_der.webp" alt="" loading="lazy" decoding="async" />
            </MotionReveal>
          </div>

          <span className="envios-poster__hud pointer-events-none absolute inset-0 z-10" aria-hidden="true">
            <span className="absolute left-2 top-2 h-3 w-3 border-l-2 border-t-2 border-[#d7e800]" />
            <span className="absolute right-2 top-2 h-3 w-3 border-r-2 border-t-2 border-white/40" />
            <span className="absolute bottom-2 left-2 h-3 w-3 border-b-2 border-l-2 border-white/40" />
            <span className="absolute bottom-2 right-2 h-3 w-3 border-b-2 border-r-2 border-[#d7e800]" />
          </span>
        </div>

        <div className="envios-poster__info">
          <div className="envios-poster__info-head">
            <span className="envios-poster__info-tag">CONFIGURACIÓN DE ENVÍOS</span>
            <span className="envios-poster__info-state">ACTIVO</span>
          </div>
          <dl
            key={carrier.key}
            className="envios-poster__rules motion-word"
            aria-label={`Reglas de ${carrier.name}`}
          >
            {carrier.rules.map(([label, value], index) => (
              <div key={label} className="envios-poster__rule">
                <span className="envios-poster__rule-index" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="envios-poster__rule-body">
                  <dt>{label}:</dt>
                  <dd>{value}</dd>
                </div>
                <span className="envios-poster__rule-chevron" aria-hidden="true" />
              </div>
            ))}
          </dl>
        </div>

        <div className="envios-poster__foot" aria-hidden="true">
          <TechBarcode className="envios-poster__foot-barcode h-2.5 w-9 invert opacity-75" />
          <span className="landing-pixel envios-poster__foot-code">SYS-ENV / 02</span>
          <span className="envios-poster__foot-label">Despacho nacional</span>
        </div>

        <span className="envios-poster__stripes" aria-hidden="true" />
        <span className="envios-poster__scan hero-scan" aria-hidden="true" />
      </div>
    </section>
  );
};

export default EnviosSection;