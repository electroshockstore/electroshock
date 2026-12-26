import { safeStorage } from '../utils/storage/safeStorage.js';

const FLASH_SALE_VERSION = 1;
const STORAGE_KEY = `flash_sale_target_v${FLASH_SALE_VERSION}`;
const THREE_DAYS_MS = 3 * 24 * 60 * 60 * 1000;

const getTargetDate = () => {
  const stored = safeStorage.getItem(STORAGE_KEY);

  if (stored) {
    const storedDate = new Date(stored);
    if (!Number.isNaN(storedDate.getTime()) && storedDate.getTime() > Date.now()) {
      return storedDate.toISOString();
    }
  }

  const targetDate = new Date(Date.now() + THREE_DAYS_MS);
  safeStorage.setItem(STORAGE_KEY, targetDate.toISOString());

  return targetDate.toISOString();
};

export const flashSaleConfig = {
  targetDate: getTargetDate(),
  durationMs: THREE_DAYS_MS,

  products: [
    { id: 207, discountAmount: 20000 },
    { id: 1103, discountPercentage: 10 },
    { id: 806, discountPercentage: 16.50, stock: 2 }
  ],

  enabled: true
};
