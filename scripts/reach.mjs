// Reachability check: plays each campaign with a planning player (Monte Carlo rollouts) that aims at
// one target at a time — each ambition, and each ending — and reports whether a real player can hit it.
import * as E from '../public/js/engine.js';
import { LOC_ACTIONS, UPGRADES, AMBITIONS as AMB } from '../public/js/content.js';

const clone = (s) => E.deserialize(E.serialize(s));
const GOOD = { total: 14, served: 13, quality: 0.9, perfect: 8, burnt: 0 };
const MID = { total: 14, served: 10, quality: 0.65, perfect: 4, burnt: 1 };

// all moves available right now in the current phase/step (each is a function that mutates s)
function moves(s, r) {
  const out = [];
  if (s.phase === 'subah') {
    if (s.incident) { const inc = E.incidentOf(s); (inc?.choices || [0, 1]).forEach((_, i) => out.push({ k: 'inc' + i, f: (x) => E.resolveIncident(x, i) })); if (!out.length) out.push({ k: 'inc0', f: (x) => E.resolveIncident(x, 0) }); return out; }
    const mb = E.timedBeats(s, 'morning')[0];
    if (mb) { mb.choices.forEach((c, i) => { if (E.choiceOpen(s, c)) out.push({ k: mb.id + i, f: (x) => E.choose(x, mb.id, i, { bhav: { q: 'great', value: 9 } }) }); }); if (out.length) return out; }
    for (const perf of [GOOD, MID]) out.push({ k: 'svc' + perf.served, f: (x) => { E.finishKhabar(x); const want = E.suggestRestock(x, 1.05); for (const [id, n] of Object.entries(want)) E.buy(x, id, n); E.startService(x); E.settleService(x, perf); } });
    return out;
  }
  if (s.phase === 'explore') {
    if (s.actions > 0) {
      for (const b of E.allOpenBeats(s)) b.choices.forEach((c, i) => { if (E.choiceOpen(s, c)) out.push({ k: b.id + i, f: (x) => { E.moveTo(x, b.loc); E.choose(x, b.id, i, { bhav: { q: 'great', value: 9 } }); } }); });
      for (const loc of Object.keys(LOC_ACTIONS)) { if (!E.locUnlocked(s, loc)) continue; for (const a of E.genericActs(s, loc)) if (a.kind !== 'shop') out.push({ k: 'g' + a.id, f: (x) => { E.moveTo(x, loc); E.doGeneric(x, a, { bhav: { q: 'great', value: 9 } }); } }); }
      for (const [id, u] of Object.entries(UPGRADES)) if (!s.upgrades.includes(id) && s.cash >= u.cost + 150) out.push({ k: 'u' + id, f: (x) => E.buyUpgrade(x, id) });
      if (!s.freeUsed) for (const who of Object.keys(s.rel).filter((w) => w !== 'aman')) out.push({ k: 'chat' + who, f: (x) => E.gupshup(x, who) });
      out.push({ k: 'close', f: (x) => { x.actions = 0; } });
      return out;
    }
    const eb = E.timedBeats(s, 'evening')[0];
    if (eb) { eb.choices.forEach((c, i) => { if (E.choiceOpen(s, c)) out.push({ k: eb.id + i, f: (x) => E.choose(x, eb.id, i, { bhav: { q: 'great', value: 9 } }) }); }); if (out.length) return out; }
    out.push({ k: 'end', f: (x) => E.endDay(x) });
    return out;
  }
  if (s.phase === 'hisaab') out.push({ k: 'next', f: (x) => E.nextDay(x) });
  return out;
}
function rollout(s, r) {
  for (let g = 0; g < 400 && s.phase !== 'ending'; g++) { const m = moves(s, r); if (!m.length) break; m[Math.floor(r() * m.length)].f(s); }
  return s;
}
function plan(cid, seed, ambition, score, R = 3) {
  const r = E.mulberry(seed);
  const s = E.newGame(cid, { seed, ambition });
  for (let g = 0; g < 400 && s.phase !== 'ending'; g++) {
    const m = moves(s, r); if (!m.length) break;
    if (m.length === 1) { m[0].f(s); continue; }
    let best = null, bv = -1e9;
    for (const mv of m) { let v = -1e9; for (let i = 0; i < R; i++) { const c = clone(s); mv.f(c); rollout(c, r); v = Math.max(v, score(c)); } if (v > bv) { bv = v; best = mv; } }
    best.f(s);
  }
  return s;
}
const final = (s) => s.ended;
const only = process.argv[2];
if (process.argv[3] === 'max') {
  for (const c of E.CAMPAIGNS) { if (only && c.id !== only) continue;
    const out = {};
    for (const [k, f] of [['profit', (m) => m.profit], ['close', (m) => m.closeCount * 100 + m.loyalty]]) { let best = -1e9; for (let t = 0; t < 2; t++) { const s = plan(c.id, 700 + t, c.ambitions[0], (x) => f(x.ended ? x.ended.m : E.metrics(x))); best = Math.max(best, k === 'profit' ? s.ended.m.profit : s.ended.m.closeCount); } out[k] = best; }
    let cb = -1e9; if (c.ambitions.includes('comeback')) { const s = plan(c.id, 710, 'comeback', (x) => (x.ended ? x.ended.m : E.metrics(x)).profit); cb = s.ended.m.profit; }
    console.log(c.id, JSON.stringify(out), 'comebackProfit', cb);
  }
  process.exit(0);
}
for (const c of E.CAMPAIGNS) {
  if (only && c.id !== only) continue;
  const row = [];
  for (const a of c.ambitions) {
    let hit = 0; const T = 3;
    for (let t = 0; t < T; t++) { const s = plan(c.id, 500 + t, a, (x) => { const m = x.ended ? x.ended.m : E.metrics(x); return AMB[a].check(m, x) ? 1000 + AMB[a].progress(m) : AMB[a].progress(m) * 100; }); if (s.ended && AMB[a].check(s.ended.m, s)) hit++; }
    row.push(`${a}:${hit}/${T}`);
  }
  const ends = [];
  for (const en of c.endings) {
    let hit = 0; const T = 2;
    for (let t = 0; t < T; t++) { const s = plan(c.id, 900 + t, c.ambitions[0], (x) => (x.ended && x.ended.id === en.id ? 1 : 0) + Math.random() * 0.01); if (s.ended?.id === en.id) hit++; }
    ends.push(`${en.id}:${hit}/${T}`);
  }
  console.log(`${c.id.padEnd(8)} ambitions ${row.join(' ')} | endings ${ends.join(' ')}`);
}
