import { describe, it, expect } from 'vitest';
import {
  calculateTotalPowerConsumption,
  getPsuRequirements,
  evaluatePsu,
} from '../powerCalculator';
import { calculateTotalPowerConsumption as engineTotal } from '../../compatibilityEngine';

const build = {
  cpu: { specifications: { tdp: '65W' } },
  motherboard: {},
  ram: [{ specifications: {} }, { specifications: {} }],
  gpu: { specifications: { tdp: '250W' } },
  storage: [{ specifications: { interfaz: 'NVMe' } }],
  cooling: { specifications: {} },
  psu: null,
};

describe('calculateTotalPowerConsumption', () => {
  it('sums component power with no safety multiplier', () => {
    // cpu 65 + mb 50 + 2x ram 8 + gpu 250 + ssd 5 + cooling 10
    expect(calculateTotalPowerConsumption(build)).toBe(388);
  });

  it('does not use the motherboard estimate as a CPU fallback', () => {
    expect(calculateTotalPowerConsumption({ cpu: {} })).toBe(0);
  });

  it('counts HDD storage higher than SSD', () => {
    const hdd = { storage: [{ specifications: { interfaz: 'SATA HDD' } }] };
    const ssd = { storage: [{ specifications: { interfaz: 'SATA SSD' } }] };
    expect(calculateTotalPowerConsumption(hdd)).toBe(8);
    expect(calculateTotalPowerConsumption(ssd)).toBe(5);
  });
});

describe('getPsuRequirements', () => {
  it('applies the GPU spike factor and the 15% margin', () => {
    const req = getPsuRequirements(build);
    expect(req.consumption).toBe(388);
    expect(req.spikeFactor).toBe(1.45);
    expect(req.minRequired).toBe(563);
    expect(req.recommended).toBe(647);
  });
});

describe('evaluatePsu', () => {
  it('classifies insufficient, tight and optimal with the same thresholds', () => {
    expect(evaluatePsu(500, build).status).toBe('red');
    expect(evaluatePsu(600, build).status).toBe('yellow');
    expect(evaluatePsu(750, build).status).toBe('green');
  });

  it('returns unknown when there is no PSU or no consumption', () => {
    expect(evaluatePsu(0, build).status).toBe('unknown');
    expect(evaluatePsu(600, {}).status).toBe('unknown');
  });
});

describe('single source of truth', () => {
  it('compatibilityEngine delegates to the shared calculator', () => {
    expect(engineTotal(build)).toBe(calculateTotalPowerConsumption(build));
  });
});
