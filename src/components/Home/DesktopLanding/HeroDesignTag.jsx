import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useMediaQuery } from '../../../hooks/useMediaQuery';

const ACCESOS = {
  configurador: { texto: '01 / ARMÁ TU PC', to: '/armatupc' },
  retiro: { texto: '02 / RETIRÁ', to: '/puntos-de-retiro' },
};

const INFO = {
  zona: { texto: '03 / ZONA SUR · BS. AS.' },
  local: { texto: '04 / NO TENEMOS LOCAL' },
};

const CHIP_CLIP = 'polygon(7px 0, 100% 0, 100% calc(100% - 7px), calc(100% - 7px) 100%, 0 100%, 0 7px)';

const Etiqueta = ({ parte, compact = false, hud = false }) => {
  const chipClass = `font-landing block whitespace-nowrap bg-[#0e0e0e] font-black tracking-[0.08em] text-[#f6f6f6] ${
    compact
      ? 'px-1.5 py-[3px] text-[8px]'
      : hud
        ? 'px-1.5 py-[3px] text-[clamp(7px,1.95vw,7.5px)] lg:px-3 lg:py-1 lg:text-[clamp(10px,0.8vw,13px)]'
        : 'px-2 py-1 text-[10px] lg:px-3 lg:text-[13px]'
  }`;
  const wrapperPad = compact || hud ? 'p-[3px] lg:p-[5px]' : 'p-[5px]';
  return (
    <span className={`relative inline-block ${wrapperPad}`}>
      <span aria-hidden="true" className="absolute left-0 top-0 h-2 w-2 border-l border-t border-[#0e0e0e]" />
      <span aria-hidden="true" className="absolute bottom-0 right-0 h-2 w-2 border-b border-r border-[#0e0e0e]" />
      {parte.to ? (
        <Link
          to={parte.to}
          className={`${chipClass} transition-colors hover:bg-[#c8f519] hover:text-[#0e0e0e]`}
          style={{ clipPath: CHIP_CLIP }}
        >
          {parte.texto}
        </Link>
      ) : (
        <span className={chipClass} style={{ clipPath: CHIP_CLIP }}>
          {parte.texto}
        </span>
      )}
    </span>
  );
};

// HUD geometry: positions and target points are normalized to the hand
// artwork square, then converted to the overlay's local pixels.
const HUD_GAP = { desktop: 16, mobile: 10 };
const HUD_BRACKET_RADIUS = 10;
const HUD_BRACKET_LEG = 6;

const FALLBACK_CONTEXT = {
  container: { left: 72, top: 104, width: 1286, height: 718 },
  hand: { left: 222.3, top: 18.5, side: 995.3 },
  copy: { top: 402, bottom: 822 },
  title: { top: 624.8, bottom: 711.2 },
  stepsTop: 822,
  desktop: true,
  viewportWidth: 1440,
};

const round = (value) => Math.round(value * 100) / 100;
const clamp = (value, min, max) => Math.min(Math.max(value, min), Math.max(min, max));
const lerp = (min, max, t) => min + (max - min) * t;

const measureContext = (el) => {
  if (typeof window === 'undefined' || !el) return FALLBACK_CONTEXT;
  const rect = el.getBoundingClientRect?.();
  const copyRect = document.querySelector('.hero-copy')?.getBoundingClientRect?.();
  const titleRect = document.querySelector('.hero-copy .landing-pixel')?.getBoundingClientRect?.();
  const stickyRect = document.querySelector('.hero-sticky')?.getBoundingClientRect?.();
  const stepsRect = document.querySelector('.hero-steps')?.getBoundingClientRect?.();
  if (!rect || rect.width <= 0 || rect.height <= 0) return FALLBACK_CONTEXT;

  const desktop = Boolean(copyRect && copyRect.height > 0 && stickyRect && stickyRect.height > 0);
  let hand = null;
  if (desktop) {
    const vw = document.documentElement.clientWidth || window.innerWidth;
    const vh = window.innerHeight;
    const side = 1.08 * Math.min(vh * 1.16, vw * 0.64);
    hand = {
      left: vw / 2 - side / 2,
      top: stickyRect.top + stickyRect.height * 0.46 - side / 2,
      side,
    };
  } else {
    const layerRect = document.querySelector('.mobile-hero-art-layer')?.getBoundingClientRect?.();
    if (layerRect && layerRect.height > 0) {
      hand = {
        left: layerRect.left + (layerRect.width - layerRect.height) / 2,
        top: layerRect.top,
        side: layerRect.height,
      };
    }
  }
  if (!hand) return FALLBACK_CONTEXT;

  return {
    container: { left: rect.left, top: rect.top, width: rect.width, height: rect.height },
    hand,
    copy: copyRect && copyRect.height > 0
      ? { top: copyRect.top, bottom: copyRect.bottom }
      : { top: rect.top, bottom: rect.bottom },
    title: titleRect && titleRect.height > 0
      ? { top: titleRect.top, bottom: titleRect.bottom }
      : null,
    stepsTop: stepsRect && stepsRect.height > 0 ? stepsRect.top : (copyRect?.bottom ?? rect.bottom),
    desktop,
    viewportWidth: document.documentElement.clientWidth || window.innerWidth,
  };
};

