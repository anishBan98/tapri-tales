import { describe, expect, it } from 'vitest';
import { campaigns } from '../content/campaigns';
import { createCampaignState, gameReducer, getEnding } from './engine';

describe('Tapri Tales deterministic engine', () => {
  it('starts every campaign with five days and three major actions', () => {
    for (const campaign of campaigns) {
      const state = createCampaignState(campaign);
      expect(state.day).toBe(1);
      expect(state.phase).toBe('morning');
      expect(state.actionsRemaining).toBe(3);
      expect(campaign.days).toHaveLength(5);
    }
  });

  it('charges for stock and consumes one action', () => {
    const start = createCampaignState(campaigns[0]);
    const next = gameReducer(start, { type: 'BUY_STOCK', item: 'milk', quantity: 8, cost: 24 });
    expect(next.cash).toBe(start.cash - 24);
    expect(next.inventory.milk).toBe(start.inventory.milk + 8);
    expect(next.actionsRemaining).toBe(2);
  });

  it('reserves one action for the authored story decision', () => {
    const start = { ...createCampaignState(campaigns[0]), actionsRemaining: 1 };
    const next = gameReducer(start, { type: 'BUY_STOCK', item: 'milk', quantity: 8, cost: 24 });
    expect(next).toEqual(start);
  });

  it('does not allow spending cash the player does not have', () => {
    const start = { ...createCampaignState(campaigns[0]), cash: 5 };
    const next = gameReducer(start, { type: 'BUY_STOCK', item: 'milk', quantity: 8, cost: 24 });
    expect(next).toEqual(start);
  });

  it('charges one action for a valid price change and rejects forged supplier offers', () => {
    const start = createCampaignState(campaigns[0]);
    const forgedBuy = gameReducer(start, { type: 'BUY_STOCK', item: 'milk', quantity: 800, cost: 1 });
    expect(forgedBuy).toEqual(start);
    const priced = gameReducer(start, { type: 'SET_PRICE', itemId: 'kadak-chai', price: 12 });
    expect(priced.prices?.['kadak-chai']).toBe(12);
    expect(priced.actionsRemaining).toBe(2);
    expect(gameReducer(priced, { type: 'SET_PRICE', itemId: 'kadak-chai', price: 30 })).toEqual(priced);
  });

  it('lets players restock every recipe ingredient from fixed supplier offers', () => {
    const start = createCampaignState(campaigns[0]);
    const stocked = gameReducer(start, { type: 'BUY_STOCK', item: 'sugar', quantity: 12, cost: 6 });
    expect(stocked.inventory.sugar).toBe(start.inventory.sugar + 12);
    expect(stocked.cash).toBe(start.cash - 6);
    expect(stocked.actionsRemaining).toBe(2);
    expect(gameReducer(start, { type: 'BUY_STOCK', item: 'eggs', quantity: 600, cost: 1 })).toEqual(start);
  });

  it('allows one free minor interaction without spending a major action', () => {
    const start = { ...createCampaignState(campaigns[0]), phase: 'explore' as const };
    const first = gameReducer(start, { type: 'MINOR_INTERACTION', character: 'Raghu Kaka', relationship: { warmth: 1 }, note: 'A quick word.' });
    const second = gameReducer(first, { type: 'MINOR_INTERACTION', character: 'Raghu Kaka', relationship: { warmth: 1 }, note: 'Another quick word.' });
    expect(first.actionsRemaining).toBe(3);
    expect(first.minorInteractionUsed).toBe(true);
    expect(second.relationships['Raghu Kaka'].warmth).toBe(1);
  });

  it('records each board-map stop once per day and charges one move', () => {
    const start = { ...createCampaignState(campaigns[0]), phase: 'explore' as const };
    const visited = gameReducer(start, { type: 'LOCAL_VISIT', character: 'Salim Bhai', relationship: { warmth: 1 }, note: 'A word at the chowk.', locationId: 'chowk' });
    expect(visited.actionsRemaining).toBe(2);
    expect(visited.flags['visited:chowk:day1']).toBe(true);
    expect(visited.flags.lastVisitedLocation).toBe('chowk');
    expect(gameReducer(visited, { type: 'LOCAL_VISIT', character: 'Salim Bhai', relationship: { warmth: 1 }, note: 'Again.', locationId: 'chowk' })).toEqual(visited);
  });

  it('applies decisions and remembers them', () => {
    const start = { ...createCampaignState(campaigns[0]), phase: 'explore' as const };
    const option = campaigns[0].days[0].decision.options[0];
    const next = gameReducer(start, { type: 'MAKE_DECISION', option });
    expect(next.decisions).toHaveLength(1);
    expect(next.actionsRemaining).toBe(2);
    expect(next.flags.listenedToBazaar).toBe(true);
    expect(next.journal.length).toBeGreaterThan(start.journal.length);
  });

  it('rejects phase-inappropriate actions and requires the daily story choice', () => {
    const start = createCampaignState(campaigns[0]);
    expect(gameReducer(start, { type: 'CHAI_RESULT', quality: 100, served: 3, wasted: 0 })).toEqual(start);
    expect(gameReducer(start, { type: 'END_DAY' })).toEqual(start);
    let state = gameReducer(start, { type: 'ADVANCE_PHASE' });
    state = gameReducer(state, { type: 'ADVANCE_PHASE' });
    expect(state.phase).toBe('explore');
    expect(gameReducer(state, { type: 'ADVANCE_PHASE' })).toEqual(state);
    const choice = campaigns[0].days[0].decision.options[0];
    const chosen = gameReducer(state, { type: 'MAKE_DECISION', option: choice });
    expect(gameReducer(chosen, { type: 'MAKE_DECISION', option: choice })).toEqual(chosen);
  });

  it('uses canonical authored effects and caps service to available stock', () => {
    const start = { ...createCampaignState(campaigns[0]), phase: 'explore' as const };
    const authored = campaigns[0].days[0].decision.options[0];
    const forged = { ...authored, effects: { cash: 1_000_000 } };
    const chosen = gameReducer(start, { type: 'MAKE_DECISION', option: forged });
    expect(chosen.cash).toBe(start.cash + (authored.effects.cash ?? 0));
    const serviceStart = { ...createCampaignState(campaigns[0]), phase: 'operate' as const, inventory: { milk: 1, tea: 1, sugar: 1 } };
    const served = gameReducer(serviceStart, { type: 'CHAI_RESULT', quality: 80, served: 3, wasted: 0 });
    expect(served.inventory.milk).toBe(0);
    expect(served.inventory.sugar).toBe(0);
    expect(served.cash - serviceStart.cash).toBe(10);
    const noSugar = { ...serviceStart, inventory: { milk: 2, tea: 2, sugar: 0 } };
    expect(gameReducer(noSugar, { type: 'CHAI_RESULT', quality: 80, served: 3, wasted: 0 }).cash).toBe(noSugar.cash);
  });

  it('prevents a second chai service from changing the economy', () => {
    const start = createCampaignState(campaigns[0]);
    const first = gameReducer(start, { type: 'CHAI_RESULT', quality: 90, served: 3, wasted: 0 });
    const second = gameReducer(first, { type: 'CHAI_RESULT', quality: 90, served: 3, wasted: 0 });
    expect(second.cash).toBe(first.cash);
  });

  it('resets action points on the next day and completes after day five', () => {
    let state = createCampaignState(campaigns[0]);
    state = { ...state, day: 4, phase: 'closing', actionsRemaining: 0 };
    state = gameReducer(state, { type: 'END_DAY' });
    expect(state.day).toBe(5);
    expect(state.actionsRemaining).toBe(3);
    state = gameReducer({ ...state, phase: 'closing' }, { type: 'END_DAY' });
    expect(state.phase).toBe('complete');
    expect(getEnding(state).label).toBeTruthy();
  });

  it('simulates a complete five-day run for every campaign without invalid economy state', () => {
    for (const campaign of campaigns) {
      let state = createCampaignState(campaign, 2001);
      for (let dayIndex = 0; dayIndex < 5; dayIndex += 1) {
        state = gameReducer(state, { type: 'ADVANCE_PHASE' });
        if (state.inventory.milk >= 3 && state.inventory.tea >= 3 && state.inventory.sugar >= 3) {
          state = gameReducer(state, { type: 'CHAI_RESULT', quality: 76, served: 3, wasted: 0 });
        }
        state = gameReducer(state, { type: 'ADVANCE_PHASE' });
        state = gameReducer(state, { type: 'MAKE_DECISION', option: campaign.days[dayIndex].decision.options[0] });
        state = gameReducer(state, { type: 'ADVANCE_PHASE' });
        state = gameReducer(state, { type: 'END_DAY' });
        expect(Object.values(state.inventory).every((amount) => amount >= 0)).toBe(true);
        expect(state.cash).toBeGreaterThanOrEqual(0);
      }
      expect(state.phase).toBe('complete');
      expect(state.decisions).toHaveLength(5);
      expect(getEnding(state).title.length).toBeGreaterThan(0);
    }
  });
});
