import { DollarSign, AlertTriangle, CheckCircle, Shield, Camera, MapPinned, Truck, Percent } from 'lucide-react';
import { PICKUP_POINTS_DATA, PICKUP_RULES_DATA } from '../../data/pickupPoints.js';
import { buildStaticMap } from '../../utils/staticMap.js';

const SECURITY = [
  { icon: Shield, text: 'Seguridad Municipal e Interna' },
  { icon: Camera, text: 'Cámaras de Seguridad' },
  { icon: MapPinned, text: 'Punto Seguro Transitable' },
];

const SECURITY_MALL = [
  { icon: Shield, text: 'Seguridad del Centro Comercial' },
  { icon: Camera, text: 'Cámaras de Seguridad' },
  { icon: MapPinned, text: 'Punto Seguro Transitable' },
];

export const PICKUP_POINTS = PICKUP_POINTS_DATA.map((point, index) => ({
  ...point,
  security: index === 0 ? SECURITY : SECURITY_MALL,
  map: buildStaticMap(point.coordinates.lat, point.coordinates.lon),
}));

const RULE_STYLES = [
  {
    icon: DollarSign,
    gradient: 'from-red-500 via-pink-500 to-rose-500',
    bgGradient: 'from-red-500/10 via-pink-500/5 to-rose-500/10',
    borderColor: 'border-red-500/30',
    iconBg: 'from-red-500/20 to-pink-500/20',
  },
  {
    icon: AlertTriangle,
    gradient: 'from-orange-500 via-amber-500 to-yellow-500',
    bgGradient: 'from-orange-500/10 via-amber-500/5 to-yellow-500/10',
    borderColor: 'border-orange-500/30',
    iconBg: 'from-orange-500/20 to-amber-500/20',
  },
  {
    icon: CheckCircle,
    gradient: 'from-blue-500 via-cyan-500 to-teal-500',
    bgGradient: 'from-blue-500/10 via-cyan-500/5 to-teal-500/10',
    borderColor: 'border-blue-500/30',
    iconBg: 'from-blue-500/20 to-cyan-500/20',
  },
  {
    icon: Percent,
    gradient: 'from-red-600 via-rose-500 to-pink-500',
    bgGradient: 'from-red-600/10 via-rose-500/5 to-pink-500/10',
    borderColor: 'border-red-600/30',
    iconBg: 'from-red-600/20 to-rose-500/20',
  },
  {
    icon: Truck,
    gradient: 'from-slate-500 via-gray-500 to-zinc-500',
    bgGradient: 'from-slate-500/10 via-gray-500/5 to-zinc-500/10',
    borderColor: 'border-slate-500/30',
    iconBg: 'from-slate-500/20 to-gray-500/20',
  },
];

export const IMPORTANT_RULES = PICKUP_RULES_DATA.map((rule, index) => ({
  ...rule,
  ...RULE_STYLES[index % RULE_STYLES.length],
}));
