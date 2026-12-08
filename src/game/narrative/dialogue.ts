import type { GameState } from '../engine/types';

export interface DialogueRequest {
  characterId: string;
  characterName: string;
  sceneId: string;
  playerLine?: string;
  state: Pick<GameState, 'day' | 'campaignId' | 'relationships' | 'memories' | 'flags'>;
}
export interface DialogueLine { characterId: string; text: string; source: 'authored-fallback' | 'ai-variant' }
export interface DialogueProvider { getLine(request: DialogueRequest): Promise<DialogueLine> }

const fallbackLines: Record<string, string[]> = {
  'raghu-kaka': ['A tapri runs on more than tea, beta. It runs on people coming back.', 'This counter has seen a lot of mornings. No need to solve the whole future before lunch.', 'Keep the kettle ready. The rest, we will figure out.'],
  'sushila-kaki': ['Count the milk before you count the customers.', 'A little planning now saves a lot of running around later.', 'Do what you can do properly. The rest can wait.'],
  bunty: ['If the first over goes well, the whole match feels different.', 'I am telling you, this year is going to be our year.', 'You should come to practice once. The team needs a little luck.'],
  gudiya: ['An idea is easy to carry. Getting the first customer is the real test.', 'I want to make something that has my name on it.', 'Let me try one small order before we make it bigger.'],
  'mishra-dada': ['A bazaar is not only buildings. It is the memory between them.', 'People call it old-fashioned until they need someone they can trust.', 'Change is not always bad. Forgetting is.'],
  'gupta-ji': ['Quality has a price, but so does an empty shelf.', 'Tell me the quantity first. Then we can discuss the rate.', 'A reliable supplier is worth more than a cheap promise.'],
  'kamla-mausi': ['A samosa must be crisp when it reaches the customer. No excuses.', 'I can make more, but I cannot make time stretch.', 'You keep the chai ready. I will see what I can do about the nashta.'],
  'chhotu-lal': ['Customers have choices now. That is good for everyone, no?', 'A little competition keeps the kettle honest.', 'Let us see whose chai they remember tomorrow.'],
  'salim-bhai': ['The road tells you what the town is thinking.', 'Morning customers want speed. Evening customers want a story.', 'You keep a good cup ready. I will send people your way.'],
};

export class AuthoredDialogueProvider implements DialogueProvider {
  async getLine(request: DialogueRequest): Promise<DialogueLine> {
    const lines = fallbackLines[request.characterId] ?? [`${request.characterName} gives you a thoughtful nod.`];
    const memoryCount = request.state.memories[request.characterName]?.length ?? 0;
    const relationship = request.state.relationships[request.characterName];
    const index = (request.state.day + memoryCount + (relationship?.trust ?? 0) + request.sceneId.length) % lines.length;
    return { characterId: request.characterId, text: lines[Math.abs(index)], source: 'authored-fallback' };
  }
}

// AI providers must implement this contract behind a server endpoint. The client never receives API secrets.
export class OptionalAiDialogueProvider implements DialogueProvider {
  constructor(private readonly fallback: DialogueProvider, private readonly requestVariant?: (request: DialogueRequest) => Promise<string>) {}
  async getLine(request: DialogueRequest): Promise<DialogueLine> {
    if (!this.requestVariant) return this.fallback.getLine(request);
    try {
      const text = await this.requestVariant(request);
      if (typeof text === 'string' && text.trim().length > 0 && text.length <= 280) return { characterId: request.characterId, text: text.trim(), source: 'ai-variant' };
    } catch {
      // A dialogue service failure must never block the campaign.
    }
    return this.fallback.getLine(request);
  }
}