const buildBracket = (x, y) => {
  const r = HUD_BRACKET_RADIUS;
  const leg = HUD_BRACKET_LEG;
  return [
    `M ${round(x - r + leg)} ${round(y - r)} H ${round(x - r)} V ${round(y - r + leg)}`,
    `M ${round(x + r - leg)} ${round(y - r)} H ${round(x + r)} V ${round(y - r + leg)}`,
    `M ${round(x + r)} ${round(y + r - leg)} V ${round(y + r)} H ${round(x + r - leg)}`,
    `M ${round(x - r + leg)} ${round(y + r)} H ${round(x - r)} V ${round(y + r - leg)}`,
  ].join(' ');
};

const buildNode = ({ id, parte, align, tagEdgeX, tagY, target, pad, containerW, fontPx, padTotal }) => {
  const leftSide = align === 'left';
  const approxWidth = parte.texto.length * 0.682 * fontPx + padTotal;
  const tagX = leftSide
    ? clamp(tagEdgeX, 4 + approxWidth, containerW - 4)
    : clamp(tagEdgeX, 4, containerW - 4 - approxWidth);
  const startX = leftSide ? tagX - pad : tagX + pad;
  const below = target.y >= tagY;
  const endY = below
    ? Math.max(tagY, target.y - HUD_BRACKET_RADIUS)
    : Math.min(tagY, target.y + HUD_BRACKET_RADIUS);
  const leader = `M ${round(startX)} ${round(tagY)} H ${round(target.x)} V ${round(endY)}`;
  return {
    id,
    parte,
    tagX: round(tagX),
    tagY: round(tagY),
    translate: leftSide ? 'translate(-100%, -50%)' : 'translate(0, -50%)',
    leader,
    bracket: buildBracket(target.x, target.y),
  };
};

