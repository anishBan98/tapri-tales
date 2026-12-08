import { describe, expect, it } from 'vitest';
import { campaigns } from './campaigns';
import { createCampaignState, gameReducer, getEnding } from '../engine/engine';

describe('authored campaign library', () => {
  it('contains six complete five-day campaigns with at least two choices per day', () => {
    expect(campaigns).toHaveLength(6);
    for (const campaign of campaigns) {
      expect(campaign.days).toHaveLength(5);
      expect(campaign.days.every((day) => day.decision.options.length >= 2)).toBe(true);
    }
  });

  it('supports at least three distinct authored endings in every campaign', () => {
    for (const campaign of campaigns) {
      const endings = new Set<string>();
      const walk = (dayIndex: number, state: ReturnType<typeof createCampaignState>) => {
        if (dayIndex === 5) {
          endings.add(getEnding(state).title);
          return;
        }
        let base = gameReducer(state, { type: 'ADVANCE_PHASE' });
        base = gameReducer(base, { type: 'CHAI_RESULT', quality: 80, served: 3, wasted: 0 });
        base = gameReducer(base, { type: 'ADVANCE_PHASE' });
        for (const option of campaign.days[dayIndex].decision.options) {
          let branch = gameReducer(base, { type: 'MAKE_DECISION', option });
          branch = gameReducer(branch, { type: 'ADVANCE_PHASE' });
          branch = gameReducer(branch, { type: 'END_DAY' });
          walk(dayIndex + 1, branch);
        }
      };
      walk(0, createCampaignState(campaign));
      expect(endings.size, campaign.title).toBeGreaterThanOrEqual(3);
    }
  });
});
