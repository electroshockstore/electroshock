import { useState } from 'react';
import MotionReveal from '../../../ui/MotionReveal';
import './enviosSection.css';

const CARRIERS = [
  {
    key: 'correo',
    name: 'Correo Argentino',
    banner: '/banner_co_arg.webp',
    rules: [
      ['Tiempo de entrega', '3 a 6 días (según origen y destino)'],
      ['Encomienda', 'Correo Clásica'],
      ['Peso máximo', '25 kg'],
      ['Entrega', 'En domicilio'],
      ['Trazabilidad', 'Track & Trace'],
      ['Precio', 'Los verificás según peso en la web'],
    ],
  },
  {
    key: 'andreani',
    name: 'Andreani',
    banner: '/banner_andreani.webp',
    rules: [
      ['Tiempo de entrega', 'Depende del método seleccionado'],
      ['Encomienda', 'Clásica, caja Andreani, bolsa Andreani'],
      ['Peso máximo', '35 kg'],
      ['Entrega', 'A sucursal, a domicilio, llega hoy, Acelerador oro 12'],
      ['Trazabilidad', 'Track & Trace'],
      ['Precio', 'Cotización al momento o en la web'],
    ],
  },
];

const EnviosSection = () => {
  const [selected, setSelected] = useState('andreani');
  const carrier = CARRIERS.find((option) => option.key === selected) ?? CARRIERS[1];

  return (
    <section className="envios-section" aria-labelledby="envios-title">
      <div className="envios-poster">
        <h2 id="envios-title" className="sr-only">Envíos a todo el país</h2>

        <span className="envios-poster__word envios-poster__word--envios" aria-hidden="true">
          ENVÍOS
        </span>
        <span className="envios-poster__word envios-poster__word--reglas" aria-hidden="true">
          REGLAS
        </span>

        {CARRIERS.map((option) => {
          const active = option.key === carrier.key;
          return (
            <div
              key={option.key}
              className={`envios-poster__banner envios-poster__banner--${option.key}${active ? ' is-active' : ''}`}
              aria-hidden={active ? undefined : 'true'}
            >
              <img
                src={option.banner}
                alt={active ? `Banner de ${option.name}` : ''}
                loading="lazy"
                decoding="async"
              />
            </div>
          );
        })}

        <div className="envios-poster__band" aria-hidden="true" />

        <div className="envios-poster__fist" aria-hidden="true">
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

        <div className="envios-poster__choose" role="group" aria-label="Elegí tu correo">
          <span className="envios-poster__choose-label" aria-hidden="true">ELEGÍ:</span>
          {CARRIERS.map((option, index) => {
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
                <span className="envios-poster__pill-index" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="envios-poster__pill-name" aria-hidden="true">{option.name}</span>
              </button>
            );
          })}
        </div>

        <p className="envios-poster__pagos">PAGOS POR ADELANTADO.</p>
        <p className="envios-poster__min">Solo compras mayores a $50.000</p>

        <span className="envios-poster__ticker" aria-hidden="true">
          ENVÍOS A TODO EL PAÍS // SEGUIMIENTO ONLINE
        </span>

        <span className="envios-poster__edge" aria-hidden="true" />
        <span className="envios-poster__hazard" aria-hidden="true" />
        <span className="envios-poster__barcode" aria-hidden="true" />
        <span className="envios-poster__mark" aria-hidden="true">+</span>
        <span className="envios-poster__spec" aria-hidden="true">
          SYS-ENV / 02 // DESPACHO NACIONAL
        </span>
        <span className="envios-poster__frame" aria-hidden="true" />

        <div className="envios-poster__info">
          <div className="envios-poster__info-head" aria-hidden="true">
            <span className="envios-poster__info-tag">CONFIG //</span>
            <span key={carrier.key} className="envios-poster__info-carrier motion-word">
              {carrier.name}
            </span>
            <span className="envios-poster__info-state">ACTIVO</span>
          </div>
          <dl key={carrier.key} className="envios-poster__rules motion-word">
            {carrier.rules.map(([label, value], index) => (
              <div key={label} className="envios-poster__rule">
                <span className="envios-poster__rule-index" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="envios-poster__rule-body">
                  <dt>{label}:</dt>
                  <dd>{value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};

export default EnviosSection;
