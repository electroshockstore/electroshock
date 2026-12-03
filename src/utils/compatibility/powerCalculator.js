import { pick, norm, extractInt } from './utils';

export const ESTIMATED_POWER = {
  motherboard: 50,
  ram_per_module: 4,
  storage_ssd: 5,
  storage_hdd: 8,
  cooling: 10,
  case_fans: 5,
};

export const GPU_SPIKE_FACTORS = [
  { threshold: 300, factor: 1.55 },
  { threshold: 200, factor: 1.45 },
  { threshold: 100, factor: 1.35 },
  { threshold: 0, factor: 1.25 },
];

const PSU_SAFETY_MARGIN = 1.15;

export function getPowerConsumption(p) {
  return extractInt(pick(p,
    'compatibility.consumo_watts', 'compatibility.tdp',
    'specifications.consumo_watts', 'specifications.tdp',
    'powerConsumption', 'tdp',
    'specs.consumo_watts', 'specs.tdp',
  )) || 0;
}

export function getStorageInterface(p) {
  return norm(pick(p,
    'compatibility.interfaz', 'specifications.interfaz',
    'specs.interfaz', 'interfaz',
  ));
}

export function calculateTotalPowerConsumption(pcBuild) {
  if (!pcBuild) return 0;

  let total = 0;

  if (pcBuild.cpu) total += getPowerConsumption(pcBuild.cpu);
  if (pcBuild.gpu) total += getPowerConsumption(pcBuild.gpu);
  if (pcBuild.motherboard) total += ESTIMATED_POWER.motherboard;
  if (pcBuild.cooling) {
    total += getPowerConsumption(pcBuild.cooling) || ESTIMATED_POWER.cooling;
  }

  total += (pcBuild.ram?.length ?? 0) * ESTIMATED_POWER.ram_per_module;

  for (const storage of (pcBuild.storage ?? [])) {
    const iface = getStorageInterface(storage);
    total += iface?.includes('HDD')
      ? ESTIMATED_POWER.storage_hdd
      : ESTIMATED_POWER.storage_ssd;
  }

  return total;
}

export function getPsuRequirements(pcBuild) {
  const consumption = calculateTotalPowerConsumption(pcBuild);
  const gpuConsumption = pcBuild?.gpu ? getPowerConsumption(pcBuild.gpu) : 0;
  const spikeFactor =
    GPU_SPIKE_FACTORS.find(({ threshold }) => gpuConsumption > threshold)?.factor ?? 1.25;
  const minRequired = Math.round(consumption * spikeFactor);
  const recommended = Math.round(consumption * spikeFactor * PSU_SAFETY_MARGIN);

  return { consumption, gpuConsumption, spikeFactor, minRequired, recommended };
}

export function evaluatePsu(psuWattage, pcBuild) {
  const requirements = getPsuRequirements(pcBuild);
  const { consumption, minRequired, recommended } = requirements;

  if (!psuWattage || consumption === 0) {
    return { status: 'unknown', message: '', ...requirements };
  }

  const margin = Math.round(((psuWattage - consumption) / consumption) * 100);

  if (psuWattage < minRequired) {
    return {
      status: 'red',
      message: `Incompatible: Esta fuente de ${psuWattage}W es insuficiente. El sistema requiere mínimo ${minRequired}W.`,
      ...requirements,
    };
  }

  if (psuWattage < recommended) {
    return {
      status: 'yellow',
      message: `Advertencia: Esta fuente de ${psuWattage}W es funcional pero limitada (${margin}% de margen). Se recomienda ${recommended}W para mayor estabilidad.`,
      ...requirements,
    };
  }

  return {
    status: 'green',
    message: `Óptima: Esta fuente de ${psuWattage}W es ideal para tu build (${margin}% de margen). Trabajará eficientemente.`,
    ...requirements,
  };
}
