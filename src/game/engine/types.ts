export type GamePhase = 'morning' | 'operate' | 'explore' | 'closing' | 'complete';
export type RelationshipAxis = 'trust' | 'warmth' | 'respect';
export type Relationship = Record<RelationshipAxis, number>;
export type BusinessHealth = { wealth: number; reputation: number; loyalty: number; operations: number; growth: number };
export type Inventory = Record<string, number>;
export type StoryFlags = Record<string, boolean | number | string>;

export interface DecisionOption {
  id: string;
  title: string;
  description: string;
  hits: string[];
  misses: string[];
  effects: {
    cash?: number;
    reputation?: number;
    loyalty?: number;
    operations?: number;
    growth?: number;
    relationships?: Partial<Record<string, Partial<Relationship>>>;
    inventory?: Partial<Inventory>;
    flags?: StoryFlags;
  };
  response: string;
}

export interface DayContent {
  title: string;
  subtitle: string;
  morning: string;
  exploreTitle: string;
  exploreBody: string;
  decision: { title: string; body: string; options: DecisionOption[] };
  closing: string;
}

export interface CampaignDefinition {
  id: string;
  title: string;
  tagline: string;
  theme: string;
  featured: string[];
  startingCash: number;
  startingInventory: Inventory;
  ambition: { id: string; title: string; description: string };
  days: [DayContent, DayContent, DayContent, DayContent, DayContent];
}

export interface GameState {
  schemaVersion: 1;
  campaignId: string;
  campaignTitle: string;
  day: number;
  phase: GamePhase;
  actionsRemaining: number;
  minorInteractionUsed: boolean;
  cash: number;
  startingCash: number;
  inventory: Inventory;
  prices?: Record<string, number>;
  reputation: number;
  loyalty: number;
  operations: number;
  growth: number;
  relationships: Record<string, Relationship>;
  memories: Record<string, string[]>;
  flags: StoryFlags;
  decisions: { day: number; optionId: string; title: string }[];
  journal: string[];
  ambitionId: string;
  ambitionTitle: string;
  lastResult?: string;
  seed: number;
}

export type GameAction =
  | { type: 'ADVANCE_PHASE' }
  | { type: 'CHAI_RESULT'; quality: number; served: number; wasted: number }
  | { type: 'BUY_STOCK'; item: string; quantity: number; cost: number }
  | { type: 'SET_PRICE'; itemId: string; price: number }
  | { type: 'LOCAL_VISIT'; character: string; relationship: Partial<Relationship>; note: string; locationId?: string }
  | { type: 'MINOR_INTERACTION'; character: string; relationship: Partial<Relationship>; note: string }
  | { type: 'MAKE_DECISION'; option: DecisionOption }
  | { type: 'END_DAY' }
  | { type: 'RESET_CAMPAIGN'; campaign: CampaignDefinition };
