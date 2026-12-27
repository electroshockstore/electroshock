import TextMotion from './TextMotion';
import EnergyRule from './EnergyRule';

const DISPLAY_FONT = "'Outfit','DM Sans',sans-serif";
const CUT_PANEL =
  '[clip-path:polygon(20px_0,calc(100%_-_20px)_0,100%_20px,100%_calc(100%_-_20px),calc(100%_-_20px)_100%,20px_100%,0_calc(100%_-_20px),0_20px)]';

const SectionHero = ({
  eyebrow,
  title,
  count,
  countLabel,
  description,
  action,
  animateTitle = true,
  as: Tag = 'h2',
  className = '',
}) => {
  return (
    <section
      className={`relative isolate overflow-hidden bg-[#0b0b0f] text-white ${CUT_PANEL} ${className}`}
    >
      <div aria-hidden="true" className="absolute inset-x-0 top-0 z-10 h-[3px] bg-gradient-to-r from-[#3b82f6] via-[#6366f1] to-[#8b5cf6]" />

      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -right-16 -top-28 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.38),transparent_70%)] blur-2xl" />
        <div className="absolute -bottom-32 -left-14 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.30),transparent_70%)] blur-2xl" />
        <div
          className="pattern-hatch absolute inset-0 opacity-[0.9]"
          aria-hidden="true"
        />
        {count && (
          <span
            className="absolute -bottom-6 right-2 hidden select-none text-[10rem] font-black italic leading-none tracking-[-0.06em] text-white/[0.045] sm:block"
            style={{ fontFamily: DISPLAY_FONT }}
          >
            {count}
          </span>
        )}
      </div>

      <div className="relative px-4 py-4 sm:px-8 sm:py-6">
        <div
          data-section-hero-top
          className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-gray-300 ring-1 ring-white/10 sm:text-[10px]">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-[#3b82f6] to-[#8b5cf6]" />
            {eyebrow}
          </span>

          {(count || action) && (
            <div className="flex flex-wrap items-center gap-2">
              {count && (
                <span className="relative inline-block max-w-full -skew-x-6 bg-gradient-to-br from-[#3b82f6] via-[#6366f1] to-[#8b5cf6] px-3 pb-1.5 pt-1 shadow-[0_14px_34px_-10px_rgba(139,92,246,0.95)]">
                  <span className="flex skew-x-6 items-baseline gap-2">
                    <span
                      className="text-[clamp(1.5rem,4.6vw,2.5rem)] font-black italic leading-none text-white"
                      style={{ fontFamily: DISPLAY_FONT }}
                    >
                      {count}
                    </span>
                    {countLabel && (
                      <span className="pb-0.5 font-mono text-[9px] font-bold uppercase leading-none tracking-[0.2em] text-white/80 sm:text-[10px]">
                        {countLabel}
                      </span>
                    )}
                  </span>
                </span>
              )}
              {action && <div className="shrink-0">{action}</div>}
            </div>
          )}
        </div>

        <div className="mt-3">
          <Tag
            className="line-clamp-2 break-words text-[clamp(1.9rem,6.4vw,4.5rem)] font-black italic uppercase leading-[0.9] tracking-[-0.03em] text-white sm:line-clamp-none"
            style={{ fontFamily: DISPLAY_FONT }}
          >
            {animateTitle ? <TextMotion key={title} variant="rise">{title}</TextMotion> : title}
          </Tag>
          <EnergyRule className="mt-3 w-28 text-white/50" />
        </div>

        {description && (
          <div className="sr-only sm:not-sr-only">
            <p className="max-w-2xl text-sm font-medium leading-relaxed text-white/55 sm:mt-3 sm:line-clamp-2 sm:text-base">
              {description}
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default SectionHero;
