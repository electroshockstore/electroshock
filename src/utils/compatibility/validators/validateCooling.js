import { getSocket, getCPUTDP, getCoolerMaxTDP, getCoolerSockets, MSG } from '../productSpecs';

export function validateCooling(pcBuild, cooler) {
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
