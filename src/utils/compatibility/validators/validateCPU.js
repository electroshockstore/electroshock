import { ramTypesMatch, getSocket, getRAMType, getCPUTDP, getCoolerMaxTDP, checkChipset, getIntegratedGraphics, MSG } from '../productSpecs';

export function validateCPU(pcBuild, cpu) {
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

  const iGPU = getIntegratedGraphics(cpu);
  if (iGPU && iGPU !== 'No' && iGPU !== false) {
    messages.push(MSG.ok('Incluye gráficos integrados'));
  } else if (iGPU === 'No' || iGPU === false) {
    messages.push(MSG.info('Requiere GPU dedicada'));
  }

  return { compatible, messages };
}
