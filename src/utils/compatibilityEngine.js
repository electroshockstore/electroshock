import { pick, norm, extractInt } from './compatibility/utils';
import {
  getPowerConsumption,
  getStorageInterface,
  calculateTotalPowerConsumption,
  getPsuRequirements,
} from './compatibility/powerCalculator';

export { calculateTotalPowerConsumption };

const FORM_FACTOR_HIERARCHY = {
  'MINIITX': 1,
  'ITX': 1,
  'MICROATX': 2,
  'MATX': 2,
  'ATX': 3,
  'EATX': 4,
  'EXTENDEDATX': 4,
};


function normSocket(val) {
  if (!val) return null;
  let s = norm(val).replace(/[\s\-_]/g, '');
  s = s.replace(/^FCLGA/, 'LGA');
  return s;
}

function ramTypesMatch(a, b) {
  if (!a || !b) return false;
  const setA = new Set(String(a).toUpperCase().split('/').map(s => s.replace(/[\s\-_]/g, '')).filter(Boolean));
  const setB = new Set(String(b).toUpperCase().split('/').map(s => s.replace(/[\s\-_]/g, '')).filter(Boolean));
  for (const t of setA) if (setB.has(t)) return true;
  return false;
}

function normFF(val) {
  if (!val) return null;
  return norm(val).replace(/[\s\-_]/g, '');
}

function getSocket(p) {
  const raw = pick(p,
    'specifications.Socket', 'specifications.socket',
    'specs.Socket', 'specs.socket',
    'socket', 'Socket',
    'compatibility.socket', 'compatibility.Socket',
  );
  return normSocket(raw);
}

