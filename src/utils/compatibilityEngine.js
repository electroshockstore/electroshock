import { norm } from './compatibility/utils';
import { calculateTotalPowerConsumption } from './compatibility/powerCalculator';
import { validateCPU } from './compatibility/validators/validateCPU';
import { validateMotherboard } from './compatibility/validators/validateMotherboard';
import { validateRAM } from './compatibility/validators/validateRAM';
import { validateGPU } from './compatibility/validators/validateGPU';
import { validateCooling } from './compatibility/validators/validateCooling';
import { validateStorage } from './compatibility/validators/validateStorage';
import { validatePSU } from './compatibility/validators/validatePSU';

export { calculateTotalPowerConsumption };

function toLegacyReasons(messages) {
  return messages.map(m => `${m.icon} ${m.text}`);
}

// Registro categoria -> validador. El orden importa: es el mismo dispatch
// historico (RAM antes que GPU, PSU antes que cooler, etc.).
// Para sumar una categoria: agregar una entrada, no tocar la logica.
const VALIDATOR_REGISTRY = [
  [(cat) => cat === 'PROCESADORES' || cat === 'CPU', validateCPU],
  [(cat) => cat === 'MOTHERBOARDS' || cat === 'PLACA MADRE', validateMotherboard],
  [(cat) => cat.includes('RAM') || cat.includes('MEMORIA'), validateRAM],
  [
    (cat) => cat === 'GPU' || cat.includes('TARJETA DE VIDEO') || cat.includes('GRAFICA'),
    validateGPU,
  ],
  [(cat) => cat.includes('FUENTE') || cat === 'PSU', validatePSU],
  [(cat) => cat.includes('COOLER') || cat.includes('REFRIGER'), validateCooling],
  [
    (cat) =>
      cat.includes('ALMACENAMIENTO') ||
      cat.includes('STORAGE') ||
      cat.includes('SSD') ||
      cat.includes('HDD'),
    validateStorage,
  ],
];

function validatorForCategory(category) {
  const cat = norm(category) ?? '';
  const entry = VALIDATOR_REGISTRY.find(([matches]) => matches(cat));
  return entry ? entry[1] : null;
}

export function checkCompatibility(pcBuild, candidateProduct, category) {
  if (!candidateProduct) {
    return { compatible: true, status: 'neutral', reasons: [], messages: [] };
  }

  const hasComponents = !!(
    pcBuild.cpu ||
    pcBuild.motherboard ||
    pcBuild.ram?.length > 0 ||
    pcBuild.gpu ||
    pcBuild.storage?.length > 0 ||
    pcBuild.cooling ||
    pcBuild.psu
  );

  const validate = validatorForCategory(category);
  const result = validate
    ? validate(pcBuild, candidateProduct)
    : { compatible: true, messages: [] };

  const { compatible, messages } = result;

  const hasErrors = messages.some(m => m.type === 'error');
  const hasWarnings = messages.some(m => m.type === 'warning');
  const hasOk = messages.some(m => m.type === 'ok');

  let status = 'neutral';
  if (hasComponents) {
    if (hasErrors) status = 'red';
    else if (hasWarnings) status = 'yellow';
    else if (hasOk) status = 'green';
  } else {
    if (hasErrors) status = 'red';
  }

  return {
    compatible,
    status,
    messages,
    reasons: toLegacyReasons(messages),
  };
}

const STATUS_ORDER = { green: 0, neutral: 1, yellow: 2, red: 3 };

export function getCompatibleProducts(pcBuild, products, category) {
  return products
    .filter(p => norm(p.category) === norm(category))
    .map(product => ({
      ...product,
      compatibilityResult: checkCompatibility(pcBuild, product, category),
    }))
    .sort((a, b) =>
      (STATUS_ORDER[a.compatibilityResult.status] ?? 1) -
      (STATUS_ORDER[b.compatibilityResult.status] ?? 1)
    );
}

export function getBuildSummary(pcBuild) {
  const COMPONENT_CATEGORIES = [
    { key: 'cpu', label: 'Procesador', category: 'Procesadores' },
    { key: 'motherboard', label: 'Motherboard', category: 'Motherboards' },
    { key: 'gpu', label: 'Tarjeta de video', category: 'GPU' },
    { key: 'cooling', label: 'Refrigeración', category: 'Coolers' },
    { key: 'psu', label: 'Fuente de poder', category: 'Fuentes' },
  ];

  const issues = [];
  let hasErrors = false;
  let hasWarnings = false;

  for (const { key, label, category } of COMPONENT_CATEGORIES) {
    const product = pcBuild[key];
    if (!product) continue;

    const tempBuild = { ...pcBuild, [key]: null };
    const { messages } = checkCompatibility(tempBuild, product, category);

    for (const msg of messages) {
      if (msg.type === 'error') hasErrors = true;
      if (msg.type === 'warning') hasWarnings = true;
      if (msg.type === 'error' || msg.type === 'warning') {
        issues.push({ component: label, message: msg });
      }
    }
  }

  for (const ram of pcBuild.ram ?? []) {
    const tempBuild = { ...pcBuild, ram: pcBuild.ram.filter(r => r !== ram) };
    const { messages } = checkCompatibility(tempBuild, ram, 'Memorias RAM');
    for (const msg of messages) {
      if (msg.type === 'error') hasErrors = true;
      if (msg.type === 'warning') hasWarnings = true;
      if (msg.type === 'error' || msg.type === 'warning') {
        issues.push({ component: 'Memoria RAM', message: msg });
      }
    }
  }

  return {
    overallStatus: hasErrors ? 'errors' : hasWarnings ? 'warnings' : 'ok',
    issues,
    totalPower: calculateTotalPowerConsumption(pcBuild),
  };
}
