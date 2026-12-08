import type { CampaignDefinition, GameAction, GameState, Relationship } from './types';
import { campaigns } from '../content/campaigns';
import { menu, stockOffers } from '../content/menu';

const initialRelationship: Relationship = { trust: 0, warmth: 0, respect: 0 };
const clamp = (n: number, min = 0, max = 100) => Math.max(min, Math.min(max, n));

export function createCampaignState(campaign: CampaignDefinition, seed = 2001): GameState {
  return {
    schemaVersion: 1,
    campaignId: campaign.id,
    campaignTitle: campaign.title,
    day: 1,
    phase: 'morning',
    actionsRemaining: 3,
    minorInteractionUsed: false,
    cash: campaign.startingCash,
    startingCash: campaign.startingCash,
    inventory: { ...campaign.startingInventory },
    prices: Object.fromEntries(menu.map((product) => [product.id, product.price])),
    reputation: 42,
    loyalty: 38,
    operations: 48,
    growth: 30,
    relationships: {},
    memories: {},
    flags: {},
    decisions: [],
    journal: [`You take charge of Lakshmi Tea Stall. ${campaign.tagline}`],
    ambitionId: campaign.ambition.id,
    ambitionTitle: campaign.ambition.title,
    seed,
  };
}

function applyDecision(state: GameState, action: Extract<GameAction, { type: 'MAKE_DECISION' }>): GameState {
  const { effects } = action.option;
  const relationships = { ...state.relationships };
  const memories = { ...state.memories };
  for (const [name, delta] of Object.entries(effects.relationships ?? {})) {
    if (!delta) continue;
    const current = relationships[name] ?? { ...initialRelationship };
    relationships[name] = {
      trust: clamp(current.trust + (delta.trust ?? 0), -5, 10),
      warmth: clamp(current.warmth + (delta.warmth ?? 0), -5, 10),
      respect: clamp(current.respect + (delta.respect ?? 0), -5, 10),
    };
  }
  for (const name of Object.keys(effects.relationships ?? {})) memories[name] = [...(memories[name] ?? []), action.option.response].slice(-8);
  const inventory = { ...state.inventory };
  for (const [key, delta] of Object.entries(effects.inventory ?? {})) if (typeof delta === 'number') inventory[key] = Math.max(0, (inventory[key] ?? 0) + delta);
  return {
    ...state,
    cash: Math.max(0, state.cash + (effects.cash ?? 0)),
    reputation: clamp(state.reputation + (effects.reputation ?? 0)),
    loyalty: clamp(state.loyalty + (effects.loyalty ?? 0)),
    operations: clamp(state.operations + (effects.operations ?? 0)),
    growth: clamp(state.growth + (effects.growth ?? 0)),
    inventory,
    relationships,
    memories,
    flags: { ...state.flags, ...(effects.flags ?? {}) },
    decisions: [...state.decisions, { day: state.day, optionId: action.option.id, title: action.option.title }],
    journal: [...state.journal, `Day ${state.day}: ${action.option.response}`],
    lastResult: action.option.response,
  };
}

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'ADVANCE_PHASE': {
      const next: Partial<Record<GameState['phase'], GameState['phase']>> = { morning: 'operate', operate: 'explore', explore: 'closing' };
      const nextPhase = next[state.phase];
      if (!nextPhase || (state.phase === 'explore' && !state.decisions.some((decision) => decision.day === state.day))) return state;
      return { ...state, phase: nextPhase };
    }
    case 'BUY_STOCK': {
      const offer = stockOffers.find((candidate) => candidate.item === action.item);
      if (state.phase !== 'morning' || state.actionsRemaining <= 1 || !offer || action.quantity !== offer.quantity || action.cost !== offer.cost || state.cash < offer.cost) return state;
      return { ...state, cash: state.cash - offer.cost, inventory: { ...state.inventory, [action.item]: (state.inventory[action.item] ?? 0) + offer.quantity }, actionsRemaining: state.actionsRemaining - 1, journal: [...state.journal, `Day ${state.day}: Bought ${offer.quantity} ${action.item}.`] };
    }
    case 'SET_PRICE': {
      const product = menu.find((item) => item.id === action.itemId);
      const minimum = product ? Math.max(1, Math.ceil(product.price * 0.5)) : 0;
      const maximum = product ? product.price * 2 : 0;
      const current = state.prices?.[action.itemId] ?? product?.price;
      if (state.phase !== 'morning' || state.actionsRemaining <= 1 || !product || !Number.isInteger(action.price) || action.price < minimum || action.price > maximum || action.price === current) return state;
      return { ...state, prices: { ...Object.fromEntries(menu.map((item) => [item.id, item.price])), ...state.prices, [product.id]: action.price }, actionsRemaining: state.actionsRemaining - 1, journal: [...state.journal, `Day ${state.day}: Set ${product.name} to ₹${action.price}.`] };
    }
    case 'LOCAL_VISIT': {
      if (state.phase !== 'explore' || state.actionsRemaining <= 1 || (action.locationId && state.flags[`visited:${action.locationId}:day${state.day}`])) return state;
      const current = state.relationships[action.character] ?? { ...initialRelationship };
      return { ...state, actionsRemaining: state.actionsRemaining - 1, relationships: { ...state.relationships, [action.character]: { trust: clamp(current.trust + (action.relationship.trust ?? 0), -5, 10), warmth: clamp(current.warmth + (action.relationship.warmth ?? 0), -5, 10), respect: clamp(current.respect + (action.relationship.respect ?? 0), -5, 10) } }, memories: { ...state.memories, [action.character]: [...(state.memories[action.character] ?? []), action.note].slice(-8) }, flags: action.locationId ? { ...state.flags, [`visited:${action.locationId}:day${state.day}`]: true, lastVisitedLocation: action.locationId } : state.flags, journal: [...state.journal, `Day ${state.day}: ${action.note}`], lastResult: action.note };
    }
    case 'MINOR_INTERACTION': {
      if (state.phase !== 'explore' || state.minorInteractionUsed) return state;
      const current = state.relationships[action.character] ?? { ...initialRelationship };
      return { ...state, minorInteractionUsed: true, relationships: { ...state.relationships, [action.character]: { trust: clamp(current.trust + (action.relationship.trust ?? 0), -5, 10), warmth: clamp(current.warmth + (action.relationship.warmth ?? 0), -5, 10), respect: clamp(current.respect + (action.relationship.respect ?? 0), -5, 10) } }, memories: { ...state.memories, [action.character]: [...(state.memories[action.character] ?? []), action.note].slice(-8) }, journal: [...state.journal, `Day ${state.day}: ${action.note}`], lastResult: action.note };
    }
    case 'CHAI_RESULT': {
      if (state.phase !== 'operate' || state.flags[`chaiPlayedDay${state.day}`] || !Number.isFinite(action.quality) || !Number.isFinite(action.served) || !Number.isFinite(action.wasted)) return state;
      const available = Math.max(0, Math.min(3, state.inventory.milk ?? 0, state.inventory.tea ?? 0, state.inventory.sugar ?? 0));
      const served = Math.max(0, Math.min(available, Math.floor(action.served)));
      const wasted = Math.max(0, Math.min(available - served, Math.floor(action.wasted)));
      const quality = clamp(action.quality);
      const cupPrice = state.prices?.['kadak-chai'] ?? menu.find((product) => product.id === 'kadak-chai')!.price;
      const revenue = served * cupPrice;
      const qualityDelta = quality >= 75 ? 3 : quality >= 55 ? 1 : -2;
      const operationsDelta = wasted > 1 ? -2 : quality >= 70 ? 2 : 0;
      return {
        ...state,
        cash: state.cash + revenue - wasted * 3,
        reputation: clamp(state.reputation + qualityDelta),
        loyalty: clamp(state.loyalty + (quality >= 70 ? 1 : 0)),
        operations: clamp(state.operations + operationsDelta),
        inventory: { ...state.inventory, milk: Math.max(0, state.inventory.milk - served - wasted), tea: Math.max(0, state.inventory.tea - served - wasted), sugar: Math.max(0, (state.inventory.sugar ?? 0) - served - wasted) },
        journal: [...state.journal, `Day ${state.day}: Served ${served} cups. ${quality >= 75 ? 'The chai was just right.' : quality >= 55 ? 'A decent service.' : 'A few cups missed the mark.'}`],
        flags: { ...state.flags, [`chaiPlayedDay${state.day}`]: true },
        lastResult: `You served ${served} cups and earned ₹${revenue}. ${wasted ? `${wasted} cup(s) were wasted.` : 'Not a drop wasted.'}`,
      };
    }
    case 'MAKE_DECISION': {
      const campaign = campaigns.find((item) => item.id === state.campaignId);
      const option = campaign?.days[state.day - 1]?.decision.options.find((candidate) => candidate.id === action.option.id);
      if (state.phase !== 'explore' || !option || state.actionsRemaining < 1 || state.decisions.some((decision) => decision.day === state.day)) return state;
      return { ...applyDecision(state, { ...action, option }), actionsRemaining: state.actionsRemaining - 1 };
    }
    case 'END_DAY': {
      if (state.phase !== 'closing') return state;
      if (state.day >= 5) return { ...state, phase: 'complete' };
      const upkeep = 8;
      return { ...state, day: state.day + 1, phase: 'morning', actionsRemaining: 3, minorInteractionUsed: false, cash: Math.max(0, state.cash - upkeep), journal: [...state.journal, `Day ${state.day} closed. ₹${upkeep} went towards daily running costs.`], lastResult: `Day ${state.day} is behind you. The town is waking up to a new morning.` };
    }
    case 'RESET_CAMPAIGN': return createCampaignState(action.campaign, state.seed);
    default: return state;
  }
}

