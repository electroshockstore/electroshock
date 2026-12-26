import { FORM_FACTOR_HIERARCHY, ramTypesMatch, getSocket, getRAMType, getMBMaxRAMCapacity, getMBRAMSlots, getRAMCapacityGB, checkChipset, getFormFactor, getMBM2Slots, MSG } from '../productSpecs';
import { getStorageInterface } from '../powerCalculator';

export function validateMotherboard(pcBuild, mb) {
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
