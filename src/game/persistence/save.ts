import Dexie, { type Table } from 'dexie';
import type { GameState } from '../engine/types';
import { campaigns } from '../content/campaigns';
import { menu } from '../content/menu';

type SaveRecord = { id: string; updatedAt: number; state: GameState };
class TapriDatabase extends Dexie {
  saves!: Table<SaveRecord, string>;
  constructor() {
    super('tapri-tales');
    this.version(1).stores({ saves: 'id, updatedAt' });
    this.version(2).stores({ saves: 'id, updatedAt' }).upgrade(async tx => {
      const old = await tx.table('saves').get('active-campaign') as SaveRecord | undefined;
      if (old?.state?.campaignId) {
        await tx.table('saves').put({ ...old, id: old.state.campaignId });
        await tx.table('saves').delete('active-campaign');
      }
    });
  }
}
const db = new TapriDatabase();
export async function saveGame(state: GameState) {
  await db.saves.put({ id: state.campaignId, updatedAt: Date.now(), state });
}
export async function loadGames(): Promise<GameState[]> {
  const records = await db.saves.toArray();
  return records.map((record) => record.state).filter(isValidSaveState);
}
export async function loadGame(campaignId: string): Promise<GameState | undefined> {
  return (await db.saves.get(campaignId))?.state;
}
export async function exportAllSaves(): Promise<string> {
  const records = await db.saves.toArray();
  return JSON.stringify({ format: 'tapri-tales-saves', version: 1, exportedAt: new Date().toISOString(), saves: records.map(record => record.state) }, null, 2);
}

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && !Array.isArray(value);
const finite = (value: unknown): value is number => typeof value === 'number' && Number.isFinite(value);

export function isValidSaveState(value: unknown): value is GameState {
  if (!isRecord(value) || value.schemaVersion !== 1 || !campaigns.some((campaign) => campaign.id === value.campaignId)) return false;
  if (!['morning', 'operate', 'explore', 'closing', 'complete'].includes(String(value.phase))) return false;
  if (!Number.isInteger(value.day) || Number(value.day) < 1 || Number(value.day) > 5) return false;
  if (!Number.isInteger(value.actionsRemaining) || Number(value.actionsRemaining) < 0 || Number(value.actionsRemaining) > 3) return false;
  if (typeof value.minorInteractionUsed !== 'boolean' || !finite(value.cash) || Number(value.cash) < 0 || !finite(value.startingCash) || Number(value.startingCash) < 0) return false;
  if (!finite(value.seed) || typeof value.campaignTitle !== 'string' || typeof value.ambitionId !== 'string' || typeof value.ambitionTitle !== 'string') return false;
  for (const metric of ['reputation', 'loyalty', 'operations', 'growth']) if (!finite(value[metric]) || Number(value[metric]) < 0 || Number(value[metric]) > 100) return false;
  if (!isRecord(value.inventory) || Object.values(value.inventory).some((amount) => !finite(amount) || amount < 0)) return false;
  if (value.prices !== undefined && (!isRecord(value.prices) || Object.entries(value.prices).some(([id, price]) => {
    const product = menu.find((item) => item.id === id);
    return !product || !Number.isInteger(price) || Number(price) < Math.max(1, Math.ceil(product.price * 0.5)) || Number(price) > product.price * 2;
  }))) return false;
  if (!isRecord(value.relationships) || Object.values(value.relationships).some((relationship) => !isRecord(relationship) || ['trust', 'warmth', 'respect'].some((axis) => !finite(relationship[axis]) || Number(relationship[axis]) < -5 || Number(relationship[axis]) > 10))) return false;
  if (!isRecord(value.memories) || Object.values(value.memories).some((memory) => !Array.isArray(memory) || memory.some((line) => typeof line !== 'string'))) return false;
  if (!isRecord(value.flags) || Object.values(value.flags).some((flag) => !['string', 'number', 'boolean'].includes(typeof flag) || (typeof flag === 'number' && !Number.isFinite(flag)))) return false;
  if (!Array.isArray(value.decisions) || value.decisions.some((decision) => !isRecord(decision) || !Number.isInteger(decision.day) || Number(decision.day) < 1 || Number(decision.day) > 5 || typeof decision.optionId !== 'string' || typeof decision.title !== 'string')) return false;
  if (!Array.isArray(value.journal) || value.journal.some((entry) => typeof entry !== 'string')) return false;
  if (value.lastResult !== undefined && typeof value.lastResult !== 'string') return false;
  return true;
}

export async function importAllSaves(raw: string): Promise<number> {
  if (raw.length > 5_000_000) throw new Error('This save archive is too large to import.');
  let parsed: unknown;
  try { parsed = JSON.parse(raw); } catch { throw new Error('This save archive is not valid JSON.'); }
  if (!isRecord(parsed) || parsed.format !== 'tapri-tales-saves' || parsed.version !== 1 || !Array.isArray(parsed.saves) || parsed.saves.length > campaigns.length) throw new Error('This is not a supported Tapri Tales save archive.');
  const saves = parsed.saves;
  if (!saves.every(isValidSaveState)) throw new Error('The save archive contains an invalid or unsupported campaign save.');
  if (new Set(saves.map((state) => state.campaignId)).size !== saves.length) throw new Error('The save archive contains duplicate campaign saves.');
  await db.transaction('rw', db.saves, async () => {
    for (const state of saves) await db.saves.put({ id: state.campaignId, updatedAt: Date.now(), state });
  });
  return saves.length;
}
export async function clearSave(campaignId: string) { await db.saves.delete(campaignId); }
