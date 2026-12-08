import { create } from 'zustand';
import { campaigns } from './content/campaigns';
import { createCampaignState, gameReducer } from './engine/engine';
import type { DecisionOption, GameAction, GameState } from './engine/types';
import { loadGames, saveGame } from './persistence/save';

interface GameStore {
  game: GameState | null;
  savedGames: Record<string, GameState>;
  hydrated: boolean;
  persistenceError: string | null;
  startCampaign: (campaignId: string, fresh?: boolean) => void;
  dispatch: (action: GameAction) => void;
  choose: (option: DecisionOption) => void;
  hydrate: () => Promise<void>;
  persist: () => Promise<void>;
}
let saveQueue: Promise<void> = Promise.resolve();

export const useGameStore = create<GameStore>((set, get) => ({
  game: null, savedGames: {}, hydrated: false, persistenceError: null,
  startCampaign: (campaignId, fresh = false) => {
    const campaign = campaigns.find(item => item.id === campaignId) ?? campaigns[0];
    const existing = !fresh ? get().savedGames[campaignId] : undefined;
    const next = existing?.phase !== 'complete' ? existing ?? createCampaignState(campaign) : createCampaignState(campaign);
    set(state => ({ game: next, savedGames: { ...state.savedGames, [campaignId]: next } }));
    void get().persist().catch(() => undefined);
  },
  dispatch: action => {
    const current = get().game;
    if (!current) return;
    const next = gameReducer(current, action);
    set(state => ({ game: next, savedGames: { ...state.savedGames, [next.campaignId]: next } }));
    void get().persist().catch(() => undefined);
  },
  choose: option => get().dispatch({ type: 'MAKE_DECISION', option }),
  hydrate: async () => {
    try {
      const games = await loadGames();
      const savedGames = Object.fromEntries(games.map(game => [game.campaignId, game]));
      set({ savedGames, game: get().game, hydrated: true, persistenceError: null });
    } catch { set({ hydrated: true, persistenceError: 'Local save storage is unavailable. Progress may not persist on this device.' }); }
  },
  persist: async () => {
    saveQueue = saveQueue.catch(() => undefined).then(async () => {
      const current = get().game;
      if (current) await saveGame(current);
      set({ persistenceError: null });
    }).catch(() => {
      set({ persistenceError: 'Could not save progress on this device. Check browser storage and try again.' });
    });
    await saveQueue;
  },
}));
