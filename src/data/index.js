import { CATALOG_CATEGORIES } from '../constants/catalogCategories';

import procesadoresData from './categories/procesadores.json';
import motherboardsData from './categories/motherboards.json';
import memoriasData from './categories/memorias.json';
import almacenamientoData from './categories/almacenamiento.json';
import fuentesData from './categories/fuentes.json';
import refrigeracionData from './categories/refrigeracion.json';
import tecladosData from './categories/teclados.json';
import mouseData from './categories/mouse.json';
import auricularesData from './categories/auriculares.json';
import joystickData from './categories/joystick.json';
import conectividadData from './categories/conectividad.json';
import monitoresData from './categories/monitores.json';
import portatilesData from './categories/portatiles.json';
import placasVideoData from './categories/placas_video.json';

import { extendProductsWithCompatibility } from './compatibility/index.js';

const allProductsRaw = [
  ...procesadoresData.products,
  ...motherboardsData.products,
  ...memoriasData.products,
  ...almacenamientoData.products,
  ...fuentesData.products,
  ...refrigeracionData.products,
  ...tecladosData.products,
  ...mouseData.products,
  ...auricularesData.products,
  ...joystickData.products,
  ...conectividadData.products,
  ...monitoresData.products,
  ...portatilesData.products,
  ...placasVideoData.products,
];

export const products = extendProductsWithCompatibility(allProductsRaw);

export const categories = CATALOG_CATEGORIES;

// Indices construidos una sola vez: lookup O(1) en vez de find/filter por llamada.
export const productById = new Map(products.map((product) => [product.id, product]));

export const productsByCategory = new Map();
for (const product of products) {
  const bucket = productsByCategory.get(product.category) ?? [];
  bucket.push(product);
  productsByCategory.set(product.category, bucket);
}
