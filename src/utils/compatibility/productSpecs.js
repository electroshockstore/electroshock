import { pick, norm, extractInt } from './utils';

/**
 * Acceso normalizado a specs de producto: unica fuente de verdad para leer
 * campos heterogeneos (specifications/specs/compatibility) del catalogo.
 * Extraido de compatibilityEngine.js sin cambios de logica.
 */

export const FORM_FACTOR_HIERARCHY = {
  'MINIITX': 1,
  'ITX': 1,
  'MICROATX': 2,
  'MATX': 2,
  'ATX': 3,
  'EATX': 4,
  'EXTENDEDATX': 4,
};


export function normSocket(val) {
  if (!val) return null;
  let s = norm(val).replace(/[\s\-_]/g, '');
  s = s.replace(/^FCLGA/, 'LGA');
  return s;
}

export function ramTypesMatch(a, b) {
  if (!a || !b) return false;
  const setA = new Set(String(a).toUpperCase().split('/').map(s => s.replace(/[\s\-_]/g, '')).filter(Boolean));
  const setB = new Set(String(b).toUpperCase().split('/').map(s => s.replace(/[\s\-_]/g, '')).filter(Boolean));
  for (const t of setA) if (setB.has(t)) return true;
  return false;
}

export function normFF(val) {
  if (!val) return null;
  return norm(val).replace(/[\s\-_]/g, '');
}

export function getSocket(p) {
  const raw = pick(p,
    'specifications.Socket', 'specifications.socket',
    'specs.Socket', 'specs.socket',
    'socket', 'Socket',
    'compatibility.socket', 'compatibility.Socket',
  );
  return normSocket(raw);
}

export function getRAMType(p) {
  const raw = pick(p,
    'ddrType',
    'specifications.tipoMemoriaRAM', 'specifications.memoriaRAM',
    'specifications.MemoriaSoportada', 'specifications.Tipo memoria',
    'specifications.tipo', 'specifications.tipoMemoria',
    'specs.tipoMemoriaRAM', 'specs.memoriaRAM', 'specs.tipo',
    'compatibility.memoriaRAM', 'compatibility.tipoMemoriaRAM',
    'compatibility.tipo',
  );
  if (!raw) return null;
  return String(raw).toUpperCase().split('/').map(s => s.replace(/[\s\-_]/g, '')).filter(Boolean).join('/');
}

export function getRAMFormat(p) {
  const raw = norm(pick(p,
    'compatibility.formato',
    'specifications.formato', 'specifications.formatoMemoriaRAM',
    'specs.formato',
  ));
  
  const nameHasSODIMM = p.name && norm(p.name).includes('SODIMM');
  
  if (!raw && !nameHasSODIMM) return 'DIMM';
  
  if ((raw && (raw.includes('SODIMM') || raw.includes('SO-DIMM'))) || nameHasSODIMM) {
    return 'SODIMM';
  }
  
  return 'DIMM';
}

export function getRAMSpeed(p) {
  return extractInt(pick(p,
    'specifications.Velocidad', 'specifications.velocidad',
    'specifications.speed', 'specifications.frecuencia',
    'compatibility.velocidad', 'compatibility.speed',
    'specs.velocidad', 'specs.speed',
    'speed', 'frecuencia',
  ));
}

export function getMBMaxRAMSpeed(p) {
  const raw = pick(p,
    'specifications.velocidadRAMSoportada', 'specifications.maxRAMSpeed',
    'specifications.velocidadMaxRAM',
    'compatibility.maxRAMSpeed', 'compatibility.velocidadMaxRAM',
    'specs.maxRAMSpeed',
  );
  if (!raw) return null;
  if (Array.isArray(raw)) return raw.map(Number);
  return String(raw).split(/[,;]/).map(v => extractInt(v)).filter(Boolean);
}

export function getMBMaxRAMCapacity(p) {
  return extractInt(pick(p,
    'specifications.capacidadMaximaRAM', 'specifications.memoriaMaxima',
    'specifications.CapacidadMaximaRAM',
    'compatibility.maxRAMCapacity', 'compatibility.maxMemoria',
    'specs.maxRAMCapacity',
  ));
}

export function getMBRAMSlots(p) {
  return extractInt(pick(p,
    'specifications.slotsMemoria', 'specifications.SlotsRAM',
    'specifications.ramSlots', 'specifications.slots',
    'compatibility.ramSlots', 'compatibility.slots',
    'specs.ramSlots',
  ));
}

export function getRAMCapacityGB(p) {
  return extractInt(pick(p,
    'specifications.capacidadTotal', 'specifications.capacidad',
    'specifications.capacidadGB',
    'compatibility.capacidad',
    'specs.capacidad',
    'capacidad',
  ));
}

