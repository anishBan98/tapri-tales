// Layer 2 and 3 dialogue: gupshup at the counter. Authored lines are the default and the fallback.
// An optional AI endpoint (/api/dialogue) may vary the phrasing. It never changes game state: the engine
// applies the same small warmth bonus whatever the words are.
import { CAST, relWord } from './content.js';
import { mulberry, hash } from './engine.js';

const POOL = {
  raghu: { warm: ['In 1979 a cup was twenty-five paise. People complained then too.', 'You pour like your father used to talk: too fast. Slow down.', 'Lakshmi Devi would have liked you. She liked stubborn people.'],
    cool: ['Hmm. The kettle is fine. You worry about the rest.', 'Do what you think. I am only sitting here.'] },
  sushila: { warm: ['Eat something, Aman. Chaiwalas who skip lunch get grumpy.', 'Mishra-ji takes his without sugar. Write it on your heart.'], cool: ['The ledger doesn’t lie, beta. People do.', 'Count the glasses tonight. All of them.'] },
  bunty: { warm: ['Bhaiya, one day there will be a stand named after me. Bunty Pavilion.', 'If I hit a six through your awning, it’s good luck, okay?'], cool: ['Haan bhaiya. Busy. Practice.', 'Just a cutting, please.'] },
  gudiya: { warm: ['Your signboard’s “T” is wonky. I’m just saying.', 'I designed a kettle logo for you. In my head. It’s very good.'], cool: ['Just the chai today, bhaiya.', 'I’m fine. Really.'] },
  mishra: { warm: ['Did you know “chai” comes from the Chinese “cha”? Of course you didn’t. Now you do.', 'In my class you would have sat in the second row. Clever, but talks too much.'], cool: ['The paper is late again. Like everything.', 'Kadak. No sugar. As always.'] },
  gupta: { warm: ['Business is like dal, beta. Low flame, patience.', 'My father ran the kirana with one lantern and one rule: never cheat on weight.'], cool: ['Payment by Friday, yes?', 'Prices are going up. Not my fault.'] },
  kamla: { warm: ['The secret is ajwain in the dough. Don’t tell anyone.', 'You look thin. Take a samosa. Free. Don’t tell your Kaki.'], cool: ['Tokri’s ready. Cash, please.', 'Busy, beta, busy.'] },
  chhotu: { warm: ['Rivals by day, chai by night, eh?', 'One day we will both be rich and laugh about this.'], cool: ['Business is business, Aman.', 'My boiler is faster. Just saying.'] },
  salim: { warm: ['Three fares today and one of them paid. Good day!', 'This auto is older than you. Still runs. Like this tapri.'], cool: ['Masala chai. Quick, I have a fare.', 'All okay, all okay.'] },
  tiwari: { warm: ['Off the record, the municipality runs on chai and signatures.', 'My daughter says your chai is better than mine. Traitor.'], cool: ['Official business. Cutting chai.', 'No comments on the file, please.'] },
  ananya: { warm: ['My students write essays about this chowk. Terrible essays. Wonderful chowk.', 'Plan for five, keep extra for six. Works for chai and for exams.'], cool: ['Running late. Cutting, please.', 'Thank you.'] },
  pappu: { warm: ['Everything can be fixed. Except the train timetable.', 'Your stove sings a little flat. I can tune it.'], cool: ['Bill pending, boss.', 'Busy. Tyres.'] },
  postman: { warm: ['Letters from Kolkata for you, Delhi for Gupta-ji, and love letters for… never mind.', 'I have walked every lane in Gulabganj. Your chai is the reward.'], cool: ['No post today.', 'Signature here.'] },
  chintu: { warm: ['Aman bhaiya, can I pour one glass? Just one?', 'I can carry six glasses now! Seven if nobody watches.'], cool: ['…', 'Okay bhaiya.'] },
  meena: { warm: ['Your father pretends not to care. He asked twice how the stall is doing.', 'Bring Kaki home for dinner on Sunday.'], cool: ['Come home on time, beta.', 'Eat properly.'] },
  prakash: { warm: ['Hmm. The accounts look neat. Good.', 'A job is a job. A business is a responsibility. Remember.'], cool: ['We’ll see.', 'Hmm.'] },
  verma: { warm: ['Progress, Aman-babu! Progress is coming!', 'Think big. Kiosks, franchises, a Lakshmi in every plaza!'], cool: ['Time is money, Aman-babu.', 'My offer stands. For now.'] },
};

export function authoredLine(s, who) {
  const r = mulberry(hash(`${s.seed}:${s.day}:gup:${who}`));
  const word = relWord(s.rel[who]);
  const warm = !['Wary', 'Hurt'].includes(word);
  const pool = (POOL[who] || POOL.raghu)[warm ? 'warm' : 'cool'];
  const mem = (s.mem[who] || []).slice(-1)[0];
  if (mem && r() < 0.35) return `I haven’t forgotten, you know. ${mem.t}`;
  return pool[Math.floor(r() * pool.length)];
}

let aiOk = null;
export async function aiAvailable() {
  if (aiOk != null) return aiOk;
  // The static build ships no dialogue API; only probe when a host page opts in.
  if (!window.TT_AI_API) { aiOk = false; return aiOk; }
  try { const res = await fetch('api/dialogue', { method: 'GET' }); aiOk = res.ok && (await res.json()).ok === true; } catch { aiOk = false; }
  return aiOk;
}
// Bounded generation: short, no numbers or money, no line breaks. Anything else falls back.
export async function gupshupLine(s, who, useAI) {
  const fallback = authoredLine(s, who);
  if (!useAI || !(await aiAvailable())) return fallback;
  try {
    const ctx = { who, name: CAST[who].name, role: CAST[who].role, relation: relWord(s.rel[who]), memories: (s.mem[who] || []).slice(-3).map((m) => m.t), day: s.day, weather: s.weather, fallback };
    const res = await fetch('api/dialogue', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(ctx) });
    const j = await res.json();
    const line = String(j.line || '').trim();
    if (!line || line.length > 170 || /[0-9₹\n]/.test(line)) return fallback;
    return line;
  } catch { return fallback; }
}
