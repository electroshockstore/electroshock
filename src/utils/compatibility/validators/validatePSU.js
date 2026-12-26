import { getPSUCapacity, MSG } from '../productSpecs';
import { getPsuRequirements } from '../powerCalculator';

export function validatePSU(pcBuild, psu) {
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