export function getBusinessHealth(state: GameState) {
  return { wealth: clamp(Math.round(state.cash / 8)), reputation: state.reputation, loyalty: state.loyalty, operations: state.operations, growth: state.growth };
}


export function getAmbitionOutcome(state: GameState): { achieved: boolean; title: string; body: string } {
  const warmth = Object.values(state.relationships).reduce((total, relationship) => total + relationship.warmth, 0);
  const conditions: Record<string, boolean> = {
    'neighbourhood-favourite': state.reputation >= 50 && state.loyalty >= 50,
    'paisa-hi-paisa': state.cash >= state.startingCash + 80,
    'master-chaiwala': state.operations >= 55 && state.reputation >= 50,
    expansionist: state.growth >= 50 && state.cash >= 250,
    'people-champion': state.reputation >= 50 && state.loyalty >= 50 && Object.keys(state.relationships).length >= 2,
    comeback: state.cash >= state.startingCash && state.operations >= 45,
    'social-adda': state.loyalty >= 50 && warmth >= 3,
  };
  const achieved = conditions[state.ambitionId] ?? false;
  return achieved
    ? { achieved, title: 'Ambition achieved', body: `You made progress on ${state.ambitionTitle.toLowerCase()} without losing sight of the people around the tapri.` }
    : { achieved, title: 'An ambition still unfolding', body: `You did not fully reach ${state.ambitionTitle.toLowerCase()} this time. The campaign has its own ending, and there is another way to play it.` };
}