const buildHudLayout = (context, mode) => {
  const { container, hand, copy, title, stepsTop } = context;
  const side = hand.side;
  const cx = hand.left + side / 2;
  const cy = hand.top + side / 2;
  const toLocal = (x, y) => ({ x: x - container.left, y: y - container.top });
  const at = (u, v) => toLocal(cx + (u - 0.5) * side, cy + (v - 0.5) * side);
  const sil = (u) => cx + (u - 0.5) * side;
  const pad = mode === 'mobile' ? 3 : 5;
  const gap = mode === 'mobile' ? HUD_GAP.mobile : HUD_GAP.desktop;
  const isNarrow = mode === 'narrow';
  const isMobile = mode === 'mobile';
  const containerW = container.width;
  const fontPx = isMobile ? 7.5 : clamp(10, 0.008 * (context.viewportWidth || 1440), 13);
  const padTotal = isMobile ? 18 : 34;
  const node = (props) => buildNode({ ...props, containerW, fontPx, padTotal });

  const titleTop = title ? title.top - container.top : null;
  const titleBottom = title ? title.bottom - container.top : null;
  const copyTop = copy.top - container.top;
  const copyBottom = copy.bottom - container.top;
  const stepsTopLocal = Math.min(stepsTop, copy.bottom) - container.top;
  const aboveMax = titleTop !== null ? titleTop - 22 : copyBottom;

  const target = {
    lightning: at(0.42, 0.57),
    wrist: at(0.553, 0.6),
    lowerLeft: at(0.47, 0.745),
    lowerRight: at(0.555, 0.75),
    narrowLower: at(0.555, 0.78),
    narrowLeft: at(0.47, 0.74),
    mobileWrist: at(0.5, 0.62),
    mobileLowerRight: at(0.5, 0.74),
  };

  let nodes;
  if (isMobile) {
    const y1 = cy + 0.035 * side;
    const y2 = cy + 0.033 * side;
    const y3 = cy + 0.231 * side;
    const y4 = cy + 0.156 * side;
    nodes = [
      node({
        id: 'configurador', parte: ACCESOS.configurador, align: 'left',
        tagEdgeX: toLocal(sil(0.375, 0.5), cy).x - gap, tagY: toLocal(0, y1).y,
        target: target.lightning, pad, gap,
      }),
      node({
        id: 'zona', parte: INFO.zona, align: 'right',
        tagEdgeX: toLocal(sil(0.553, 0.5), cy).x + gap, tagY: toLocal(0, y2).y,
        target: target.mobileWrist, pad, gap,
      }),
      node({
        id: 'retiro', parte: ACCESOS.retiro, align: 'left',
        tagEdgeX: toLocal(sil(0.385, 0.5), cy).x - gap, tagY: toLocal(0, y3).y,
        target: target.narrowLower, pad, gap,
      }),
      node({
        id: 'local', parte: INFO.local, align: 'right',
        tagEdgeX: toLocal(sil(0.569, 0.5), cy).x + gap, tagY: toLocal(0, y4).y,
        target: target.mobileLowerRight, pad, gap,
      }),
    ];
  } else if (isNarrow) {
    const edgeX = toLocal(sil(0.38, 0.5), cy).x - gap;
    const minSlot = copyTop + 20 + 18;
    const maxSlot = Math.min(aboveMax, titleTop !== null ? titleTop - 18 : copyBottom - 18);
    const slotMax = Math.max(minSlot, maxSlot);
    const yTop = lerp(minSlot, slotMax, 0.12);
    const yMid = lerp(minSlot, slotMax, 0.5);
    const yBottom = lerp(minSlot, slotMax, 0.88);
    const belowMin = titleBottom !== null ? titleBottom + 20 : copyTop + 20;
    const belowMax = Math.max(belowMin, Math.min(copyBottom - 18, stepsTopLocal - 16));
    const yBelow = clamp(belowMin, belowMin, Math.max(belowMin, belowMax));
    nodes = [
      node({
        id: 'configurador', parte: ACCESOS.configurador, align: 'left',
        tagEdgeX: edgeX, tagY: yTop,
        target: target.lightning, pad, gap,
      }),
      node({
        id: 'local', parte: INFO.local, align: 'left',
        tagEdgeX: edgeX, tagY: yMid,
        target: target.lowerRight, pad, gap,
      }),
      node({
        id: 'retiro', parte: ACCESOS.retiro, align: 'left',
        tagEdgeX: edgeX, tagY: yBottom,
        target: target.narrowLeft, pad, gap,
      }),
      node({
        id: 'zona', parte: INFO.zona, align: 'left',
        tagEdgeX: edgeX, tagY: yBelow,
        target: target.narrowLower, pad, gap,
      }),
    ];
  } else {
    const centerY = toLocal(0, cy).y;
    const y1 = Math.min(centerY + 0.035 * side, aboveMax);
    const y2 = Math.min(centerY + 0.033 * side, aboveMax);
    const y4 = Math.min(centerY + 0.156 * side, aboveMax);
    const belowMin = titleBottom !== null ? titleBottom + 22 : centerY + 0.231 * side;
    const belowMax = Math.max(belowMin, Math.min(copyBottom - 18, stepsTopLocal - 18));
    const y3 = clamp(centerY + 0.231 * side, belowMin, belowMax);
    nodes = [
      node({
        id: 'configurador', parte: ACCESOS.configurador, align: 'left',
        tagEdgeX: toLocal(sil(0.375, 0.5), cy).x - gap, tagY: y1,
        target: target.lightning, pad, gap,
      }),
      node({
        id: 'zona', parte: INFO.zona, align: 'right',
        tagEdgeX: toLocal(sil(0.553, 0.5), cy).x + gap, tagY: y2,
        target: target.wrist, pad, gap,
      }),
      node({
        id: 'retiro', parte: ACCESOS.retiro, align: 'left',
        tagEdgeX: toLocal(sil(0.385, 0.5), cy).x - gap, tagY: y3,
        target: target.lowerLeft, pad, gap,
      }),
      node({
        id: 'local', parte: INFO.local, align: 'right',
        tagEdgeX: toLocal(sil(0.569, 0.5), cy).x + gap, tagY: y4,
        target: target.lowerRight, pad, gap,
      }),
    ];
  }

  return { nodes };
};

const useHudLayout = (containerRef, mode) => {
  const [context, setContext] = useState(FALLBACK_CONTEXT);

  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;
    let frame = 0;
    let timer = 0;

    const update = () => {
      frame = 0;
      setContext(measureContext(el));
    };
    const schedule = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };

    update();
    schedule();
    if (typeof window !== 'undefined') {
      timer = window.setTimeout(update, 950);
      window.addEventListener('resize', schedule);
      window.addEventListener('orientationchange', schedule);
    }
    let observer;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(schedule);
      observer.observe(el);
      const artLayer = document.querySelector('.mobile-hero-art-layer');
      if (artLayer) observer.observe(artLayer);
    }
    return () => {
      if (typeof window !== 'undefined') {
        window.removeEventListener('resize', schedule);
        window.removeEventListener('orientationchange', schedule);
        window.clearTimeout(timer);
      }
      observer?.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [containerRef, mode]);

  return buildHudLayout(context, mode);
};

