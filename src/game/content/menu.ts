export interface MenuProduct {
  id: string;
  name: string;
  category: 'Chai' | 'Bread' | 'Snacks' | 'Eggs' | 'Specials';
  price: number;
  ingredientCost: number;
  prepSeconds: number;
  freshnessHours: number;
  demand: 'morning' | 'all-day' | 'afternoon' | 'event';
  qualityPotential: number;
  ingredients: string[];
  initiallyAvailable: boolean;
}

export interface StockOffer { item: string; label: string; quantity: number; cost: number }
export const stockOffers: StockOffer[] = [
  { item: 'milk', label: 'Milk', quantity: 8, cost: 24 },
  { item: 'tea', label: 'Tea leaves', quantity: 8, cost: 28 },
  { item: 'sugar', label: 'Sugar', quantity: 12, cost: 6 },
  { item: 'gingerSpice', label: 'Ginger & masala', quantity: 8, cost: 16 },
  { item: 'bread', label: 'Bread', quantity: 8, cost: 20 },
  { item: 'butter', label: 'Butter', quantity: 6, cost: 24 },
  { item: 'samosa', label: 'Samosas', quantity: 6, cost: 30 },
  { item: 'drySnacks', label: 'Khari & kachori', quantity: 8, cost: 24 },
  { item: 'eggs', label: 'Eggs', quantity: 6, cost: 30 },
  { item: 'oil', label: 'Cooking oil', quantity: 6, cost: 18 },
];

export const menu: MenuProduct[] = [
  { id: 'cutting-chai', name: 'Cutting Chai', category: 'Chai', price: 8, ingredientCost: 3, prepSeconds: 18, freshnessHours: 0.2, demand: 'all-day', qualityPotential: 78, ingredients: ['milk','tea','sugar'], initiallyAvailable: true },
  { id: 'kadak-chai', name: 'Kadak Chai', category: 'Chai', price: 10, ingredientCost: 4, prepSeconds: 22, freshnessHours: 0.2, demand: 'morning', qualityPotential: 90, ingredients: ['milk','tea','sugar'], initiallyAvailable: true },
  { id: 'masala-chai', name: 'Masala Chai', category: 'Chai', price: 12, ingredientCost: 5, prepSeconds: 26, freshnessHours: 0.2, demand: 'all-day', qualityPotential: 92, ingredients: ['milk','tea','sugar','gingerSpice'], initiallyAvailable: true },
  { id: 'adrak-chai', name: 'Adrak Chai', category: 'Chai', price: 12, ingredientCost: 5, prepSeconds: 25, freshnessHours: 0.2, demand: 'morning', qualityPotential: 91, ingredients: ['milk','tea','sugar','gingerSpice'], initiallyAvailable: true },
  { id: 'bun-maska', name: 'Bun Maska', category: 'Bread', price: 15, ingredientCost: 7, prepSeconds: 20, freshnessHours: 8, demand: 'morning', qualityPotential: 84, ingredients: ['bread','butter'], initiallyAvailable: true },
  { id: 'butter-toast', name: 'Butter Toast', category: 'Bread', price: 12, ingredientCost: 5, prepSeconds: 24, freshnessHours: 6, demand: 'morning', qualityPotential: 82, ingredients: ['bread','butter'], initiallyAvailable: true },
  { id: 'malai-toast', name: 'Malai Toast', category: 'Bread', price: 18, ingredientCost: 8, prepSeconds: 28, freshnessHours: 4, demand: 'morning', qualityPotential: 89, ingredients: ['bread','milk'], initiallyAvailable: true },
  { id: 'samosa', name: 'Samosa', category: 'Snacks', price: 12, ingredientCost: 7, prepSeconds: 8, freshnessHours: 3, demand: 'afternoon', qualityPotential: 90, ingredients: ['samosa'], initiallyAvailable: true },
  { id: 'khari', name: 'Khari', category: 'Snacks', price: 8, ingredientCost: 4, prepSeconds: 5, freshnessHours: 48, demand: 'all-day', qualityPotential: 75, ingredients: ['drySnacks'], initiallyAvailable: true },
  { id: 'khasta-kachori', name: 'Khasta Kachori', category: 'Snacks', price: 15, ingredientCost: 8, prepSeconds: 9, freshnessHours: 5, demand: 'afternoon', qualityPotential: 88, ingredients: ['drySnacks','oil'], initiallyAvailable: true },
  { id: 'anda-garam', name: 'Anda Garam', category: 'Eggs', price: 14, ingredientCost: 7, prepSeconds: 45, freshnessHours: 1, demand: 'morning', qualityPotential: 83, ingredients: ['eggs','oil'], initiallyAvailable: true },
  { id: 'omelette-pav', name: 'Omelette Pav', category: 'Eggs', price: 22, ingredientCost: 11, prepSeconds: 70, freshnessHours: 1, demand: 'morning', qualityPotential: 90, ingredients: ['eggs','bread','oil'], initiallyAvailable: true },
  { id: 'chai-samosa-combo', name: 'Chai & Samosa', category: 'Specials', price: 18, ingredientCost: 9, prepSeconds: 24, freshnessHours: 1, demand: 'afternoon', qualityPotential: 89, ingredients: ['milk','tea','samosa'], initiallyAvailable: false },
  { id: 'monsoon-masala', name: 'Monsoon Masala Combo', category: 'Specials', price: 22, ingredientCost: 10, prepSeconds: 30, freshnessHours: 1, demand: 'event', qualityPotential: 93, ingredients: ['milk','tea','gingerSpice','samosa'], initiallyAvailable: false },
  { id: 'bazaar-breakfast', name: 'Bazaar Breakfast', category: 'Specials', price: 28, ingredientCost: 13, prepSeconds: 65, freshnessHours: 1, demand: 'morning', qualityPotential: 90, ingredients: ['milk','tea','bread','butter','eggs'], initiallyAvailable: false },
];
