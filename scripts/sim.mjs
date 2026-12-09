// Plays every campaign many times with random legal choices and simulated service. Checks for crashes,
// determinism, save round-trips and which endings are reachable.
import * as E from '../public/js/engine.js';
import { STOCK, LOC_ACTIONS, AMBITIONS as AMB } from '../public/js/content.js';
const N = Number(process.argv[2] || 300);
let fails = 0;
function play(cid, seed, style) {
  const r = E.mulberry(seed * 7 + 3);
  const s = E.newGame(cid, { seed });
  const choiceIdx = (b) => { const ok = (b.choices || []).map((c, i) => [c, i]).filter(([c]) => E.choiceOpen(s, c)); if (!ok.length) return 0; return style === 'first' ? ok[0][1] : ok[Math.floor(r() * ok.length)][1]; };
  const bhav = () => { const q = ['great', 'good', 'poor'][Math.floor(r() * 3)]; return { q, value: 10 }; };
  for (let guard = 0; guard < 200 && s.phase !== 'ending'; guard++) {
    if (s.phase === 'subah') {
      if (s.incident) E.resolveIncident(s, 0);
      for (const b of E.timedBeats(s, 'morning')) E.choose(s, b.id, choiceIdx(b), { bhav: bhav() });
      E.finishKhabar(s);
      // restock what is low
      const want = E.suggestRestock(s, style === 'first' ? 0.8 : 1.05); for (const [id, n] of Object.entries(want)) E.buy(s, id, n);
      E.startService(s);
      const perf = style === 'auto' ? null : { total: 14, served: 8 + Math.floor(r() * 7), quality: 0.4 + r() * 0.55, perfect: 3, burnt: 1 };
      E.settleService(s, perf);
    } else if (s.phase === 'explore') {
      while (s.actions > 0) {
        const beats = E.allOpenBeats(s);
        if (beats.length && r() < 0.85) { const b = beats.sort((a, b2) => (b2.main ? 1 : 0) - (a.main ? 1 : 0))[0]; E.moveTo(s, b.loc); E.choose(s, b.id, choiceIdx(b), { bhav: bhav() }); }
        else { const locs = Object.keys(LOC_ACTIONS); const loc = locs[Math.floor(r() * locs.length)]; const acts = E.genericActs(s, loc).filter((a) => a.kind !== 'shop'); if (acts.length) E.doGeneric(s, acts[0], { bhav: { q: 'good', value: 22 } }); else s.actions--; }
      }
      for (const b of E.timedBeats(s, 'evening')) E.choose(s, b.id, choiceIdx(b), { bhav: bhav() });
      E.endDay(s);
      const str = E.serialize(s); const back = E.deserialize(str); if (E.serialize(back) !== str) throw new Error('save mismatch');
    } else if (s.phase === 'hisaab') { E.nextDay(s); }
  }
  if (s.phase !== 'ending') throw new Error('did not end: ' + s.phase + ' day ' + s.day);
  return s;
}
for (const c of E.CAMPAIGNS) {
  const endings = {}; const labels = {}; let amb = 0; const ambs = {}; let cash = 0; let minCash = 1e9;
  for (let i = 0; i < N; i++) {
    try {
      const style = i % 5 === 0 ? 'auto' : i % 7 === 0 ? 'first' : 'rand';
      const s = play(c.id, 1000 + i, style);
      endings[s.ended.id] = (endings[s.ended.id] || 0) + 1; labels[s.ended.label] = (labels[s.ended.label] || 0) + 1;
      for (const a of c.ambitions) { if (AMB[a].check(s.ended.m, s)) ambs[a] = (ambs[a] || 0) + 1; } cash += s.cash; minCash = Math.min(minCash, ...s.history.map((h) => h.cash));
    } catch (e) { fails++; if (fails < 6) console.error(c.id, i, e.stack); }
  }
  // determinism
  const a = E.serialize(play(c.id, 42, 'rand')), b = E.serialize(play(c.id, 42, 'rand'));
  if (a !== b) { fails++; console.error('NON-DETERMINISTIC', c.id); }
  const all = c.endings.map((e) => e.id);
  console.log(`${c.title.padEnd(26)} endings ${JSON.stringify(endings)} | unreached: ${all.filter((x) => !endings[x]).join(',') || '-'} | amb ${c.ambitions.map((a) => a + ':' + Math.round((ambs[a] || 0) / N * 100)).join(' ')} | avg cash ₹${Math.round(cash / N)} | min cash ₹${minCash}`);
}
console.log(fails ? `FAILURES: ${fails}` : 'All campaigns ran clean.');
process.exit(fails ? 1 : 0);
