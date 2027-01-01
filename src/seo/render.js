import { PICKUP_POINTS_DATA, PICKUP_RULES_DATA } from '../data/pickupPoints.js';
import { saleConditions } from '../data/saleConditions.js';
import { conditionsFaq } from '../data/conditionsFaq.js';
import { SHIPPING_CARRIERS, SHIPPING_NOTES } from '../data/shipping.js';
import { getWeekendNote } from '../utils/pickupSchedule.js';
import { DELIVERY_NOTE, DELIVERY_SHORT, getCategoryIntro } from './site.js';
import { categoryPath, productPath } from './paths.js';

export const escapeHtml = (value) =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const formatPrice = (price) => {
  const value = Number(price);
  return Number.isFinite(value) && value > 0
    ? `$${value.toLocaleString('es-AR')}`
    : 'Consultar precio';
};

const productCard = (product) => `
      <li>
        <a href="${escapeHtml(productPath(product))}">${escapeHtml(product.name)}</a>
        <span> — ${escapeHtml(product.brand)} — ${escapeHtml(formatPrice(product.price))}</span>
        <span> — ${Number(product.stock) > 0 ? 'Stock disponible' : 'Sin stock'}</span>
      </li>`;

const categoryLinks = (categories) => `
    <ul>
${categories
  .map(
    (category) =>
      `      <li><a href="${escapeHtml(categoryPath(category))}">${escapeHtml(category)}</a></li>`
  )
  .join('\n')}
    </ul>`;

const staticFooter = (categories) => `
  <footer>
    <nav aria-label="Categorías">
      <h2>Categorías</h2>
${categoryLinks(categories)}
    </nav>
    <nav aria-label="Información">
      <ul>
        <li><a href="/">Inicio</a></li>
        <li><a href="/puntos-de-retiro">Puntos de retiro</a></li>
        <li><a href="/condiciones-de-venta">Condiciones de venta</a></li>
      </ul>
    </nav>
    <p>${escapeHtml(DELIVERY_NOTE)}</p>
  </footer>`;

export const renderHomeBody = (categories) => `
  <div class="seo-shell">
    <header>
      <a href="/">ElectroShock</a>
    </header>
    <main>
      <h1>Componentes de PC y tecnología en Florencio Varela, Zona Sur</h1>
      <p>
        ElectroShock es un catálogo virtual de componentes de PC, periféricos y
        tecnología. Comprás online y coordinás el retiro en puntos seguros de
        Florencio Varela. ${escapeHtml(DELIVERY_NOTE)}
      </p>
      <h2>Categorías del catálogo</h2>
${categoryLinks(categories)}
      <p><a href="/puntos-de-retiro">Ver puntos de retiro y condiciones</a></p>
    </main>
${staticFooter(categories)}
  </div>`;

export const renderCategoryBody = (category, products, categories) => {
  const intro = getCategoryIntro(category);

  return `
  <div class="seo-shell">
    <header>
      <a href="/">ElectroShock</a>
    </header>
    <main>
      <nav aria-label="Migas de pan">
        <a href="/">Inicio</a> / <a href="${escapeHtml(categoryPath(category))}">${escapeHtml(category)}</a>
      </nav>
      <h1>${escapeHtml(category)}</h1>
      <p>${escapeHtml(intro)}</p>
      <p>${products.length} productos con precio y stock actualizados. ${escapeHtml(DELIVERY_SHORT)}.</p>
      <h2>Productos disponibles</h2>
      <ul>
${products.map(productCard).join('\n')}
      </ul>
      <p><a href="/puntos-de-retiro">Cómo y dónde retirar</a></p>
    </main>
${staticFooter(categories)}
  </div>`;
};

const specsList = (specifications) => {
  if (!specifications || typeof specifications !== 'object') return '';

  const rows = Object.entries(specifications)
    .filter(([, value]) => value != null && typeof value !== 'object')
    .map(
      ([key, value]) =>
        `        <dt>${escapeHtml(key)}</dt><dd>${escapeHtml(value)}</dd>`
    )
    .join('\n');

  return rows ? `      <dl>\n${rows}\n      </dl>` : '';
};

export const renderProductBody = (product, categories) => {
  const image = product.images?.[0];

  return `
  <div class="seo-shell">
    <header>
      <a href="/">ElectroShock</a>
    </header>
    <main>
      <nav aria-label="Migas de pan">
        <a href="/">Inicio</a> /
        <a href="${escapeHtml(categoryPath(product.category))}">${escapeHtml(product.category)}</a> /
        <span>${escapeHtml(product.name)}</span>
      </nav>
      <h1>${escapeHtml(product.name)}</h1>
      <p>${escapeHtml(product.brand)}${product.model ? ` · ${escapeHtml(product.model)}` : ''}</p>
      ${image ? `<p><img src="${escapeHtml(image)}" alt="${escapeHtml(product.name)}" loading="eager" fetchpriority="high" decoding="async" /></p>` : ''}
      <p>Precio: <strong>${escapeHtml(formatPrice(product.price))}</strong></p>
      <p>${Number(product.stock) > 0 ? 'Stock disponible' : 'Sin stock'} · ${product.isUsed ? 'Producto usado' : 'Producto nuevo'}</p>
      <p>${escapeHtml(product.description || '')}</p>
${specsList(product.specifications)}
      <p>${escapeHtml(DELIVERY_NOTE)} <a href="/puntos-de-retiro">Ver puntos de retiro</a>.</p>
      <p><a href="${escapeHtml(categoryPath(product.category))}">Volver a ${escapeHtml(product.category)}</a></p>
    </main>
${staticFooter(categories)}
  </div>`;
};

