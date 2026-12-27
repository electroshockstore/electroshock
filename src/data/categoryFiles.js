export const CATEGORY_FILES = {
  Procesadores: 'procesadores',
  Motherboards: 'motherboards',
  'Memorias RAM': 'memorias',
  Almacenamiento: 'almacenamiento',
  Fuentes: 'fuentes',
  Refrigeración: 'refrigeracion',
  Teclados: 'teclados',
  Mouse: 'mouse',
  Auriculares: 'auriculares',
  Joystick: 'joystick',
  Conectividad: 'conectividad',
  Monitores: 'monitores',
  Portátiles: 'portatiles',
  'Placas de Video': 'placas_video',
};

export const getCategoryFile = (category) => CATEGORY_FILES[category] ?? null;