function getRAMType(p) {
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

function getRAMFormat(p) {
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

function getRAMSpeed(p) {
  return extractInt(pick(p,
    'specifications.Velocidad', 'specifications.velocidad',
    'specifications.speed', 'specifications.frecuencia',
    'compatibility.velocidad', 'compatibility.speed',
    'specs.velocidad', 'specs.speed',
    'speed', 'frecuencia',
  ));
}

function getMBMaxRAMSpeed(p) {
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

function getMBMaxRAMCapacity(p) {
  return extractInt(pick(p,
    'specifications.capacidadMaximaRAM', 'specifications.memoriaMaxima',
    'specifications.CapacidadMaximaRAM',
    'compatibility.maxRAMCapacity', 'compatibility.maxMemoria',
    'specs.maxRAMCapacity',
  ));
}

function getMBRAMSlots(p) {
  return extractInt(pick(p,
    'specifications.slotsMemoria', 'specifications.SlotsRAM',
    'specifications.ramSlots', 'specifications.slots',
    'compatibility.ramSlots', 'compatibility.slots',
    'specs.ramSlots',
  ));
}

function getRAMCapacityGB(p) {
  return extractInt(pick(p,
    'specifications.capacidadTotal', 'specifications.capacidad',
    'specifications.capacidadGB',
    'compatibility.capacidad',
    'specs.capacidad',
    'capacidad',
  ));
}

function getCPUTDP(p) {
  return extractInt(pick(p,
    'compatibility.tdp', 'specifications.tdp',
    'specs.tdp', 'tdp',
  ));
}

function getCoolerMaxTDP(p) {
  return extractInt(pick(p,
    'specifications.TDP', 'specifications.tdpSoportado',
    'specifications.maxTDP', 'specifications.tdpMax',
    'compatibility.maxTDP', 'compatibility.tdpMax',
    'specs.maxTDP',
  ));
}

function getCoolerSockets(p) {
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

function getPSUCapacity(p) {
  return extractInt(pick(p,
    'specifications.Potencia', 'specifications.potencia',
    'specifications.capacidad',
    'compatibility.capacidad_watts',
    'specs.capacidad_watts',
    'capacidad_watts', 'potencia',
  ));
}

function getPSUPCIeConnectors(p) {
  const raw = pick(p,
    'compatibility.conectoresPCIe', 'specifications.conectoresPCIe',
    'specs.conectoresPCIe',
  );
  if (!raw) return null;
  if (Array.isArray(raw)) return raw;
  return String(raw).split(/[,;]/).map(s => s.trim()).filter(Boolean);
}

function getGPUPCIeConnectors(p) {
  const raw = pick(p,
    'compatibility.conectoresPCIe', 'specifications.conectoresPCIe',
    'specs.conectoresPCIe',
  );
  if (!raw) return null;
  if (Array.isArray(raw)) return raw;
  return String(raw).split(/[,;]/).map(s => s.trim()).filter(Boolean);
}

function getChipset(p) {
  const raw = pick(p,
    'specifications.Chipset', 'specifications.chipset',
    'specs.Chipset',
    'compatibility.chipset',
  );
  if (!raw) return null;
  const m = String(raw).toUpperCase().match(/([A-Z]+\d+[A-Z]*)/);
  return m ? m[1] : norm(raw).replace(/[\s\-_]/g, '');
}

function getCPUChipsets(p) {
  const raw = pick(p, 'compatibility.chipsetsCompatibles');
  if (!raw) return null;
  if (Array.isArray(raw)) return raw.map(s => String(s).toUpperCase().replace(/[\s\-_]/g, ''));
  return String(raw).split(/[,;/]/).map(s => s.toUpperCase().replace(/[\s\-_]/g, '')).filter(Boolean);
}

function checkChipset(cpu, mb) {
  if (!cpu || !mb) return null;
  const chipset = getChipset(mb);
  const supported = getCPUChipsets(cpu);
  if (!chipset || !supported || supported.length === 0) return null;
  if (supported.includes(chipset)) {
    return MSG.ok(`Chipset ${chipset} validado para este procesador`);
  }
  return MSG.warn(`Chipset ${chipset} fuera de la lista validada [${supported.join(', ')}] — puede requerir actualizar BIOS`);
}

function getFormFactor(p) {
  const raw = norm(pick(p,
    'compatibility.formFactor', 'compatibility.formato',
    'specifications.formFactor', 'specifications.formato',
    'specs.formFactor',
    'formFactor', 'formato',
  ));
  if (!raw) return null;
  return normFF(raw);
}

function getMBM2Slots(p) {
  return extractInt(pick(p,
    'compatibility.slotsM2', 'specifications.slotsM2',
    'specs.slotsM2',
  ));
}

function getMBSATAPorts(p) {
  return extractInt(pick(p,
    'compatibility.puertosSATA', 'specifications.puertosSATA',
    'specs.puertosSATA',
  ));
}

const MSG = {
  ok:   (msg) => ({ type: 'ok',      icon: '✓', text: msg }),
  warn: (msg) => ({ type: 'warning', icon: '⚠', text: msg }),
  err:  (msg) => ({ type: 'error',   icon: '✗', text: msg }),
  info: (msg) => ({ type: 'info',    icon: 'ℹ', text: msg }),
};

function toLegacyReasons(messages) {
  return messages.map(m => `${m.icon} ${m.text}`);
}

function validateCPU(pcBuild, cpu) {
  const messages = [];
  let compatible = true;

  const cpuSocket  = getSocket(cpu);
  const cpuRAMType = getRAMType(cpu);
  const cpuTDP     = getCPUTDP(cpu);

  if (pcBuild.motherboard) {
    const mbSocket = getSocket(pcBuild.motherboard);
    if (!cpuSocket) {
      messages.push(MSG.warn('Socket del procesador no especificado'));
    } else if (!mbSocket) {
      messages.push(MSG.warn('Socket del motherboard no especificado'));
    } else if (cpuSocket === mbSocket) {
      messages.push(MSG.ok(`Socket ${cpuSocket} — compatible con el motherboard`));
      const chipsetMsg = checkChipset(cpu, pcBuild.motherboard);
      if (chipsetMsg) messages.push(chipsetMsg);
    } else {
      compatible = false;
      messages.push(MSG.err(`Socket incompatible: procesador ${cpuSocket} / motherboard ${mbSocket}`));
    }
  } else if (cpuSocket) {
    messages.push(MSG.info(`Socket: ${cpuSocket}`));
  }

  if (pcBuild.ram.length > 0) {
    const ramType = getRAMType(pcBuild.ram[0]);
    if (cpuRAMType && ramType && !ramTypesMatch(cpuRAMType, ramType)) {
      compatible = false;
      messages.push(MSG.err(`Incompatibilidad de RAM: procesador soporta ${cpuRAMType}, tienes ${ramType}`));
    } else if (cpuRAMType && ramType && ramTypesMatch(cpuRAMType, ramType)) {
      messages.push(MSG.ok(`Tipo de RAM ${ramType} compatible`));
    }
  } else if (cpuRAMType) {
    messages.push(MSG.info(`Requiere RAM ${cpuRAMType}`));
  }

  if (pcBuild.cooling && cpuTDP) {
    const maxTDP = getCoolerMaxTDP(pcBuild.cooling);
    if (maxTDP && cpuTDP > maxTDP) {
      compatible = false;
      messages.push(MSG.err(`Refrigeración insuficiente: procesador ${cpuTDP}W TDP / cooler soporta hasta ${maxTDP}W`));
    } else if (maxTDP) {
      messages.push(MSG.ok(`Refrigeración adecuada (TDP ${cpuTDP}W ≤ ${maxTDP}W)`));
    }
  } else if (cpuTDP) {
    messages.push(MSG.info(`TDP: ${cpuTDP}W`));
  }

  const iGPU = pick(cpu, 'compatibility.graficosIntegrados', 'specifications.graficosIntegrados');
  if (iGPU && iGPU !== 'No' && iGPU !== false) {
    messages.push(MSG.ok('Incluye gráficos integrados'));
  } else if (iGPU === 'No' || iGPU === false) {
    messages.push(MSG.info('Requiere GPU dedicada'));
  }

  return { compatible, messages };
}

function validateMotherboard(pcBuild, mb) {
  const messages = [];
  let compatible = true;

  const mbSocket   = getSocket(mb);
  const mbRAMType  = getRAMType(mb);
  const mbFF       = getFormFactor(mb);
  const mbRAMSlots = getMBRAMSlots(mb);
  const mbMaxRAM   = getMBMaxRAMCapacity(mb);

  if (pcBuild.cpu) {
    const cpuSocket = getSocket(pcBuild.cpu);
    if (!mbSocket) {
      messages.push(MSG.warn('Socket del motherboard no especificado'));
    } else if (!cpuSocket) {
      messages.push(MSG.warn('Socket del procesador no especificado'));
    } else if (mbSocket === cpuSocket) {
      messages.push(MSG.ok(`Socket ${mbSocket} — compatible con el procesador`));
      const chipsetMsg = checkChipset(pcBuild.cpu, mb);
      if (chipsetMsg) messages.push(chipsetMsg);
    } else {
      compatible = false;
      messages.push(MSG.err(`Socket incompatible: motherboard ${mbSocket} / procesador ${cpuSocket}`));
    }
  } else if (mbSocket) {
    messages.push(MSG.info(`Socket: ${mbSocket}`));
  }

  if (pcBuild.ram.length > 0) {
    const ramType = getRAMType(pcBuild.ram[0]);
    if (mbRAMType && ramType) {
      if (ramTypesMatch(mbRAMType, ramType)) {
        messages.push(MSG.ok(`Tipo de RAM ${ramType} compatible`));
      } else {
        compatible = false;
        messages.push(MSG.err(`RAM incompatible: motherboard requiere ${mbRAMType}, tienes ${ramType}`));
      }
    }
  } else if (mbRAMType && !pcBuild.cpu) {
    messages.push(MSG.info(`Soporta ${mbRAMType}`));
  }

  if (pcBuild.ram.length > 0 && mbRAMSlots != null) {
    if (pcBuild.ram.length > mbRAMSlots) {
      compatible = false;
      messages.push(MSG.err(`Demasiados módulos de RAM: motherboard tiene ${mbRAMSlots} slots, intentas instalar ${pcBuild.ram.length}`));
    } else {
      messages.push(MSG.info(`Usando ${pcBuild.ram.length} de ${mbRAMSlots} slots de RAM`));
    }

    if (mbMaxRAM != null) {
      const totalRAMGB = pcBuild.ram.reduce((acc, r) => acc + (getRAMCapacityGB(r) || 0), 0);
      if (totalRAMGB > mbMaxRAM) {
        compatible = false;
        messages.push(MSG.err(`Capacidad de RAM excedida: máximo ${mbMaxRAM}GB, estás instalando ${totalRAMGB}GB`));
      } else if (totalRAMGB > 0) {
        messages.push(MSG.ok(`${totalRAMGB}GB de RAM — dentro del límite de ${mbMaxRAM}GB`));
      }
    }
  }

  if (pcBuild.case) {
    const caseFF = getFormFactor(pcBuild.case);
    if (mbFF && caseFF) {
      const mbLevel   = FORM_FACTOR_HIERARCHY[mbFF]   ?? 0;
      const caseLevel = FORM_FACTOR_HIERARCHY[caseFF] ?? 0;
      if (mbLevel > caseLevel) {
        compatible = false;
        messages.push(MSG.err(`Form factor incompatible: motherboard ${mbFF} no cabe en gabinete ${caseFF}`));
      } else {
        messages.push(MSG.ok(`Form factor ${mbFF} compatible con gabinete ${caseFF}`));
      }
    }
  } else if (mbFF) {
    messages.push(MSG.info(`Form factor: ${mbFF}`));
  }

  if (mbFF) {
    const usedM2 = pcBuild.storage.filter(s => {
      const iface = getStorageInterface(s);
      return iface && (iface.includes('M.2') || iface.includes('NVME') || iface.includes('M2'));
    }).length;
    const m2Slots = getMBM2Slots(mb);
    if (m2Slots != null && usedM2 > 0) {
      if (usedM2 > m2Slots) {
        compatible = false;
        messages.push(MSG.err(`No hay suficientes slots M.2: disponibles ${m2Slots}, necesarios ${usedM2}`));
      } else {
        messages.push(MSG.ok(`Slots M.2: ${usedM2} de ${m2Slots} usados`));
      }
    }
  }

  return { compatible, messages };
}

function validateRAM(pcBuild, ram) {
  const messages = [];
  let compatible = true;

  const ramType   = getRAMType(ram);
  const ramFormat = getRAMFormat(ram);
  const ramSpeed  = getRAMSpeed(ram);

  if (ramFormat === 'SODIMM') {
    compatible = false;
    messages.push(MSG.err('Solo para notebooks'));
    return { compatible, messages };
  }

  let checkedAny = false;
  let typeOk = false;

  if (pcBuild.cpu) {
    const cpuRAMType = getRAMType(pcBuild.cpu);
    if (cpuRAMType && ramType) {
      checkedAny = true;
      if (!ramTypesMatch(cpuRAMType, ramType)) {
        compatible = false;
        messages.push(MSG.err(`Incompatible con el procesador: CPU requiere ${cpuRAMType}, este módulo es ${ramType}`));
      } else {
        typeOk = true;
      }
    }
  }

  if (pcBuild.motherboard) {
    const mbRAMType = getRAMType(pcBuild.motherboard);
    if (mbRAMType && ramType) {
      checkedAny = true;
      if (!ramTypesMatch(mbRAMType, ramType)) {
        compatible = false;
        messages.push(MSG.err(`Incompatible con el motherboard: requiere ${mbRAMType}, este módulo es ${ramType}`));
      } else {
        typeOk = true;
      }
    }

    const maxSpeeds = getMBMaxRAMSpeed(pcBuild.motherboard);
    if (ramSpeed && maxSpeeds && maxSpeeds.length > 0) {
      const maxSupported = Math.max(...maxSpeeds);
      if (ramSpeed > maxSupported) {
        messages.push(MSG.warn(`RAM a ${ramSpeed}MHz supera el máximo del motherboard (${maxSupported}MHz); funcionará a menor frecuencia`));
      } else {
        messages.push(MSG.ok(`Velocidad ${ramSpeed}MHz soportada por el motherboard`));
      }
    }

    const slots = getMBRAMSlots(pcBuild.motherboard);
    if (slots != null) {
      const existingCount = pcBuild.ram.length;
      if (existingCount >= slots) {
        compatible = false;
        messages.push(MSG.err(`No hay slots disponibles: motherboard tiene ${slots} slots y ya están ocupados`));
      } else {
        messages.push(MSG.info(`Slots disponibles: ${slots - existingCount - 1} restantes tras esta adición`));
      }
    }

    const maxCap = getMBMaxRAMCapacity(pcBuild.motherboard);
    if (maxCap != null) {
      const currentGB  = pcBuild.ram.reduce((acc, r) => acc + (getRAMCapacityGB(r) || 0), 0);
      const newModGB   = getRAMCapacityGB(ram) || 0;
      const totalAfter = currentGB + newModGB;
      if (totalAfter > maxCap) {
        compatible = false;
        messages.push(MSG.err(`Capacidad excedida: instalar este módulo llevaría la RAM a ${totalAfter}GB (máximo ${maxCap}GB)`));
      }
    }
  }

  if (typeOk && compatible) {
    messages.push(MSG.ok(`Tipo ${ramType} — compatible`));
  }

  if (!checkedAny && ramType) {
    messages.push(MSG.info(`Tipo: ${ramType}${ramSpeed ? ` @ ${ramSpeed}MHz` : ''}`));
  }

  return { compatible, messages };
}

function validateGPU(pcBuild, gpu) {
  const messages = [];
  let compatible = true;

  if (pcBuild.psu) {
    const required  = getGPUPCIeConnectors(gpu);
    const available = getPSUPCIeConnectors(pcBuild.psu);
    if (required && available) {
      if (required.length > available.length) {
        messages.push(MSG.warn(`La GPU requiere ${required.length} conectores PCIe; verifica que la PSU los provea`));
      } else {
        messages.push(MSG.ok('Conectores PCIe disponibles en la PSU'));
      }
    }
  }

  const gpuConsumption = getPowerConsumption(gpu);
  if (gpuConsumption) {
    messages.push(MSG.info(`Consumo: ${gpuConsumption}W`));
  }

  return { compatible, messages };
}

function validateCooling(pcBuild, cooler) {
  const messages = [];
  let compatible = true;

  const maxTDP      = getCoolerMaxTDP(cooler);
  const coolerSockets = getCoolerSockets(cooler);

  if (pcBuild.cpu) {
    const cpuTDP    = getCPUTDP(pcBuild.cpu);
    const cpuSocket = getSocket(pcBuild.cpu);

    if (maxTDP && cpuTDP) {
      if (cpuTDP > maxTDP) {
        compatible = false;
        messages.push(MSG.err(`TDP insuficiente: CPU ${cpuTDP}W / cooler soporta ${maxTDP}W máximo`));
      } else {
        const margin = Math.round(((maxTDP - cpuTDP) / maxTDP) * 100);
        messages.push(MSG.ok(`TDP adecuado: ${cpuTDP}W CPU / ${maxTDP}W cooler (${margin}% de margen)`));
      }
    } else if (maxTDP) {
      messages.push(MSG.info(`TDP máximo soportado: ${maxTDP}W`));
    }

    if (coolerSockets && cpuSocket) {
      const socketMatch = coolerSockets.some(s => s === cpuSocket);
      if (!socketMatch) {
        compatible = false;
        messages.push(MSG.err(`Socket no soportado: cooler compatible con [${coolerSockets.join(', ')}], CPU usa ${cpuSocket}`));
      } else {
        messages.push(MSG.ok(`Socket ${cpuSocket} soportado por este cooler`));
      }
    }
  } else {
    if (maxTDP) messages.push(MSG.info(`TDP máximo: ${maxTDP}W`));
    if (coolerSockets) messages.push(MSG.info(`Sockets: ${coolerSockets.join(', ')}`));
  }

  return { compatible, messages };
}

function validateStorage(pcBuild, storage) {
  const messages = [];
  let compatible = true;

  const iface = getStorageInterface(storage);
  if (!iface) {
    messages.push(MSG.info('Interfaz de almacenamiento no especificada'));
    return { compatible, messages };
  }

  const isNVMe = iface.includes('NVME') || iface.includes('M.2') || iface.includes('M2');
  const isSATA = iface.includes('SATA');

  if (pcBuild.motherboard) {
    if (isNVMe) {
      const m2Slots = getMBM2Slots(pcBuild.motherboard);
      const usedM2  = pcBuild.storage.filter(s => {
        const si = getStorageInterface(s);
        return si && (si.includes('NVME') || si.includes('M.2') || si.includes('M2'));
      }).length;

      if (m2Slots != null) {
        const remaining = m2Slots - usedM2;
        if (remaining <= 0) {
          compatible = false;
          messages.push(MSG.err(`Sin slots M.2 disponibles (${m2Slots} ocupados)`));
        } else {
          messages.push(MSG.ok(`Slot M.2 disponible (${remaining - 1} restantes tras esta adición)`));
        }
      } else {
        messages.push(MSG.info(`Interfaz: ${iface}`));
      }
    }

    if (isSATA) {
      const sataPorts = getMBSATAPorts(pcBuild.motherboard);
      const usedSATA  = pcBuild.storage.filter(s => {
        const si = getStorageInterface(s);
        return si && si.includes('SATA');
      }).length;

      if (sataPorts != null) {
        const remaining = sataPorts - usedSATA;
        if (remaining <= 0) {
          compatible = false;
          messages.push(MSG.err(`Sin puertos SATA disponibles (${sataPorts} ocupados)`));
        } else {
          messages.push(MSG.ok(`Puerto SATA disponible (${remaining - 1} restantes tras esta adición)`));
        }
      } else {
        messages.push(MSG.info(`Interfaz: ${iface}`));
      }
    }
  } else {
    messages.push(MSG.info(`Interfaz: ${iface}`));
  }

  return { compatible, messages };
}

function validatePSU(pcBuild, psu) {
  const messages = [];
  let compatible = true;

  const psuCapacity    = getPSUCapacity(psu);
  const {
    consumption: totalConsumption,
    spikeFactor,
    minRequired,
    recommended: recommendedMargin,
  } = getPsuRequirements(pcBuild);

  if (!psuCapacity) {
    messages.push(MSG.warn('Potencia de la fuente no especificada — verifica manualmente'));
    return { compatible: true, messages };
  }

  if (totalConsumption === 0) {
    messages.push(MSG.info(`Capacidad: ${psuCapacity}W (agrega componentes para calcular consumo)`));
    return { compatible: true, messages };
  }

  if (psuCapacity < minRequired) {
    compatible = false;
    messages.push(MSG.err(`Potencia insuficiente: sistema requiere ~${minRequired}W, la fuente provee ${psuCapacity}W`));
    messages.push(MSG.info(`Consumo estimado: ${totalConsumption}W (factor picos x${spikeFactor.toFixed(2)})`));
  } else if (psuCapacity < recommendedMargin) {
    messages.push(MSG.warn(`Potencia justa (${psuCapacity}W): funcional pero sin margen para upgrades`));
    messages.push(MSG.info(`Consumo estimado: ${totalConsumption}W · Mínimo seguro: ${minRequired}W`));
  } else {
    const efficiency = Math.round((totalConsumption / psuCapacity) * 100);
    messages.push(MSG.ok(`${psuCapacity}W — adecuada con margen de seguridad`));
    messages.push(MSG.info(`Consumo: ${totalConsumption}W (${efficiency}% de carga — zona de alta eficiencia)`));
  }

  return { compatible, messages };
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

  let result;

  const cat = norm(category) ?? '';

  if      (cat === 'PROCESADORES' || cat === 'CPU')              result = validateCPU(pcBuild, candidateProduct);
  else if (cat === 'MOTHERBOARDS' || cat === 'PLACA MADRE')      result = validateMotherboard(pcBuild, candidateProduct);
  else if (cat.includes('RAM') || cat.includes('MEMORIA'))       result = validateRAM(pcBuild, candidateProduct);
  else if (cat === 'GPU' || cat.includes('TARJETA DE VIDEO') || cat.includes('GRAFICA')) result = validateGPU(pcBuild, candidateProduct);
  else if (cat.includes('FUENTE') || cat === 'PSU')             result = validatePSU(pcBuild, candidateProduct);
  else if (cat.includes('COOLER') || cat.includes('REFRIGER'))  result = validateCooling(pcBuild, candidateProduct);
  else if (cat.includes('ALMACENAMIENTO') || cat.includes('STORAGE') || cat.includes('SSD') || cat.includes('HDD')) result = validateStorage(pcBuild, candidateProduct);
  else {
    result = { compatible: true, messages: [] };
  }

  const { compatible, messages } = result;

  const hasErrors   = messages.some(m => m.type === 'error');
  const hasWarnings = messages.some(m => m.type === 'warning');
  const hasOk       = messages.some(m => m.type === 'ok');

  let status = 'neutral';
  if (hasComponents) {
    if (hasErrors)        status = 'red';
    else if (hasWarnings) status = 'yellow';
    else if (hasOk)       status = 'green';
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
    { key: 'cpu',         label: 'Procesador',      category: 'Procesadores'     },
    { key: 'motherboard', label: 'Motherboard',      category: 'Motherboards'     },
    { key: 'gpu',         label: 'Tarjeta de video', category: 'GPU'              },
    { key: 'cooling',     label: 'Refrigeración',    category: 'Coolers'          },
    { key: 'psu',         label: 'Fuente de poder',  category: 'Fuentes'          },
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
      if (msg.type === 'error')   hasErrors   = true;
      if (msg.type === 'warning') hasWarnings = true;
      if (msg.type === 'error' || msg.type === 'warning') {
        issues.push({ component: label, message: msg });
      }
    }
  }

  for (const ram of (pcBuild.ram ?? [])) {
    const tempBuild = { ...pcBuild, ram: pcBuild.ram.filter(r => r !== ram) };
    const { messages } = checkCompatibility(tempBuild, ram, 'Memorias RAM');
    for (const msg of messages) {
      if (msg.type === 'error')   hasErrors   = true;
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