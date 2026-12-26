import { getMBM2Slots, getMBSATAPorts, MSG } from '../productSpecs';
import { getStorageInterface } from '../powerCalculator';

export function validateStorage(pcBuild, storage) {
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
