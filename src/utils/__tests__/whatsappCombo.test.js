import { describe, it, expect } from 'vitest';
import { buildComboMessage, buildComboWhatsAppUrl } from '../whatsappCombo';

const PHONE = '5491125718382';

const cpu = { id: 'cpu-1', name: 'Ryzen 5 5600', price: 150000 };
const ram1 = { id: 'ram-1', name: 'Kingston Fury 8GB', price: 30000 };
const ram2 = { id: 'ram-2', name: 'Kingston Fury 16GB', price: 55000 };
const ssd1 = { id: 'ssd-1', name: 'SSD NVMe 1TB', price: 90000 };
const ssd2 = { id: 'ssd-2', name: 'HDD 2TB', price: 70000 };

const build = {
  cpu,
  motherboard: null,
  ram: [ram1, ram2],
  gpu: null,
  psu: null,
  storage: [ssd1, ssd2],
  case: null,
  cooling: null,
  monitor: null,
};

const totalPrice = 395000;

describe('buildComboMessage', () => {
  it('lista todos los componentes, incluidos cada modulo de RAM y cada disco', () => {
    const message = buildComboMessage(build, totalPrice);

    for (const item of [cpu, ram1, ram2, ssd1, ssd2]) {
      expect(message).toContain(item.name);
    }
    expect(message.split('\n').filter((line) => line.startsWith('• '))).toHaveLength(5);
  });

  it('formatea el total con simbolo de moneda', () => {
    expect(buildComboMessage(build, 1234567)).toContain('$ 1.234.567');
  });

  it('ignora slots vacios y arrays vacios', () => {
    const message = buildComboMessage({ cpu, ram: [], storage: [], gpu: null }, 1000);
    expect(message.split('\n').filter((line) => line.startsWith('• '))).toHaveLength(1);
  });

  it('tolera builds nulos sin romper', () => {
    expect(() => buildComboMessage(null, 0)).not.toThrow();
    expect(buildComboMessage(undefined, 0).split('\n').filter((line) => line.startsWith('• '))).toHaveLength(0);
  });
});

describe('buildComboWhatsAppUrl', () => {
  it('codifica el mensaje una sola vez con encodeURIComponent', () => {
    const prefix = `https://wa.me/${PHONE}?text=`;
    const url = buildComboWhatsAppUrl(build, totalPrice, PHONE);

    expect(url.startsWith(prefix)).toBe(true);

    const encoded = url.slice(prefix.length);
    expect(encoded).not.toContain('\n');
    expect(encoded).not.toContain('%250A');
    expect(decodeURIComponent(encoded)).toBe(buildComboMessage(build, totalPrice));
  });
});
