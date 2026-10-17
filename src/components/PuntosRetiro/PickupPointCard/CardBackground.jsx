import { memo } from 'react';

const CardBackground = memo(({ pointId }) => (
  <>
    {/* Subtle grid texture */}
<div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.015)_1px,transparent_0)] bg-[length:28px_28px] pr-light:bg-[radial-gradient(circle_at_1px_1px,rgba(14,14,14,0.06)_1px,transparent_0)]" />

    {/* Green glow top-left corner */}
<div className="absolute -top-16 -left-16 w-48 h-48 rounded-full pointer-events-none bg-[radial-gradient(circle,rgba(52,211,153,0.08)_0%,transparent_70%)] pr-light:bg-[radial-gradient(circle,rgba(200,245,25,0.16)_0%,transparent_70%)]" />

    {/* Number watermark */}
    <span className="ppc-ghost absolute right-[-8px] bottom-[-20px] pointer-events-none select-none font-display lg:landing-pixel text-[140px] leading-none tracking-[-4px] text-emerald-400/[0.04]">
      {String(pointId).padStart(2, '0')}
    </span>
  </>
));

CardBackground.displayName = 'CardBackground';

export default CardBackground;
