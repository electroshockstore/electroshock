export const CATEGORIES = [
  { key: 'Procesadores',   label: 'CPU',  sublabel: 'Procesador',     buildKey: 'cpu',         allowMultiple: false },
  { key: 'Motherboards',   label: 'MOBO', sublabel: 'Motherboard',    buildKey: 'motherboard', allowMultiple: false },
  { key: 'Memorias RAM',   label: 'RAM',  sublabel: 'Memoria',        buildKey: 'ram',         allowMultiple: true, maxCount: 2 },
  { key: 'Placas de Video', label: 'GPU',  sublabel: 'Placa de Video', buildKey: 'gpu',         allowMultiple: false },
  { key: 'Refrigeración',  label: 'COOL', sublabel: 'Refrigeración',  buildKey: 'cooling',     allowMultiple: false },
  { key: 'Almacenamiento', label: 'SSD',  sublabel: 'Almacenamiento', buildKey: 'storage',     allowMultiple: false },
  { key: 'Fuentes',        label: 'PSU',  sublabel: 'Fuente',         buildKey: 'psu',         allowMultiple: false },
  { key: 'Monitores',      label: 'MON',  sublabel: 'Monitor',        buildKey: 'monitor',     allowMultiple: false },
];
