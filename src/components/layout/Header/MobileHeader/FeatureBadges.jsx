import StickerBadge from '../../../ui/StickerBadge';

const BADGES = [
  { text: 'Puntos de\nretiro', rotate: '-rotate-2' },
  { text: 'Pago\nseguro', rotate: 'rotate-1' },
  { text: 'Sin depósitos\nprevios', rotate: '-rotate-1' },
];

const FeatureBadges = () => {
  return (
    <div className="flex items-stretch justify-between gap-2 px-2">
      {BADGES.map((badge) => (
        <StickerBadge key={badge.text} className={`min-w-0 flex-1 ${badge.rotate}`}>
          <span className="whitespace-pre-line text-center text-[10px] font-black italic uppercase leading-[1.05] tracking-tight">
            {badge.text}
          </span>
        </StickerBadge>
      ))}
    </div>
  );
};

export default FeatureBadges;