export const renderPickupBody = (categories) => `
  <div class="seo-shell">
    <header>
      <a href="/">ElectroShock</a>
    </header>
    <main>
      <nav aria-label="Migas de pan">
        <a href="/">Inicio</a> / <span>Puntos de retiro</span>
      </nav>
      <h1>Dónde retirar los productos</h1>
      <p>
        Coordinamos cada retiro por WhatsApp en puntos seguros de Florencio Varela.
        ${escapeHtml(DELIVERY_NOTE)}
      </p>
      <h2>Puntos de retiro</h2>
      <ul>
${PICKUP_POINTS_DATA.map(
  (point) => `        <li>
          <h3>${escapeHtml(point.name)}</h3>
          <p>${escapeHtml(point.address)}</p>
          <p>${escapeHtml(point.days)} · ${escapeHtml(point.schedule)}${getWeekendNote(point.days, point.weekendSchedule) ? ` · ${escapeHtml(getWeekendNote(point.days, point.weekendSchedule))}` : ''}</p>
        </li>`
).join('\n')}
      </ul>
      <h2>Condiciones</h2>
      <ul>
${PICKUP_RULES_DATA.map(
  (rule) =>
    `        <li><strong>${escapeHtml(rule.title)}</strong>: ${escapeHtml(rule.description)}</li>`
).join('\n')}
      </ul>
      <p><a href="/">Volver al catálogo</a></p>
    </main>
${staticFooter(categories)}
  </div>`;

const conditionsPointsList = () => `          <ul>
${PICKUP_POINTS_DATA.map((point) => {
  const weekendNote = getWeekendNote(point.days, point.weekendSchedule);
  return `            <li><strong>${escapeHtml(point.name)}</strong>: ${escapeHtml(point.address)} · ${escapeHtml(point.days)} · ${escapeHtml(point.schedule)}${weekendNote ? ` · ${escapeHtml(weekendNote)}` : ''}</li>`;
}).join('\n')}
          </ul>`;

const pickupRulesList = () => `      <ul>
${PICKUP_RULES_DATA.map(
  (rule) =>
    `        <li><strong>${escapeHtml(rule.title)}</strong> (${escapeHtml(rule.subtitle)}): ${escapeHtml(rule.description)}</li>`
).join('\n')}
      </ul>`;

const shippingCarriersList = () => `      <ul>
${SHIPPING_CARRIERS.map(
  (carrier) => `        <li>
          <h3>${escapeHtml(carrier.name)}</h3>
          <ul>
${carrier.rules
  .map(
    ([label, value]) =>
      `            <li><strong>${escapeHtml(label)}</strong>: ${escapeHtml(value)}</li>`
  )
  .join('\n')}
          </ul>
        </li>`
).join('\n')}
      </ul>`;

const conditionsFaqList = () => `      <dl>
${conditionsFaq
  .map(
    (item) =>
      `        <dt>${escapeHtml(item.question)}</dt>\n        <dd>${escapeHtml(item.answer)}</dd>`
  )
  .join('\n')}
      </dl>`;

export const renderConditionsBody = (categories) => `
  <div class="seo-shell">
    <header>
      <a href="/">ElectroShock</a>
    </header>
    <main>
      <nav aria-label="Migas de pan">
        <a href="/">Inicio</a> / <span>Condiciones de venta</span>
      </nav>
      <h1>Condiciones de venta</h1>
      <p>${escapeHtml(saleConditions.intro)}</p>
      <h2>Condiciones generales</h2>
      <ol>
${saleConditions.sections
  .map(
    (section) => `        <li>
          <h3>${escapeHtml(section.title)}</h3>
          <p>${escapeHtml(section.text)}</p>${section.points ? `\n${conditionsPointsList()}` : ''}
        </li>`
  )
  .join('\n')}
      </ol>
      <h2>Retiro presencial</h2>
      <p>Puntos de retiro en Florencio Varela. No tenemos local físico: la entrega es en puntos seguros.</p>
${pickupRulesList()}
${conditionsPointsList()}
      <h2>${escapeHtml(SHIPPING_NOTES.heading)}</h2>
      <p>${escapeHtml(SHIPPING_NOTES.advancePayment)} ${escapeHtml(SHIPPING_NOTES.minimum)}. ${escapeHtml(SHIPPING_NOTES.ticker)}.</p>
${shippingCarriersList()}
      <h2>${escapeHtml(saleConditions.delivery.title)}</h2>
      <p>${escapeHtml(saleConditions.delivery.text)}</p>
      <h2>Preguntas frecuentes</h2>
${conditionsFaqList()}
      <p><a href="/puntos-de-retiro">Ver puntos de retiro</a></p>
      <p><a href="/">Volver al catálogo</a></p>
    </main>
${staticFooter(categories)}
  </div>`;

export const renderMinimalBody = (title, description, categories) => `
  <div class="seo-shell">
    <header><a href="/">ElectroShock</a></header>
    <main>
      <h1>${escapeHtml(title)}</h1>
      <p>${escapeHtml(description)}</p>
      <p><a href="/">Volver al catálogo</a></p>
    </main>
${staticFooter(categories)}
  </div>`;
