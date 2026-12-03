export const PC_BUILDER_SLOTS = [
  { id: 'cpu', category: 'Procesadores', label: 'CPU', multiple: false, step: 1 },
  { id: 'motherboard', category: 'Motherboards', label: 'MOBO', multiple: false, step: 2 },
  { id: 'ram', category: 'Memorias RAM', label: 'RAM', multiple: true, max: 2, step: 3 },
  { id: 'gpu', category: 'Placas de Video', label: 'GPU', multiple: false, step: 4 },
  { id: 'cooling', category: 'Refrigeración', label: 'COOL', multiple: false, step: 5 },
  { id: 'storage', category: 'Almacenamiento', label: 'SSD', multiple: true, step: 6 },
  { id: 'psu', category: 'Fuentes', label: 'PSU', multiple: false, step: 7 },
  { id: 'monitor', category: 'Monitores', label: 'MON', multiple: false, step: 8 },
];

export const PC_BUILDER_CATEGORIES = PC_BUILDER_SLOTS.map((slot) => slot.category);

export const SLOT_BY_CATEGORY = new Map(
  PC_BUILDER_SLOTS.map((slot) => [slot.category, slot])
);

const CATEGORY_ALIASES = {
  memoriasram: 'ram',
  almacenamiento: 'storage',
  placasdevideo: 'gpu',
  refrigeracion: 'cooling',
};

export const buildKeyForCategory = (category) => {
  if (!category) return null;

  const slot = SLOT_BY_CATEGORY.get(category);
  if (slot) return slot.id;

  const normalized = String(category).toLowerCase().replace(/\s+/g, '');
  return CATEGORY_ALIASES[normalized] || normalized;
};