export function getEnding(state: GameState): { label: string; title: string; body: string } {
  const score = state.reputation + state.loyalty + state.operations + state.growth + Math.min(100, state.cash / 10);
  const label = score >= 270 ? 'Thriving' : score >= 210 ? 'Resilient' : score >= 155 ? 'Bittersweet' : score >= 110 ? 'Recovery' : 'Missed Opportunity';
  const endings: Record<string, { title: string; body: string }> = {
    'bazaar-changing': state.flags.bazaarPosition === 'preserve'
      ? { title: 'The old lanes endure', body: 'The bazaar has a chance to remain what it has always been. The shopkeepers are still arguing, but now they are arguing together.' }
      : state.flags.bazaarPosition === 'negotiate'
        ? { title: 'A fairer way forward', body: 'Change has not been stopped, but the shopkeepers have secured a voice and a more workable path.' }
        : { title: 'A new corner, the same old warmth', body: 'Lakshmi is ready to adapt. Some old ties may loosen, but the name and the people who made it matter will travel with you.' },
    'sunday-final': state.flags.sponsor === 'declined'
      ? { title: 'A promise kept in a different way', body: 'You protected the tapri when it needed you. Bunty may have wished for more, but the friendship has room for another innings.' }
      : state.flags.stoodWithTeam
        ? { title: 'More than the scoreboard', body: 'Bunty will remember that you stood with the team. In Gulabganj, some victories are measured in the people who show up.' }
        : { title: 'A busy day at the ground', body: 'The counter was a blur of cups and coins. The final brought the town together—and Lakshmi found a new crowd.' },
    'shaadi-season': state.flags.weddingOutcome === 'quality' && state.flags.weddingScope === 'limited'
      ? { title: 'A smaller order, beautifully done', body: 'You chose a scope the tapri could deliver with care. The family leaves satisfied, and Lakshmi has learned the value of knowing its limits.' }
      : state.flags.weddingOutcome === 'quality'
        ? { title: 'A reputation for getting it right', body: 'The family remembers the care you took. The order was demanding, but Lakshmi has earned a reputation for keeping its word.' }
        : { title: 'A full house, a stretched kitchen', body: 'You served more people than ever. The cash box is heavier, though the kitchen and the team need a little time to recover.' },
    'chhotu-challenge': state.flags.competitiveEnding === 'shared'
      ? { title: 'Two stalls, one neighbourhood', body: 'The rivalry has found a different rhythm. Both stalls have room to serve the people who choose them.' }
      : state.flags.priceMatched && state.flags.positioning === 'speed'
        ? { title: 'The fast lane has a price', body: 'You won customers who value every minute, but matching prices while moving faster has kept the pressure on. Lakshmi has found a lane of its own, though the work is relentless.' }
        : { title: 'The cup that keeps them coming back', body: 'Lakshmi has found its own place in the lane. Not everyone chooses you, but the people who do know why.' },
    'gudiya-dream': state.flags.ventureOutcome === 'scale'
      ? { title: 'A bigger first step', body: 'Gudiya’s work is now visible across the bazaar. The opportunity is real, and so is the responsibility to deliver.' }
      : state.flags.partnership === 'joint'
        ? { title: 'A partnership still finding its feet', body: 'You and Gudiya have built something together. It is early, imperfect and full of possibility—and the friendship will need the same care as the business.' }
        : { title: 'A beginning worth keeping', body: 'The first run was modest, but Gudiya has learned what customers want. The next page is hers to write.' },
    'baarish-bawaal': state.flags.legacy === 'community-hub'
      ? { title: 'The light that stayed on', body: 'People remember Lakshmi as a refuge when the rain cut the town off. The tapri is still tiny, but its place in Gulabganj is unmistakable.' }
      : state.flags.closedForStorm
        ? { title: 'A careful reopening', body: 'You protected the business through the worst of the storm. A few neighbours wished you had stayed open, but Lakshmi is ready to begin again.' }
        : { title: 'Ready for the next storm', body: 'The awning is stronger, the stock is safer and the tapri is better prepared. Resilience has become part of how Lakshmi works.' },
  };
  const result = endings[state.campaignId] ?? { title: 'A place in Gulabganj', body: 'The road ahead is not settled. Some things worked, others will take time. But the tapri has a story now—and it is yours to continue.' };
  return { label, ...result };
}