// Four uniform HUD tags around the hand. Leaders exit horizontally, bend
// 90 degrees and frame only the lower hand/bolt with open L brackets.
export const HeroArmCallouts = () => {
  const containerRef = useRef(null);
  const wide = useMediaQuery('(min-width: 1280px)');
  const desktop = useMediaQuery('(min-width: 1024px)');
  const mode = wide ? 'wide' : desktop ? 'narrow' : 'mobile';
  const { nodes } = useHudLayout(containerRef, mode);

  return (
    <div
      ref={containerRef}
      className="hero-arm-callouts hero-hud pointer-events-none absolute inset-0 z-20"
    >
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        style={{ overflow: 'visible' }}
        fill="none"
        stroke="#0e0e0e"
        strokeWidth="1"
        strokeLinecap="square"
        strokeLinejoin="miter"
      >
        {nodes.map((node) => (
          <g key={node.id} data-hud-node={node.id}>
            <path className="hero-hud-leader" d={node.leader} />
            <path className="hero-hud-bracket" d={node.bracket} />
          </g>
        ))}
      </svg>

      {nodes.map((node) => (
        <span
          key={node.id}
          className="pointer-events-auto absolute"
          style={{ left: node.tagX, top: node.tagY, transform: node.translate }}
        >
          <Etiqueta parte={node.parte} hud />
        </span>
      ))}
    </div>
  );
};

const Guia = ({ x, alto, abajo, parte }) => (
  <span
    className={`absolute w-px bg-[#0e0e0e] ${abajo ? 'top-0' : 'bottom-0'}`}
    style={{ left: x, height: alto }}
  >
    <span
      aria-hidden="true"
      className="hero-guide-ticks absolute inset-y-0 right-full w-[5px]"
    />
    <span className={`absolute left-0 flex items-center ${abajo ? 'bottom-0 translate-y-1/2' : 'top-0 -translate-y-1/2'}`}>
      <span aria-hidden="true" className="h-px w-3 bg-[#0e0e0e] lg:w-6" />
      <Etiqueta parte={parte} />
    </span>
  </span>
);

const Pestana = ({ compact = false }) => (
  <span
    className={`font-landing inline-block bg-[#0e0e0e] font-black uppercase tracking-[0.08em] text-[#f6f6f6] ${
      compact ? 'px-3 py-1.5 text-[11px]' : 'px-5 py-2 text-[14px] lg:py-3 lg:text-[18px]'
    }`}
    style={{ clipPath: 'polygon(12px 0, 100% 0, 100% 100%, 0 100%, 0 12px)' }}
  >
    Catálogo de
  </span>
);

const HeroDesignTag = ({ variante }) => {
  if (variante === 'mobile') {
    return (
      <div className="relative w-full text-[#0e0e0e]">
        <div className="flex items-center justify-between gap-2">
          <Pestana compact />
        </div>
        <span
          className="landing-pixel mt-1 block whitespace-nowrap leading-[0.9]"
          style={{ fontSize: 'clamp(1.75rem, 9.5vw, 2.6rem)', letterSpacing: '0.05em' }}
        >
          tecnología
        </span>
      </div>
    );
  }

  return (
  <div className="relative w-full max-w-full text-[#0e0e0e]">
    {variante === 'arriba' ? (
      <div className="relative flex h-[84px] items-end lg:h-[100px]">
        <Pestana />
      </div>
    ) : (
      <div className="border-b-[3px] border-[#0e0e0e]">
        <Pestana />
      </div>
    )}

    <span
      className="landing-pixel mt-3 block whitespace-nowrap text-[clamp(2rem,9vw,6rem)] leading-[0.9]"
      style={{ letterSpacing: '0.16em', marginRight: '-0.16em' }}
    >
      tecnología
    </span>

    {variante === 'abajo' && (
      <div className="relative mt-2 h-[72px]">
        <Guia abajo x="4%" alto="45%" parte={ACCESOS.configurador} />
        <Guia abajo x="40%" alto="80%" parte={ACCESOS.retiro} />
      </div>
    )}

    {variante === 'lateral' && (
      <div className="absolute bottom-0 left-full ml-2 hidden h-[140px] w-[190px] xl:block">
        <svg aria-hidden="true" viewBox="0 0 190 140" className="absolute inset-0 h-full w-full" fill="none" stroke="#0e0e0e">
          <path d="M0 80L40 20H70M0 110L40 125H70" />
          <rect x="0" y="77" width="6" height="6" fill="#c8f519" />
          <rect x="0" y="107" width="6" height="6" fill="#c8f519" />
        </svg>
        <span className="absolute left-[70px] top-[20px] -translate-y-1/2">
          <Etiqueta parte={ACCESOS.configurador} />
        </span>
        <span className="absolute left-[70px] top-[125px] -translate-y-1/2">
          <Etiqueta parte={ACCESOS.retiro} />
        </span>
      </div>
    )}
  </div>
  );
};

export default HeroDesignTag;