export function getCPUTDP(p) {
  return extractInt(pick(p,
    'compatibility.tdp', 'specifications.tdp',
    'specs.tdp', 'tdp',
  ));
}

export function getCoolerMaxTDP(p) {
  return extractInt(pick(p,
    'specifications.TDP', 'specifications.tdpSoportado',
    'specifications.maxTDP', 'specifications.tdpMax',
    'compatibility.maxTDP', 'compatibility.tdpMax',
    'specs.maxTDP',
  ));
}

export function getCoolerSockets(p) {
  const intel = pick(p, 'specifications.Socket Intel', 'specifications.socketIntel');
  const amd = pick(p, 'specifications.Socket AMD', 'specifications.socketAMD');
  if (intel || amd) {
    const combined = [intel, amd].filter(Boolean).join('/');
    return String(combined).split(/[,;/]/).map(normSocket).filter(Boolean);
  }
  const raw = pick(p,
    'specifications.compatibilidadSocket', 'specifications.Socket',
    'specifications.sockets', 'specifications.socketsSoportados',
    'compatibility.sockets', 'compatibility.socketsSoportados',
    'specs.sockets',
  );
  if (!raw) return null;
  if (Array.isArray(raw)) return raw.map(normSocket);
  return String(raw).split(/[,;/]/).map(normSocket).filter(Boolean);
}

export function getPSUCapacity(p) {
  return extractInt(pick(p,
    'specifications.Potencia', 'specifications.potencia',
    'specifications.capacidad',
    'compatibility.capacidad_watts',
    'specs.capacidad_watts',
    'capacidad_watts', 'potencia',
  ));
}

export function getPSUPCIeConnectors(p) {
  const raw = pick(p,
    'compatibility.conectoresPCIe', 'specifications.conectoresPCIe',
    'specs.conectoresPCIe',
  );
  if (!raw) return null;
  if (Array.isArray(raw)) return raw;
  return String(raw).split(/[,;]/).map(s => s.trim()).filter(Boolean);
}

export function getGPUPCIeConnectors(p) {
  const raw = pick(p,
    'compatibility.conectoresPCIe', 'specifications.conectoresPCIe',
    'specs.conectoresPCIe',
  );
  if (!raw) return null;
  if (Array.isArray(raw)) return raw;
  return String(raw).split(/[,;]/).map(s => s.trim()).filter(Boolean);
}

export function getChipset(p) {
  const raw = pick(p,
    'specifications.Chipset', 'specifications.chipset',
    'specs.Chipset',
    'compatibility.chipset',
  );
  if (!raw) return null;
  const m = String(raw).toUpperCase().match(/([A-Z]+\d+[A-Z]*)/);
  return m ? m[1] : norm(raw).replace(/[\s\-_]/g, '');
}

export function getCPUChipsets(p) {
  const raw = pick(p, 'compatibility.chipsetsCompatibles');
  if (!raw) return null;
  if (Array.isArray(raw)) return raw.map(s => String(s).toUpperCase().replace(/[\s\-_]/g, ''));
  return String(raw).split(/[,;/]/).map(s => s.toUpperCase().replace(/[\s\-_]/g, '')).filter(Boolean);
}

export function checkChipset(cpu, mb) {
  if (!cpu || !mb) return null;
  const chipset = getChipset(mb);
  const supported = getCPUChipsets(cpu);
  if (!chipset || !supported || supported.length === 0) return null;
  if (supported.includes(chipset)) {
    return MSG.ok(`Chipset ${chipset} validado para este procesador`);
  }
  return MSG.warn(`Chipset ${chipset} fuera de la lista validada [${supported.join(', ')}] — puede requerir actualizar BIOS`);
}

export function getFormFactor(p) {
  const raw = norm(pick(p,
    'compatibility.formFactor', 'compatibility.formato',
    'specifications.formFactor', 'specifications.formato',
    'specs.formFactor',
    'formFactor', 'formato',
  ));
  if (!raw) return null;
  return normFF(raw);
}

export function getMBM2Slots(p) {
  return extractInt(pick(p,
    'compatibility.slotsM2', 'specifications.slotsM2',
    'specs.slotsM2',
  ));
}

export function getMBSATAPorts(p) {
  return extractInt(pick(p,
    'compatibility.puertosSATA', 'specifications.puertosSATA',
    'specs.puertosSATA',
  ));
}
export function getIntegratedGraphics(p) {
  return pick(p, 'compatibility.graficosIntegrados', 'specifications.graficosIntegrados');
}

export const MSG = {
  ok:   (msg) => ({ type: 'ok',      icon: '✓', text: msg }),
  warn: (msg) => ({ type: 'warning', icon: '⚠', text: msg }),
  err:  (msg) => ({ type: 'error',   icon: '✗', text: msg }),
  info: (msg) => ({ type: 'info',    icon: 'ℹ', text: msg }),
};
