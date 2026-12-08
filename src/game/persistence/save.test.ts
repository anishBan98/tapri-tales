import { describe, expect, it } from 'vitest';
import { campaigns } from '../content/campaigns';
import { createCampaignState } from '../engine/engine';
import { isValidSaveState } from './save';

describe('save archive validation', () => {
  const validSave = createCampaignState(campaigns[0]);

  it('accepts a current campaign save', () => {
    expect(isValidSaveState(validSave)).toBe(true);
  });

  it('rejects unknown campaigns, invalid phases and non-finite economy values', () => {
    expect(isValidSaveState({ ...validSave, campaignId: 'unknown' })).toBe(false);
    expect(isValidSaveState({ ...validSave, phase: 'hacked' })).toBe(false);
    expect(isValidSaveState({ ...validSave, cash: Number.NaN })).toBe(false);
  });

  it('rejects malformed inventory, relationships and journals', () => {
    expect(isValidSaveState({ ...validSave, inventory: null })).toBe(false);
    expect(isValidSaveState({ ...validSave, relationships: { Aman: { trust: 999, warmth: 0, respect: 0 } } })).toBe(false);
    expect(isValidSaveState({ ...validSave, journal: [42] })).toBe(false);
    expect(isValidSaveState({ ...validSave, prices: { 'kadak-chai': 999 } })).toBe(false);
  });
});
