import type { MenuProduct } from '../content/menu';

export type DayPart = 'morning' | 'midday' | 'afternoon' | 'evening';
export type Weather = 'clear' | 'hot' | 'rain' | 'cold';
export type DemandLevel = 'quiet' | 'steady' | 'busy' | 'rush';

export interface DemandContext {
  dayPart: DayPart;
  weather: Weather;
  localEvent: 'none' | 'college' | 'cricket' | 'wedding' | 'market';
  customerPreference: number; // 0.7–1.3, segment fit rather than probability
  sellingPrice: number;
  referencePrice: number;
  quality: number; // 0–100
  reputation: number; // 0–100
  competitorPressure: number; // 0–1
}

export interface DemandForecast { expectedUnits: number; level: DemandLevel; explanation: string[] }

const baseByDayPart: Record<DayPart, number> = { morning: 1.35, midday: 0.7, afternoon: 1.1, evening: 1.25 };
const weatherFit: Record<Weather, number> = { clear: 1, hot: 0.9, rain: 1.15, cold: 1.12 };
const eventFit: Record<DemandContext['localEvent'], number> = { none: 1, college: 1.2, cricket: 1.4, wedding: 1.35, market: 1.25 };

export function calculateUnitMargin(product: MenuProduct, sellingPrice = product.price) {
  return sellingPrice - product.ingredientCost;
}

export function estimateDemand(product: MenuProduct, context: DemandContext): DemandForecast {
  const reasons: string[] = [];
  let demand = baseByDayPart[context.dayPart];
  if (product.demand === context.dayPart || product.demand === 'all-day' || (product.demand === 'morning' && context.dayPart === 'morning') || (product.demand === 'afternoon' && context.dayPart === 'afternoon')) {
    demand *= 1.2;
    reasons.push('This item suits the time of day.');
  }
  demand *= weatherFit[context.weather];
  if (context.weather === 'rain' && product.category === 'Chai') reasons.push('Rain makes a hot cup more appealing.');
  demand *= eventFit[context.localEvent];
  if (context.localEvent !== 'none') reasons.push('A local event is bringing more people out.');
  demand *= Math.max(0.65, Math.min(1.35, context.customerPreference));
  const priceIndex = context.sellingPrice / Math.max(1, context.referencePrice);
  const priceFactor = Math.max(0.55, Math.min(1.25, 1.18 - (priceIndex - 1) * 1.65));
  demand *= priceFactor;
  if (priceIndex > 1.08) reasons.push('The higher price may put off some customers.');
  if (priceIndex < 0.95) reasons.push('The lower price makes the item more accessible.');
  demand *= 0.72 + Math.max(0, Math.min(100, context.quality)) / 180;
  demand *= 0.8 + Math.max(0, Math.min(100, context.reputation)) / 250;
  demand *= 1 - Math.max(0, Math.min(1, context.competitorPressure)) * 0.28;
  if (context.competitorPressure > 0.45) reasons.push('A nearby competitor is drawing some attention.');
  const expectedUnits = Math.max(0, Math.round(demand * 5));
  const level: DemandLevel = expectedUnits >= 12 ? 'rush' : expectedUnits >= 8 ? 'busy' : expectedUnits >= 4 ? 'steady' : 'quiet';
  if (reasons.length === 0) reasons.push('Demand looks close to a normal day.');
  return { expectedUnits, level, explanation: reasons.slice(0, 3) };
}
