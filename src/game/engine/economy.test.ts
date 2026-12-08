import { describe, expect, it } from 'vitest';
import { menu } from '../content/menu';
import { calculateUnitMargin, estimateDemand } from './economy';

describe('Tapri economy model', () => {
  const chai = menu.find((product) => product.id === 'kadak-chai')!;
  const base = { dayPart: 'morning' as const, weather: 'clear' as const, localEvent: 'none' as const, customerPreference: 1, sellingPrice: 10, referencePrice: 10, quality: 80, reputation: 50, competitorPressure: 0 };
  it('calculates transparent unit margin', () => expect(calculateUnitMargin(chai)).toBe(6));
  it('responds to weather and event context', () => {
    const normal = estimateDemand(chai, base);
    const rainy = estimateDemand(chai, { ...base, weather: 'rain', localEvent: 'cricket' });
    expect(rainy.expectedUnits).toBeGreaterThan(normal.expectedUnits);
  });
  it('does not produce negative demand at high prices and pressure', () => {
    const forecast = estimateDemand(chai, { ...base, sellingPrice: 50, competitorPressure: 1 });
    expect(forecast.expectedUnits).toBeGreaterThanOrEqual(0);
  });
});
