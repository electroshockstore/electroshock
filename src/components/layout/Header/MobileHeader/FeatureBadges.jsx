import { Truck, ShieldCheck, Award } from 'lucide-react';

const FeatureBadges = () => {
  const badges = [
    {
      icon: Truck,
      text: 'Puntos de \nretiro'
    },
    {
      icon: ShieldCheck,
      text: 'Pago\nseguro'
    },
    {
      icon: Award,
      text: 'Sin Depositos\nPrevios'
    }
  ];

  return (
    <div className="flex items-center justify-between gap-2">
      {badges.map((badge, index) => (
        <div key={index} className="flex items-center gap-2 flex-1">
          <div className="p-1.5 bg-[#0e0e0e] border border-[#0e0e0e]">
            <badge.icon className="h-3.5 w-3.5 text-[#c8f519]" strokeWidth={2.5} />
          </div>
          <span className="text-[10px] font-bold text-[#0e0e0e]/70 leading-tight whitespace-pre-line uppercase tracking-wide">
            {badge.text}
          </span>
        </div>
      ))}
    </div>
  );
};

export default FeatureBadges;
