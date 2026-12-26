import { ramTypesMatch, getRAMType, getRAMFormat, getRAMSpeed, getMBMaxRAMSpeed, getMBMaxRAMCapacity, getMBRAMSlots, getRAMCapacityGB, MSG } from '../productSpecs';

export function validateRAM(pcBuild, ram) {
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
