export const slugify = (text) => {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '')
    .replace(/--+/g, '-')
    .replace(/^-+/, '')
    .replace(/-+$/, '');
};

export const generateSKU = (productName, brand) => {
  const brandSlug = brand ? slugify(brand) : '';
  const nameSlug = slugify(productName);
  return brandSlug ? `${brandSlug}-${nameSlug}` : nameSlug;
};

export const getCategoryFromSlug = (slug) => {
  const categoryMap = {
    'todos': 'Todos',
    'fuentes': 'Fuentes',
    'almacenamiento': 'Almacenamiento',
    'memorias-ram': 'Memorias RAM',
    'motherboards': 'Motherboards',
    'procesadores': 'Procesadores',
    'refrigeracion': 'Refrigeración',
    'auriculares': 'Auriculares',
    'teclados': 'Teclados',
    'mouse': 'Mouse',
    'joystick': 'Joystick',
    'conectividad': 'Conectividad',
    'placas-video': 'Placas de Video',
    'monitores': 'Monitores',
    'portatiles': 'Portátiles'
  };
  return categoryMap[slug] || null;
};

export const getSlugFromCategory = (category) => {
  const slugMap = {
    'Todos': 'todos',
    'Fuentes': 'fuentes',
    'Almacenamiento': 'almacenamiento',
    'Memorias RAM': 'memorias-ram',
    'Motherboards': 'motherboards',
    'Procesadores': 'procesadores',
    'Refrigeración': 'refrigeracion',
    'Auriculares': 'auriculares',
    'Teclados': 'teclados',
    'Mouse': 'mouse',
    'Joystick': 'joystick',
    'Conectividad': 'conectividad',
    'Placas de Video': 'placas-video',
    'Monitores': 'monitores',
    'Portátiles': 'portatiles'
  };
  return slugMap[category] || slugify(category);
};
