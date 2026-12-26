import { getPSUPCIeConnectors, getGPUPCIeConnectors, MSG } from '../productSpecs';
import { getPowerConsumption } from '../powerCalculator';

export function validateGPU(pcBuild, gpu) {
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
