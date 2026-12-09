// Tapri Tales rules engine. Deterministic: the same seed and the same choices give the same week.
// The state is plain JSON so it saves, loads and replays. Nothing here touches the DOM.
import { MENU, STOCK, UPGRADES, PRICE_LEVELS, WEATHER, CAST, AMBITIONS, LOCATIONS, LOC_ACTIONS, STARTER_MENU, relWord } from './content.js';
import { CAMPAIGNS } from './campaigns/index.js';
import { INCIDENTS } from './incidents.js';

export const VERSION = 1;
export const ACTIONS_PER_DAY = 3;
export const FIXED_COST = 35;

// ---------- seeded randomness ----------
export function hash(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
export function mulberry(a) { return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export const rngFor = (s, tag) => mulberry(hash(`${s.seed}:${s.day}:${tag}`));
const pick = (r, arr) => arr[Math.floor(r() * arr.length) % arr.length];
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const round = Math.round;

export const campaignOf = (s) => CAMPAIGNS.find((c) => c.id === s.campaignId);
export const dayData = (s) => campaignOf(s).days[s.day - 1];

// ---------- new game ----------
export function newGame(campaignId, { ambition, seed, side } = {}) {
  const c = CAMPAIGNS.find((x) => x.id === campaignId);
  if (!c) throw new Error('Unknown campaign ' + campaignId);
  const st = c.start || {};
  const amb = AMBITIONS[ambition] ? ambition : c.ambitions[0];
  const s = {
    v: VERSION, campaignId, seed: seed ?? (Date.now() % 1e9), day: 1, phase: 'subah', step: 'khabar',
    actions: ACTIONS_PER_DAY, freeUsed: false, loc: 'nukkad',
    cash: st.cash ?? 1000, rep: st.rep ?? 50, loyalty: st.loyalty ?? 50, growth: 0, community: 0, comp: st.comp ?? 0,
    stock: {}, prices: { chai: 0, nashta: 0 }, special: null,
    upgrades: [...(st.upgrades || [])], menu: [...(st.menu || STARTER_MENU)],
    rel: {}, flags: { ...(st.flags || {}) }, mem: {}, promises: [], diary: [], decisions: [],
    done: {}, ambition: amb, side: side || (c.side || []).slice(0, 2).map((x) => x.id),
    history: [], terms: { stockDisc: 0, samosaCost: STOCK.samosa.cost, ...(st.terms || {}) },
    mods: { today: {}, tomorrow: {} }, later: [], today: null, weather: 'dhoop', incident: null,
    locActs: {}, startCash: 0, log: [], ended: null,
  };
  for (const id of Object.keys(CAST)) s.rel[id] = { t: 0, w: 0, r: 0, ...(st.rel?.[id] || {}) };
  if (AMBITIONS[amb]?.start?.cash) s.cash += AMBITIONS[amb].start.cash;
  s.startCash = s.cash;
  // opening stock: Raghu Kaka leaves a little on the shelf
  const open = st.stock || { doodh: 6, patti: 2, cheeni: 2, masala: 1, adrak: 1, pav: 4, makkhan: 2, samosa: 3, khari: 1 };
  for (const [k, packs] of Object.entries(open)) addStock(s, k, packs * STOCK[k].pack);
  beginDay(s, true);
  return s;
}

// ---------- stock ----------
export function addStock(s, id, qty) { (s.stock[id] ||= []).push({ q: qty, age: 0 }); }
export const stockQty = (s, id) => (s.stock[id] || []).reduce((a, b) => a + b.q, 0);
function takeStock(s, id, qty) {
  const b = s.stock[id] || [];
  for (const lot of b) { const t = Math.min(lot.q, qty); lot.q -= t; qty -= t; if (!qty) break; }
  s.stock[id] = b.filter((l) => l.q > 0);
}
const canMake = (s, item, avail) => Object.entries(MENU[item].uses).every(([k, n]) => (avail[k] ?? stockQty(s, k)) >= n);
export function packCost(s, id) {
  if (id === 'samosa') return s.terms.samosaCost;
  const disc = ['doodh', 'patti', 'cheeni', 'masala', 'adrak', 'pav', 'makkhan', 'khari'].includes(id) ? s.terms.stockDisc : 0;
  return Math.max(1, round(STOCK[id].cost * (1 - disc)));
}
export function buy(s, id, packs = 1) {
  const cost = packCost(s, id) * packs;
  if (s.cash < cost) return { ok: false, msg: 'Not enough cash in the galla.' };
  s.cash -= cost; addStock(s, id, packs * STOCK[id].pack);
  s.todayBuy = (s.todayBuy || 0) + cost;
  return { ok: true, cost };
}
// Raghu Kaka's list: what today's likely crowd will need, minus what is on the shelf.
export function suggestRestock(s, buffer = 1.05) {
  const list = customerList(s); const need = {};
  const rate = Math.min(0.95, autoRate(s) + 0.12);
  for (const c of list) for (const it of c.items) for (const [k, n] of Object.entries(MENU[it].uses)) need[k] = (need[k] || 0) + n * rate;
  const out = {};
  for (const [k, n] of Object.entries(need)) { if (!STOCK[k]) continue; const gap = n * buffer - stockQty(s, k); if (gap > 0) out[k] = Math.ceil(gap / STOCK[k].pack); }
  return out;
}
export function lifeOf(s, id) {
  let l = STOCK[id].life;
  if (s.upgrades.includes('fridge') && ['doodh', 'malai', 'makkhan'].includes(id)) l += 1;
  if (s.upgrades.includes('tins') && ['pav', 'adrak', 'khari'].includes(id)) l += 1;
  return l;
}
// What will spoil tonight if unsold: shown as a warning, never a surprise.
export function spoilWarnings(s) {
  const out = [];
  for (const id of Object.keys(s.stock)) {
    const q = (s.stock[id] || []).filter((l) => l.age + 1 >= lifeOf(s, id)).reduce((a, b) => a + b.q, 0);
    if (q > 0) out.push({ id, q });
  }
  return out;
}

// ---------- conditions ----------
export function metrics(s) {
  const hist = s.history;
  const ops = hist.length ? hist.reduce((a, h) => a + (h.rate * 0.6 + h.quality * 0.4), 0) / hist.length * 100 : 60;
  const extraMenu = s.menu.filter((m) => !STARTER_MENU.includes(m)).length;
  const growth = clamp(20 + s.upgrades.length * 9 + extraMenu * 8 + s.growth * 4, 0, 100);
  const profit = s.cash - s.startCash;
  const closeCount = Object.entries(s.rel).filter(([id, r]) => id !== 'aman' && (r.t + r.w + r.r) >= 5).length;
  return { cash: s.cash, profit, rep: round(s.rep), loyalty: round(s.loyalty), ops: round(ops), growth: round(growth),
    community: s.community, comp: s.comp, closeCount, wealth: round(clamp(50 + profit / 30, 0, 100)), day: s.day, t: { ...(campaignOf(s).targets || {}) } };
}
function val(s, key, m) {
  if (key.startsWith('f.')) return Number(s.flags[key.slice(2)] || 0);
  if (key.startsWith('rel.')) { const [, id, d] = key.split('.'); const r = s.rel[id] || {}; return d ? (r[d] || 0) : (r.t || 0) + (r.w || 0) + (r.r || 0); }
  if (key === 'stock.samosa') return stockQty(s, 'samosa');
  if (key.startsWith('up.')) return s.upgrades.includes(key.slice(3)) ? 1 : 0;
  return (m ||= metrics(s))[key] ?? 0;
}
export function check(s, c) {
  if (!c) return true;
  if (typeof c === 'function') return !!c(s, metrics(s));
  if (c.all) return c.all.every((x) => check(s, x));
  if (c.any) return c.any.some((x) => check(s, x));
  if (c.not) return !check(s, c.not);
  let ok = true; let m = null;
  if (c.flag) ok &&= [].concat(c.flag).every((f) => !!s.flags[f]);
  if (c.noflag) ok &&= [].concat(c.noflag).every((f) => !s.flags[f]);
  if (c.done) ok &&= [].concat(c.done).every((b) => s.done[b] != null);
  if (c.notdone) ok &&= [].concat(c.notdone).every((b) => s.done[b] == null);
  if (c.chose) ok &&= Object.entries(c.chose).every(([b, i]) => [].concat(i).includes(s.done[b]));
  if (c.eq) ok &&= Object.entries(c.eq).every(([k, v]) => String(s.flags[k]) === String(v));
  if (c.gte) ok &&= Object.entries(c.gte).every(([k, v]) => val(s, k, (m ||= metrics(s))) >= v);
  if (c.lt) ok &&= Object.entries(c.lt).every(([k, v]) => val(s, k, (m ||= metrics(s))) < v);
  if (c.up) ok &&= [].concat(c.up).every((u) => s.upgrades.includes(u));
  return ok;
}

// ---------- effects ----------
const DIMW = { t: 'trusts you', w: 'feels closer to you', r: 'respects you' };
export function apply(s, e, src = '') {
  const chips = [];
  if (!e) return chips;
  if (typeof e === 'function') e = e(s, metrics(s)) || {};
  if (e.cash) { s.cash += e.cash; chips.push({ t: e.cash > 0 ? 'good' : 'bad', x: (e.cash > 0 ? '+' : '−') + 'Rs. ' + Math.abs(e.cash).toLocaleString('en-IN'), k: 'cash' }); }
  if (e.rep) { s.rep = clamp(s.rep + e.rep, 0, 100); chips.push({ t: e.rep > 0 ? 'good' : 'bad', x: e.rep > 0 ? 'Reputation up' : 'Reputation down', k: 'rep' }); }
  if (e.loyalty) { s.loyalty = clamp(s.loyalty + e.loyalty, 0, 100); chips.push({ t: e.loyalty > 0 ? 'good' : 'bad', x: e.loyalty > 0 ? 'Regulars warmer' : 'Regulars cooler', k: 'loyalty' }); }
  if (e.growth) { s.growth += e.growth; if (e.growth > 0) chips.push({ t: 'good', x: 'Growth', k: 'growth' }); }
  if (e.community) { s.community += e.community; if (e.community > 0) chips.push({ t: 'good', x: 'Community', k: 'community' }); }
  if (e.comp) { s.comp = clamp(s.comp + e.comp, 0, 1); chips.push({ t: e.comp > 0 ? 'bad' : 'good', x: e.comp > 0 ? 'Rival stronger' : 'Rival weaker', k: 'comp' }); }
  if (e.rel) for (const [id, d] of Object.entries(e.rel)) {
    const r = s.rel[id] ||= { t: 0, w: 0, r: 0 };
    for (const k of ['t', 'w', 'r']) if (d[k]) {
      r[k] = clamp(r[k] + d[k], -5, 5);
      chips.push({ t: d[k] > 0 ? 'good' : 'bad', x: `${CAST[id]?.name || id} ${d[k] > 0 ? DIMW[k] : DIMW[k].replace('trusts you', 'trusts you less').replace('feels closer to you', 'feels hurt').replace('respects you', 'respects you less')}${d[k] > 0 && Math.abs(d[k]) >= 2 ? ' a lot' : ''}`, k: 'rel', who: id });
    }
  }
  if (e.flag) for (const f of [].concat(e.flag)) s.flags[f] = true;
  if (e.unflag) for (const f of [].concat(e.unflag)) delete s.flags[f];
  if (e.f) Object.assign(s.flags, e.f);
  if (e.inc) for (const [k, v] of Object.entries(e.inc)) s.flags[k] = (Number(s.flags[k]) || 0) + v;
  if (e.mem) for (const [id, t] of Object.entries(e.mem)) (s.mem[id] ||= []).push({ day: s.day, t });
  if (e.promise) { const p = [].concat(e.promise); for (const x of p) { s.promises.push({ ...x, day: s.day, status: 'open' }); s.diary.push({ day: s.day, k: 'promise', t: 'Promise: ' + x.text }); chips.push({ t: 'neutral', x: 'Promise noted in diary', k: 'promise' }); } }
  if (e.keep) for (const id of [].concat(e.keep)) { const p = s.promises.find((x) => x.id === id); if (p && p.status === 'open') { p.status = 'kept'; chips.push({ t: 'good', x: 'Promise kept', k: 'promise' }); } }
  if (e.break) for (const id of [].concat(e.break)) { const p = s.promises.find((x) => x.id === id); if (p && p.status === 'open') { p.status = 'broken'; chips.push({ t: 'bad', x: 'Promise broken', k: 'promise' }); if (p.who) { const r = s.rel[p.who]; r.t = clamp(r.t - 2, -5, 5); } } }
  if (e.stock) for (const [id, q] of Object.entries(e.stock)) { if (q > 0) addStock(s, id, q); else takeStock(s, id, -q); chips.push({ t: q > 0 ? 'good' : 'bad', x: `${q > 0 ? '+' : '−'}${Math.abs(q)} ${STOCK[id].name}`, k: 'stock' }); }
  if (e.unlock) for (const id of [].concat(e.unlock)) if (!s.menu.includes(id)) { s.menu.push(id); chips.push({ t: 'good', x: `New on the menu: ${MENU[id].name}`, k: 'menu' }); }
  if (e.upgrade) for (const id of [].concat(e.upgrade)) if (!s.upgrades.includes(id)) { s.upgrades.push(id); chips.push({ t: 'good', x: `${UPGRADES[id].name} installed`, k: 'upgrade' }); }
  if (e.terms) for (const [k, v] of Object.entries(e.terms)) { s.terms[k] = v; }
  if (e.today) for (const [k, v] of Object.entries(e.today)) s.mods.today[k] = (s.mods.today[k] || 0) + v;
  if (e.tomorrow) for (const [k, v] of Object.entries(e.tomorrow)) s.mods.tomorrow[k] = (s.mods.tomorrow[k] || 0) + v;
  if (e.actions) { s.actions += e.actions; chips.push({ t: e.actions > 0 ? 'good' : 'bad', x: e.actions > 0 ? 'Bonus action' : 'An action used up', k: 'action' }); }
  if (e.later) for (const l of [].concat(e.later)) s.later.push({ day: s.day + (l.in || 1), effects: l.effects, text: l.text, when: l.when });
  if (e.prices) Object.assign(s.prices, e.prices);
  if (e.diary) s.diary.push({ day: s.day, k: 'story', t: e.diary });
  return chips;
}

// ---------- day flow ----------
function beginDay(s, first = false) {
  const d = dayData(s);
  s.phase = 'subah'; s.step = 'khabar'; s.actions = ACTIONS_PER_DAY + (d.bonusActions || 0); s.freeUsed = false; s.loc = 'nukkad';
  s.mods.today = s.mods.tomorrow || {}; s.mods.tomorrow = {};
  s.today = null; s.locActs = {}; s.todayBuy = 0; s.morningChips = [];
  const r = rngFor(s, 'weather');
  const w = typeof d.weather === 'function' ? d.weather(s) : d.weather;
  s.weather = Array.isArray(w) ? pick(r, w) : (w || pick(r, ['dhoop', 'dhoop', 'thand', 'baadal', 'garmi']));
  // delayed consequences land in the morning
  const due = s.later.filter((l) => l.day === s.day); s.later = s.later.filter((l) => l.day !== s.day);
  for (const l of due) if (check(s, l.when)) { s.morningChips.push(...apply(s, l.effects)); if (l.text) s.diary.push({ day: s.day, k: 'story', t: l.text }); s.morningNews = [...(s.morningNews || []), l.text].filter(Boolean); }
  // an everyday incident (Layer 3), picked from the eligible pool with the seed
  const pool = INCIDENTS.filter((i) => (!i.camps || i.camps.includes(s.campaignId)) && (!i.days || i.days.includes(s.day)) && check(s, i.req) && !s.flags['inc_' + i.id]);
  const ri = rngFor(s, 'incident');
  s.incident = !d.noIncident && pool.length && ri() < 0.85 ? pick(ri, pool).id : null;
  if (s.incident) s.flags['inc_' + s.incident] = true;
  if (!first) s.morningNews ||= [];
}
export function finishKhabar(s) { s.step = 'prep'; s.morningNews = []; }

export function incidentOf(s) { return INCIDENTS.find((i) => i.id === s.incident); }
export function resolveIncident(s, idx) {
  const inc = incidentOf(s); if (!inc) return [];
  const ch = inc.choices?.[idx];
  const chips = apply(s, ch ? ch.effects : inc.effects);
  s.incidentDone = true; s.incident = null;
  return chips;
}

// ---------- demand ----------
const SEGMENTS = {
  student:  { w: 0.24, chai: ['cutting', 'cutting', 'adrak', 'kulhad'], food: ['bunmaska', 'khari', 'samosa', 'bunmaska', 'omelette'], foodP: 0.6 },
  commuter: { w: 0.26, chai: ['cutting', 'adrak', 'kadak'], food: ['samosa', 'kachori', 'toast', 'anda'], foodP: 0.45 },
  regular:  { w: 0.24, chai: ['masala', 'kadak', 'masala', 'adrak'], food: ['khari', 'samosa', 'malai', 'pakoda'], foodP: 0.4 },
  elder:    { w: 0.11, chai: ['kadak', 'masala'], food: ['khari', 'toast'], foodP: 0.3 },
  family:   { w: 0.15, chai: ['masala', 'cutting'], food: ['samosa', 'malai', 'bunmaska', 'pakoda', 'kachori'], foodP: 0.7, multi: true },
};
export function priceLevel(v) { return PRICE_LEVELS.find((p) => p.v === v) || PRICE_LEVELS[1]; }
export function demandBreakdown(s) {
  const d = dayData(s); const svc = d.service || {};
  const W = WEATHER[s.weather] || WEATHER.dhoop;
  let weather = W.demand; if (s.upgrades.includes('awning') && weather < 1) weather = 1 - (1 - weather) / 2;
  const price = (priceLevel(s.prices.chai).demand * 0.6 + priceLevel(s.prices.nashta).demand * 0.4);
  const parts = {
    base: 82,
    rep: 0.7 + s.rep / 100 * 0.6,
    loyalty: 0.86 + s.loyalty / 100 * 0.28,
    weather, price,
    sign: s.upgrades.includes('sign') ? 1.06 : 1,
    bench: s.upgrades.includes('bench') ? 1.03 : 1,
    special: s.special ? 1.05 : 1,
    comp: 1 - s.comp * 0.28,
    story: (svc.demand || 1) * (1 + (s.mods.today.demand || 0)),
  };
  for (const fx of d.demandFx || []) if (check(s, fx.when)) parts.story *= fx.mult;
  const total = Math.max(12, round(Object.entries(parts).reduce((a, [k, v]) => k === 'base' ? a : a * v, parts.base)));
  return { parts, total };
}
// Compact words for the morning forecast; formulas stay hidden.
export function forecastWords(s) {
  const { total } = demandBreakdown(s);
  if (total >= 115) return { word: 'Bheed', hint: 'A big crowd is likely.' };
  if (total >= 92) return { word: 'Achha din', hint: 'Steady, busy day ahead.' };
  if (total >= 70) return { word: 'Theek-thaak', hint: 'An ordinary day.' };
  return { word: 'Halka', hint: 'Expect a thin crowd.' };
}
export function customerList(s) {
  const { total } = demandBreakdown(s);
  const r = rngFor(s, 'customers');
  const segs = { ...SEGMENTS, student: { ...SEGMENTS.student, w: SEGMENTS.student.w + (s.mods.today.student || 0) } };
  const svc = dayData(s).service || {};
  if (svc.mix) for (const [k, v] of Object.entries(svc.mix)) segs[k] = { ...segs[k], w: v };
  const tw = Object.values(segs).reduce((a, x) => a + x.w, 0);
  const avail = (it) => s.menu.includes(it);
  const out = [];
  for (let i = 0; i < total; i++) {
    let x = r() * tw, seg = 'regular';
    for (const [k, v] of Object.entries(segs)) { x -= v.w; if (x <= 0) { seg = k; break; } }
    const S = segs[seg];
    let chai = pick(r, S.chai.filter(avail)) || 'cutting';
    if (s.special && MENU[s.special].cat === 'chai' && r() < 0.3) chai = s.special;
    const items = [chai];
    if (r() < S.foodP) { let f = pick(r, S.food.filter(avail)); if (s.special && MENU[s.special].cat === 'nashta' && r() < 0.35) f = s.special; if (f) items.push(f); }
    if (S.multi && r() < 0.35) items.push(pick(r, S.chai.filter(avail)) || 'cutting');
    out.push({ seg, items });
  }
  return out;
}

// The rush-hour sample that the service mini-game plays: about a fifth of the day.
export function rushOrders(s, n = 14) {
  const list = customerList(s); const r = rngFor(s, 'rush');
  const svc = dayData(s).service || {};
  const orders = [];
  for (let i = 0; i < n; i++) orders.push({ ...list[Math.floor(r() * list.length)], id: i });
  // named regulars and story characters drop by
  const vip = (svc.vip || []).filter((v) => !v.when || check(s, v.when));
  vip.forEach((v, i) => { const slot = Math.min(n - 1, 2 + i * 4); orders[slot] = { id: slot, seg: 'vip', who: v.who, items: v.items || ['masala'], note: v.note }; });
  return orders.map((o, i) => ({ ...o, id: i, patience: o.seg === 'elder' ? 1.3 : o.seg === 'commuter' ? 0.8 : o.seg === 'vip' ? 1.2 : 1 }));
}
export function autoRate(s) {
  let r = 0.7;
  for (const u of ['stove', 'kettle', 'counter', 'surface']) if (s.upgrades.includes(u)) r += 0.035;
  if (s.mods.today.prep) r += 0.05;
  return Math.min(0.9, r);
}

export function startService(s) { s.phase = 'service'; s.step = 'service'; }

// perf: { total, served, quality 0..1, perfect, burnt } from the mini-game, or null for auto (Sushila Kaki runs it).
export function settleService(s, perf) {
  const d = dayData(s); const svc = d.service || {};
  const list = customerList(s);
  const r = rngFor(s, 'settle');
  let rate = perf ? clamp(perf.served / Math.max(1, perf.total), 0, 1) : autoRate(s);
  let quality = perf ? clamp(perf.quality, 0, 1) : 0.62;
  // after the rush, the day is calmer: rate drifts toward the stall's steady capacity
  const steady = autoRate(s) + 0.04;
  const dayRate = clamp(rate * 0.65 + steady * 0.35, 0, 0.97);
  const pc = priceLevel(s.prices.chai), pn = priceLevel(s.prices.nashta);
  let revenue = 0, served = 0, outOf = 0, walked = 0; const sold = {}; const short = {};
  const avail = {}; for (const id of Object.keys(STOCK)) avail[id] = stockQty(s, id);
  for (const c of list) {
    if (r() > dayRate) { walked++; continue; }
    // a customer who wanted masala will settle for cutting; nobody settles for no chai
    const items = c.items.map((it) => (MENU[it].cat === 'chai' && !canMake(s, it, avail)) ? (short[it] = (short[it] || 0) + 1, ['cutting', 'kadak', 'masala', 'adrak'].find((x) => s.menu.includes(x) && canMake(s, x, avail)) || it) : it);
    const okItems = items.filter((it) => canMake(s, it, avail));
    if (!okItems.length || (MENU[items[0]].cat === 'chai' && !okItems.includes(items[0]))) { outOf++; items.forEach((it) => { if (!canMake(s, it, avail)) short[it] = (short[it] || 0) + 1; }); continue; }
    for (const it of okItems) {
      for (const [k, n] of Object.entries(MENU[it].uses)) avail[k] -= n;
      const lvl = MENU[it].cat === 'chai' ? pc : pn;
      let price = MENU[it].price * lvl.margin;
      if (it === 'samosa' && s.upgrades.includes('warmer')) price += 0.5;
      if (it === s.special) price += 0.5;
      revenue += price; sold[it] = (sold[it] || 0) + 1;
    }
    items.filter((it) => !okItems.includes(it)).forEach((it) => { short[it] = (short[it] || 0) + 1; });
    served++;
  }
  // consume
  for (const id of Object.keys(STOCK)) { const used = stockQty(s, id) - avail[id]; if (used > 0) takeStock(s, id, used); }
  revenue = round(revenue);
  s.cash += revenue;
  // reputation and loyalty respond to quality, speed and price
  const total = list.length;
  const repD = (quality - 0.6) * 7 + (dayRate - 0.72) * 6 - (outOf / total) * 8 + (pc.rep + pn.rep) / 2;
  const loyD = (dayRate - 0.72) * 8 + (pc.loyalty + pn.loyalty) / 2 + (s.upgrades.includes('bench') ? 0.6 : 0) - (outOf / total) * 6;
  s.rep = clamp(s.rep + repD, 0, 100); s.loyalty = clamp(s.loyalty + loyD, 0, 100);
  s.today = { demand: total, served, walked, outOf, revenue, sold, short, rate: dayRate, rushRate: rate, quality, perfect: perf?.perfect || 0, burnt: perf?.burnt || 0, auto: !perf, repD, loyD, vipServed: perf?.vipServed || [] };
  // story characters who were served well remember it
  for (const who of perf?.vipServed || []) { const rr = s.rel[who]; if (rr) rr.w = clamp(rr.w + 1, -5, 5); }
  if (svc.flagPerf) s.flags[svc.flagPerf] = round(dayRate * 100);
  if (svc.after) s.serviceChips = apply(s, svc.after);
  s.phase = 'explore'; s.step = 'board';
  if (d.skipExplore) s.actions = 0;
  return s.today;
}

// ---------- the board ----------
export function locUnlocked(s, loc) { const c = campaignOf(s); const from = c.locks?.[loc] ?? 1; return s.day >= from; }
export function beatsAt(s, loc) {
  const d = dayData(s);
  return (d.beats || []).filter((b) => (b.at || 'board') === 'board' && b.loc === loc && s.done[b.id] == null && check(s, b.req));
}
export function allOpenBeats(s) { return (dayData(s).beats || []).filter((b) => (b.at || 'board') === 'board' && s.done[b.id] == null && check(s, b.req)); }
export const timedBeats = (s, at) => (dayData(s).beats || []).filter((b) => b.at === at && s.done[b.id] == null && check(s, b.req));
export function genericActs(s, loc) {
  const c = campaignOf(s);
  return (LOC_ACTIONS[loc] || []).filter((a) => !(c.noGeneric || []).includes(a.id) && !s.locActs[a.id] && !(a.kind === 'bhav' && s.flags['bhav_' + a.id] >= 2));
}
export function moveTo(s, loc) { s.loc = loc; }
export function canAct(s, cost = 1) { return s.phase === 'explore' && s.actions >= cost; }

// Can Aman afford this choice right now? Cash costs are worked out on a scratch copy.
export function choiceCost(s, ch) {
  if (!ch || !ch.effects) return 0;
  let e = ch.effects;
  if (typeof e === 'function') e = e(JSON.parse(JSON.stringify(s)), metrics(s)) || {};
  return e.cash < 0 ? -e.cash : 0;
}
export const affordable = (s, ch) => choiceCost(s, ch) <= s.cash;
export const choiceOpen = (s, ch) => check(s, ch.req) && affordable(s, ch);
export function choose(s, beatId, idx, extra = {}) {
  const b = (dayData(s).beats || []).find((x) => x.id === beatId);
  if (!b) throw new Error('No beat ' + beatId);
  const ch = b.choices?.[idx] || null;
  const cost = b.cost ?? (b.main === 'free' ? 0 : 1);
  if (s.phase === 'explore') s.actions = Math.max(0, s.actions - cost);
  s.done[beatId] = idx;
  const chips = [];
  if (b.effects) chips.push(...apply(s, b.effects));
  if (ch) {
    chips.push(...apply(s, ch.effects));
    if (ch.bhav && extra.bhav) { const res = ch.bhav.on?.[extra.bhav.q]; chips.push(...apply(s, res)); if (ch.bhav.term) s.terms[ch.bhav.term] = extra.bhav.value; }
    s.decisions.push({ day: s.day, beat: b.title, choice: ch.label, major: !!b.major });
    if (ch.diary !== false) s.diary.push({ day: s.day, k: 'story', t: ch.diaryText || `${b.title}: ${ch.label}.` });
  }
  return { chips, out: ch?.out || b.out || '', ch };
}
export function doGeneric(s, act, extra = {}) {
  s.actions = Math.max(0, s.actions - 1);
  s.locActs[act.id] = true;
  const chips = [];
  if (act.kind === 'bhav' && extra.bhav) {
    s.flags['bhav_' + act.id] = (s.flags['bhav_' + act.id] || 0) + 1;
    const q = extra.bhav.q;
    if (act.term === 'stockDisc') { const disc = q === 'great' ? 0.15 : q === 'good' ? 0.08 : 0; s.terms.stockDisc = Math.max(s.terms.stockDisc, disc); if (disc) chips.push({ t: 'good', x: `Gupta Ji: ${round(disc * 100)}% off staples`, k: 'terms' }); }
    if (act.term === 'samosaCost') { const v = extra.bhav.value; if (v < s.terms.samosaCost) { s.terms.samosaCost = v; chips.push({ t: 'good', x: `Samosas now Rs. ${v} a tokri`, k: 'terms' }); } }
    const relD = q === 'great' ? { r: 1 } : q === 'good' ? { w: 1 } : { w: -1 };
    chips.push(...apply(s, { rel: { [act.with]: relD } }));
    s.diary.push({ day: s.day, k: 'money', t: `Haggled with ${CAST[act.with].name}.` });
  } else chips.push(...apply(s, act.effects));
  return { chips };
}
export function buyUpgrade(s, id) {
  const u = UPGRADES[id]; if (!u || s.upgrades.includes(id)) return { ok: false };
  if (s.cash < u.cost) return { ok: false, msg: 'Not enough cash.' };
  s.cash -= u.cost; s.upgrades.push(id);
  s.diary.push({ day: s.day, k: 'money', t: `Bought: ${u.name} (Rs. ${u.cost}).` });
  return { ok: true };
}
// One free chat per day with whoever is at the counter.
export function gupshup(s, who) {
  if (s.freeUsed) return null;
  s.freeUsed = true;
  const r = s.rel[who]; r.w = clamp(r.w + 1, -5, 5);
  return { chips: [{ t: 'good', x: `${CAST[who].name} feels closer to you`, k: 'rel', who }] };
}

// Close the shop: auto-resolve the main beat if Aman missed it, settle costs and spoilage.
export function endDay(s) {
  const d = dayData(s);
  const missed = (d.beats || []).filter((b) => (b.main || b.at) && s.done[b.id] == null && check(s, b.req));
  const auto = [];
  for (const b of missed) { const i = b.auto ?? (b.choices ? b.choices.length - 1 : 0); const res = choose(s, b.id, i); auto.push({ beat: b, out: b.missedText || res.out, chips: res.chips, choice: b.choices?.[i]?.label }); }
  if (d.onEnd) apply(s, d.onEnd);
  // spoilage
  const waste = {}; let wasteVal = 0;
  for (const id of Object.keys(s.stock)) {
    const life = lifeOf(s, id);
    s.stock[id] = s.stock[id].filter((lot) => { lot.age++; if (lot.age >= life) { waste[id] = (waste[id] || 0) + lot.q; wasteVal += lot.q * packCost(s, id) / STOCK[id].pack; return false; } return true; });
  }
  s.cash -= FIXED_COST;
  const t = s.today || { revenue: 0, served: 0, demand: 0, rate: 0.7, quality: 0.6 };
  const hist = { day: s.day, revenue: t.revenue, served: t.served, demand: t.demand, outOf: t.outOf || 0, rate: t.rate, quality: t.quality, spent: s.todayBuy || 0, fixed: FIXED_COST, waste: round(wasteVal), wasteItems: waste, cash: s.cash, rep: round(s.rep), loyalty: round(s.loyalty) };
  s.history.push(hist);
  s.phase = 'hisaab'; s.step = 'hisaab';
  s.lastHisaab = { hist, auto, waste };
  return s.lastHisaab;
}
export function nextDay(s) {
  if (s.day >= 5) return finish(s);
  s.day++;
  beginDay(s);
  return null;
}

// ---------- ending ----------
export function finish(s) {
  const c = campaignOf(s); const m = metrics(s);
  const end = c.endings.find((e) => check(s, e.when)) || c.endings[c.endings.length - 1];
  const amb = AMBITIONS[s.ambition];
  const ambOk = amb ? amb.check(m, s) : false;
  const side = (c.side || []).filter((x) => s.side.includes(x.id)).map((x) => ({ id: x.id, text: x.text, ok: !!x.check(s, m) }));
  const chars = (c.featured || []).map((id) => ({ id, word: relWord(s.rel[id]), note: (s.mem[id] || []).slice(-1)[0]?.t || '' }));
  const epilogue = typeof end.epilogue === 'function' ? end.epilogue(s, m) : (end.epilogue || []);
  const extra = (c.epilogue || []).filter((x) => check(s, x.when)).map((x) => x.t);
  s.ended = { id: end.id, label: end.label, title: end.title, text: end.text, epilogue: [...[].concat(epilogue), ...extra], ambition: s.ambition, ambOk, side, chars,
    dims: { Wealth: m.wealth, Reputation: m.rep, Loyalty: m.loyalty, Operations: m.ops, Growth: m.growth }, m,
    promises: s.promises.map((p) => ({ text: p.text, status: p.status })), decisions: s.decisions.filter((d) => d.major).slice(0, 8) };
  s.phase = 'ending'; s.step = 'ending';
  return s.ended;
}

// ---------- save ----------
export const serialize = (s) => JSON.stringify(s);
export function deserialize(str) {
  const s = JSON.parse(str);
  if (!s || s.v !== VERSION || !CAMPAIGNS.find((c) => c.id === s.campaignId)) throw new Error('Save is from another version');
  return s;
}
export { CAMPAIGNS, LOCATIONS };
