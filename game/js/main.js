// Tapri Tales client: screens, flow and animation. All rules live in engine.js.
import * as E from './engine.js';
import { MENU, STOCK, UPGRADES, PRICE_LEVELS, WEATHER, CAST, LOCATIONS, LOOP, AMBITIONS, ambText, ACTS, ACT_HI, LABELS, CUPS, SIGNS, BACKSTORY, relWord } from './content.js';
import { imgBoard, TRACK, atIndex } from './imgboard.js';
import { face, pawn, board, locScene, tapriScene, icon, khabarArt, WEATHER_IC, LOOP_D, INK } from './art.js';
import { serviceIntro, runService } from './service.js';
import { bhavTaal } from './bhavtaal.js';
import { play, buzz, isMuted, setMuted } from './sfx.js';
import { gupshupLine, aiAvailable } from './dialogue.js';

const app = document.getElementById('app');
const toastEl = document.getElementById('toast');
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const rs = (n) => (n < 0 ? '−' : '') + 'Rs. ' + Math.abs(Math.round(n)).toLocaleString('en-IN');
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// ---------- storage ----------
const LS = { save: 'tt_save_v1', meta: 'tt_meta_v1' };
const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch { /* storage blocked: keep playing */ } }, del(k) { try { localStorage.removeItem(k); } catch { /* ignore */ } } };
const META0 = { endings: {}, cup: 'cutting', sign: 'red', best: 0, settings: { fs: 'm', diff: 'normal', reduce: false, ai: false }, plays: 0 };
let META = (() => { try { return { ...META0, ...JSON.parse(store.get(LS.meta) || '{}') }; } catch { return { ...META0 }; } })();
META.settings = { ...META0.settings, ...(META.settings || {}) };
const saveMeta = () => store.set(LS.meta, JSON.stringify(META));
let G = null;
try { const raw = store.get(LS.save); if (raw) G = E.deserialize(raw); } catch { G = null; }
const save = () => { if (G) store.set(LS.save, E.serialize(G)); };
const endingCount = () => Object.values(META.endings).reduce((a, l) => a + l.length, 0);

const U = { screen: 'title', tab: 'board', pick: null, amb: null, diary: 'story', busy: false, sheet: null };
function applySettings() {
  const h = document.documentElement;
  h.classList.remove('fs-s', 'fs-m', 'fs-l', 'fs-xl'); h.classList.add('fs-' + META.settings.fs);
  h.classList.toggle('reduce', !!META.settings.reduce);
}
applySettings();
const isWide = () => innerWidth >= 1000;
addEventListener('resize', () => { const w = isWide(); if (w !== U.wasWide) { U.wasWide = w; if (U.screen === 'game') render(); } });

function toast(msg) { toastEl.textContent = msg; toastEl.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => toastEl.classList.remove('on'), 2400); }
const chipsHTML = (chips) => `<div class="chips">${(chips || []).map((c, i) => `<span class="chip ${c.t}" style="animation-delay:${i * 0.07}s">${c.who ? face(c.who, { size: 20 }) : ''}${esc(c.x)}</span>`).join('')}</div>`;

// ---------- render root ----------
function render() {
  U.wasWide = isWide();
  app.classList.toggle('wide', U.screen === 'game' && isWide()); app.classList.toggle('full', U.screen === 'title');
  const s = U.screen;
  if (s === 'title') { app.innerHTML = titleView(); requestAnimationFrame(afterHome); }
  else if (s === 'campaigns') app.innerHTML = campaignsView();
  else if (s === 'yaadein') app.innerHTML = yaadeinView();
  else if (s === 'help') app.innerHTML = helpView();
  else if (s === 'ending') app.innerHTML = endingView();
  else if (s === 'game') { app.innerHTML = gameView(); afterBoard(); maybeCoach(); }
  window.scrollTo?.(0, 0);
}

// ---------- title: pinned, cinematic scroll story (same engine idea as Saunchiraiya) ----------
// Each .st is tall; its .st-pin sticks to the screen while --p (0→1) drives the scene.
function titleView() {
  const cont = G && G.phase !== 'ending' ? `<button class="btn primary xl block" data-go="continue">Continue · Din ${G.day}</button>` : '';
  const STOPS = 6;
  const day = [['news', 'Subah', 'Read the khabar. Stock the shelf.', 'img/khabar/press.webp'], ['kettle', 'Rush hour', 'Pour in the green. Serve before they walk.', 'img/khabar/crowd.webp'], ['map', 'Gulabganj', 'Three moves. Who will you meet?', 'img/scenes/bazaar.webp'], ['ledger', 'Hisaab', 'Count the galla. People remember.', 'img/khabar/meeting.webp']];
  const pins = [['college', 24, 22], ['maidan', 50, 16], ['station', 78, 22], ['basti', 20, 60], ['bazaar', 80, 60], ['nukkad', 50, 84]];
  const cast = ['raghu', 'sushila', 'bunty', 'gudiya', 'mishra', 'kamla', 'chhotu'];
  return `<div class="story" data-story>
  <div class="st-rope" aria-hidden="true"><i class="st-fill"></i><img class="st-rider" src="img/tiles/pawn_cutting.webp" alt="">${Array.from({ length: STOPS + 1 }, (_, i) => `<b style="--k:${i}"></b>`).join('')}</div>

  <section class="st st-hero">
    <div class="st-pin">
      <div class="h-glow"></div>
      <div class="h-board"><img src="img/board.webp" alt="The town of Gulabganj"></div>
      <header class="h-head"><h1 class="game-name"><span class="g1">Tapri</span><span class="g2">Tales</span></h1><p class="h-tag">Gulabganj, 2001 · one tea stall · your call</p></header>
      <div class="h-cast">${cast.map((c, i) => `<span style="--k:${i}">${face(c, { size: 64 })}</span>`).join('')}</div>
      <nav class="h-menu">${cont}<button class="btn ${cont ? '' : 'primary xl'} block" data-go="campaigns">${cont ? 'New story' : 'Start playing'}</button>
        <div class="pair"><button class="btn teal" data-go="help">${icon('diary', 22)} How to play</button><button class="btn gold" data-go="yaadein">${icon('star', 22)} Yaadein</button></div></nav>
      <span class="h-cue">Scroll for the story <i>↓</i></span>
    </div>
  </section>

  <section class="st st-dawn">
    <div class="st-pin">
      <div class="dw-art">${tapriScene({ upgrades: [], weather: 'dhoop', sign: META.sign, time: 'day' })}</div>
      <p class="st-line l1"><span>Gulabganj, 2001.</span><span>Chai at every corner.</span></p>
      <p class="st-line l2"><span>Raghu Kaka’s stall</span><span>has poured since 1979.</span></p>
    </div>
  </section>

  <section class="st st-keys">
    <div class="st-pin">
      <p class="st-kick">Chabi aur notice</p>
      <div class="ky-art">${khabarArt('notice')}</div>
      <div class="ky-say ky-a">${face('raghu', { size: 96 })}<div class="ky-bub"><b>Raghu Kaka</b>The keys are yours now, beta.</div></div>
      <div class="ky-say ky-b">${face('aman', { size: 96 })}<div class="ky-bub"><b>Aman</b>And this notice on the wall, Kaka?</div></div>
      <p class="st-line l3"><span>Five days.</span><span>One stall to save.</span></p>
    </div>
  </section>

  <section class="st st-day" data-steps="4">
    <div class="st-pin">
      <p class="st-kick">Ek din ki tapri</p>
      <div class="dy-track"><i class="dy-road"></i><i class="dy-done"></i>${day.map(([ic], i) => `<span class="dy-m" style="--k:${i}">${icon(ic, 72)}</span>`).join('')}<img class="dy-pawn" src="img/tiles/pawn_cutting.webp" alt=""></div>
      <div class="dy-cap">${day.map(([, h, t, pic], i) => `<div class="dc" data-i="${i}"><img class="dc-pic" src="${pic}" alt=""><small>${i + 1} / 4</small><b>${h}</b><span>${t}</span></div>`).join('')}</div>
    </div>
  </section>

  <section class="st st-town">
    <div class="st-pin">
      <p class="st-kick">Gulabganj ke kone</p>
      <div class="tw-map"><img src="img/board.webp" alt="">${pins.map(([k, x, y], i) => `<span class="tw-pin" style="left:${x}%;top:${y}%;--k:${i}">${esc(LOCATIONS[k].name)}</span>`).join('')}</div>
      <p class="st-line l4"><span>Six corners. Three moves a day.</span></p>
    </div>
  </section>

  <section class="st st-choice">
    <div class="st-pin">
      <p class="st-kick">Faisla</p>
      <div class="ch-card"><div class="ch-art">${khabarArt('plaza')}</div><div class="ch-who">${face('verma', { size: 70 })}<b>Verma Ji offers cash for your corner.</b></div>
        <div class="ch-opts"><span class="up">▲ New kettle, new bench</span><span class="dn">▼ Gupta Ji stops trusting you</span></div>
        <div class="ch-bars">${[['Paisa', 86, 'var(--leaf)'], ['Naam', 44, 'var(--teal)'], ['Dosti', 22, 'var(--rani)']].map(([l, v, c]) => `<div class="hb"><span class="hl">${l}</span><span class="bar"><i style="--w:${v}%;background:${c}"></i></span></div>`).join('')}</div></div>
      <p class="st-line l5"><span>No right answers.</span><span>People remember.</span></p>
    </div>
  </section>

  <section class="st-end">
    <h2>Shutter up, Aman.</h2>
    <p>Six stories · five days each · phone or laptop</p>
    <div class="e-strip">${E.CAMPAIGNS.map((c) => `<button class="e-story" data-go="campaigns">${khabarArt(c.days[0].khabar.art)}<b>${esc(c.title)}</b></button>`).join('')}</div>
    <div class="e-menu">${cont}<button class="btn ${cont ? '' : 'primary xl'} block" data-go="campaigns">${cont ? 'New story' : 'Start playing'}</button>
      <div class="pair"><button class="btn teal" data-go="help">${icon('diary', 22)} How to play</button><button class="btn gold" data-go="yaadein">${icon('star', 22)} Yaadein</button></div>
      <div class="row" style="justify-content:center"><button class="icon-btn bare" data-go="settings" aria-label="Settings">${icon('gear', 30)}</button><button class="icon-btn bare" data-go="mute" aria-label="Sound">${icon(isMuted() ? 'mute' : 'sound', 30)}</button></div></div>
  </section>
  <button class="st-float btn primary" data-go="${cont ? 'continue' : 'campaigns'}">${cont ? `Continue · Din ${G.day}` : 'Start playing'}</button>
</div>`;
}
const STORY = { raf: 0, secs: [], rope: null, flt: null };
function storyFrame() {
  STORY.raf = 0;
  if (!STORY.secs.length || !document.body.contains(STORY.secs[0])) { removeEventListener('scroll', storyScroll); removeEventListener('resize', storyScroll); return; }
  const vh = innerHeight;
  for (const el of STORY.secs) {
    const r = el.getBoundingClientRect();
    if (r.bottom < -vh || r.top > vh * 1.5) continue;
    const p = Math.max(0, Math.min(1, -r.top / Math.max(1, el.offsetHeight - vh)));
    el.style.setProperty('--p', p.toFixed(4));
    const n = +el.dataset.steps;
    if (n) { const k = Math.min(n - 1, Math.floor(p * n * 0.999)); if (el.dataset.at !== String(k)) { el.dataset.at = k; const pw = el.querySelector('.dy-pawn'); if (pw) { pw.style.animation = 'none'; void pw.offsetWidth; pw.style.animation = ''; } } }
  }
  const doc = document.documentElement, all = Math.max(0, Math.min(1, scrollY / Math.max(1, doc.scrollHeight - vh)));
  STORY.rope.style.setProperty('--t', all.toFixed(4));
  STORY.flt.classList.toggle('on', scrollY > vh * 0.9 && all < 0.9);
}
function storyScroll() { if (!STORY.raf) STORY.raf = requestAnimationFrame(storyFrame); }
function afterHome() {
  const s = app.querySelector('[data-story]'); if (!s) return;
  STORY.secs = [...s.querySelectorAll('.st')]; STORY.rope = s.querySelector('.st-rope'); STORY.flt = s.querySelector('.st-float');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) s.classList.add('calm');
  addEventListener('scroll', storyScroll, { passive: true }); addEventListener('resize', storyScroll);
  storyFrame();
}

// ---------- campaign select ----------
function campaignsView() {
  return `<div class="topbar"><button class="icon-btn" data-go="title" aria-label="Back">←</button><h2 style="font-size:1.6rem">Choose a story</h2></div>
  <div class="screen"><div class="camp-grid">${E.CAMPAIGNS.map((c) => { const got = META.endings[c.id] || []; return `<button class="card camp" data-camp="${c.id}">
    <div class="art">${khabarArt(c.days[0].khabar.art)}<span class="num">${c.n}</span><span class="stamps" title="Endings found">${c.endings.map((e) => `<i class="${got.includes(e.id) ? 'got' : ''}"></i>`).join('')}</span></div>
    <div class="info"><div class="hi">${c.hi}</div><h3>${c.title}</h3><p>${c.tagline}</p></div></button>`; }).join('')}</div></div>`;
}
function campaignSheet(id) {
  const c = E.CAMPAIGNS.find((x) => x.id === id);
  const unlocked = (a) => ['favourite', 'paisa', 'master', 'champion'].includes(a) || (a === 'expansionist' && endingCount() >= 1) || (a === 'comeback' && endingCount() >= 2) || (a === 'adda' && endingCount() >= 3);
  const ambs = c.ambitions; U.amb = U.amb && ambs.includes(U.amb) && unlocked(U.amb) ? U.amb : ambs.find(unlocked);
  openSheet(`<div class="scene-wrap">${khabarArt(c.days[0].khabar.art)}<div class="scene-title"><div><div class="hi">${c.hi}</div><h2>${c.title}</h2></div></div></div>
    <div class="body"><p style="margin:.2rem 0 .6rem">${c.blurb}</p>
    <div class="row small"><span class="tag cream">${c.theme}</span><span class="tag cream">5 days · 60–90 min</span></div>
    <h3 style="margin:.9rem 0 .3rem;font-size:1.1rem">Who’s in it</h3><div class="people">${c.featured.map((f) => `<div class="person">${face(f, { size: 50 })}<span>${CAST[f].name}</span></div>`).join('')}</div>
    <h3 style="margin:.6rem 0 .4rem;font-size:1.1rem">Pick your ambition</h3>
    <div class="amb-pick">${ambs.map((a) => { const A = AMBITIONS[a]; const ok = unlocked(a); return `<button class="amb-opt ${ok ? '' : 'lockd'}" data-amb="${a}" aria-pressed="${U.amb === a}" ${ok ? '' : 'disabled'}>${icon(ok ? A.icon : 'lock', 34)}<div><div style="font-weight:800">${A.name}</div><div class="small muted">${ok ? ambText(a, c) : 'Find more endings to unlock'}</div></div></button>`; }).join('')}</div>
    <h3 style="margin:.9rem 0 .3rem;font-size:1.1rem">Side objectives</h3>${(c.side || []).slice(0, 2).map((x) => `<div class="kv small"><span>${x.text}</span></div>`).join('')}
    <button class="btn primary block xl" style="margin-top:1rem" data-start="${c.id}">Begin · Din 1</button></div>`);
}

// ---------- game layout ----------
function topbar() {
  const d = G.day, act = ACTS[d - 1];
  const phaseName = { subah: 'Subah', service: 'Dukaan Khuli', explore: 'Gulabganj', hisaab: 'Dukaan Band', ending: 'Anjaam' }[G.phase];
  const toks = G.phase === 'explore' ? `<span class="tokens" aria-label="${G.actions} actions left">${Array.from({ length: Math.max(3, G.actions) }, (_, i) => `<span class="tk ${i < G.actions ? '' : 'spent'}">${icon('kulhad', 22)}</span>`).join('')}</span>` : `<span class="pill wx-pill">${icon(WEATHER_IC[G.weather], 22)}<span>${WEATHER[G.weather].name}</span></span>`;
  return `<div class="topbar"><div class="daychip"><span class="dnum">${d}</span><span><div class="dact">${act}</div><div class="dphase">${phaseName}</div></span></div>
    <span class="pill cash ${G.cash < 0 ? 'neg' : ''}" id="cashPill">${icon('coin', 22)}<b class="num">${rs(G.cash)}</b></span>${toks}
    <button class="icon-btn guide-btn" data-go="guide" aria-label="How this screen works">?</button><button class="icon-btn bare" data-go="settings" aria-label="Menu">${icon('gear', 30)}</button></div>`;
}
function tabs() {
  const t = (k, ic, lbl, dot) => `<button class="tab" role="tab" data-tab="${k}" aria-selected="${U.tab === k}">${icon(ic, 26)}${lbl}${dot ? '<span class="dot"></span>' : ''}</button>`;
  return `<nav class="tabs"><div class="tabs-in" role="tablist">${t('tapri', 'tapri', 'Tapri', G.phase === 'subah')}${t('board', 'map', 'Gulabganj', G.phase === 'explore' && E.allOpenBeats(G).length)}${t('diary', 'diary', 'Diary')}</div></nav>`;
}
function gameView() {
  if (isWide()) {
    const right = U.tab === 'board' ? 'tapri' : U.tab;
    return `${topbar()}<div class="screen"><div class="game-grid"><div class="side-board">${boardPanel()}</div>
      <div><div class="row" style="margin-bottom:.7rem"><span class="seg">${['tapri', 'diary'].map((k) => `<button data-tab="${k}" aria-pressed="${right === k}">${k === 'tapri' ? 'Tapri' : 'Diary'}</button>`).join('')}</span></div>${right === 'diary' ? diaryPanel() : tapriPanel()}</div></div></div>${ctaBar()}`;
  }
  const body = U.tab === 'tapri' ? tapriPanel() : U.tab === 'diary' ? diaryPanel() : boardPanel();
  return `${topbar()}<div class="screen">${body}</div>${ctaBar()}${tabs()}`;
}
function ctaBar() {
  let b = '';
  if (G.phase === 'subah' && G.step === 'prep') b = `<button class="btn primary xl" data-act="open">${icon('kettle', 30)} Dukaan kholo!</button>`;
  else if (G.phase === 'service') b = `<button class="btn primary xl" data-act="open">${icon('kettle', 30)} Back to the counter</button>`;
  else if (G.phase === 'explore') b = `<button class="btn ${G.actions ? 'gold' : 'primary xl'}" data-act="close">${G.actions ? `Close the shop early (${G.actions} left)` : 'Dukaan band karo · close for the day'}</button>`;
  else if (G.phase === 'hisaab') b = `<button class="btn primary xl" data-act="hisaab">Open the ledger</button>`;
  return b ? `<div class="cta-bar">${b}</div>` : '';
}

// ---------- board ----------
function markers() {
  const m = {};
  for (const b of E.allOpenBeats(G)) { const x = m[b.loc] ||= { count: 0, who: b.who, main: false }; x.count++; if (b.main) { x.main = true; x.who = b.who; } }
  return m;
}
function boardPanel() {
  const locked = LOOP.filter((l) => !E.locUnlocked(G, l));
  const mk = G.phase === 'explore' ? markers() : {};
  const flood = G.campaignId === 'monsoon' && G.day >= 3 && G.day <= 4;
  const time = G.phase === 'hisaab' ? 'dusk' : 'day';
  let hint = '';
  if (G.phase === 'subah') hint = 'The shutter is still down. Plan the day at the Tapri first.';
  else if (G.phase === 'explore') hint = G.actions ? `Tap a place to see what’s happening. Each visit costs ${icon('kulhad', 18)} one action.` : 'Out of actions. Close the shop for the day.';
  else if (G.phase === 'hisaab') hint = 'Evening falls over Gulabganj.';
  return `<div class="phase-banner"><div><h2>Gulabganj</h2><div class="sub">${esc(E.campaignOf(G).title)} · ${ACT_HI[G.day - 1]}</div></div></div>
    <div class="board-wrap">${imgBoard({ markers: mk, locked, here: G.loc, openBeats: G.phase === 'explore' ? E.allOpenBeats(G) : [], flood, cup: META.cup })}</div>
    <p class="board-hint">${hint}</p>
    <div class="legend sym">${[['twist','Plot twist awaits'],['decide','New decision'],['action','Action'],['step','Step'],['outcome','Din ka hisaab']].map(([k,t]) => `<span><i class="lg ${k}"></i>${t}</span>`).join('')}</div><p class="board-dir small muted">The road runs clockwise from Lakshmi Tea Stall (HOME).</p>`;
}
// the pawn hops tile by tile along the clockwise track
const P = { at: atIndex, n: TRACK.length };
const pcs = (p) => [`${(p.x / 1086 * 100).toFixed(3)}%`, `${(p.y / 1448 * 100).toFixed(3)}%`];
function setPawn(el, i) { const [x, y] = pcs(TRACK[i]); el.style.left = x; el.style.top = y; }
function afterBoard() {
  const el = app.querySelector('.screen .ib-pawn'); if (!el) return;
  setPawn(el, P.at[G.loc] ?? 0);
}
async function movePawn(to) {
  const el = app.querySelector('.screen .ib-pawn');
  if (!el || G.loc === to) { E.moveTo(G, to); return; }
  const a = P.at[G.loc] ?? 0, b = P.at[to] ?? 0, n = P.n;
  const fwd = (b - a + n) % n; // always clockwise: the road only runs one way
  const hop = el.querySelector('.ib-hop');
  const per = META.settings.reduce ? 8 : Math.max(60, Math.min(120, 1500 / Math.max(1, fwd)));
  el.style.setProperty('--per', per + 'ms'); el.classList.add('hopping');
  for (let k = 1; k <= fwd; k++) {
    setPawn(el, (a + k) % n);
    hop.classList.remove('h'); void hop.offsetWidth; hop.classList.add('h');
    if (k % 3 === 0) play('hop');
    await wait(per);
  }
  el.classList.remove('hopping');
  E.moveTo(G, to); save();
  await wait(120);
}

// ---------- location sheet ----------
function peopleAt(loc) {
  const c = E.campaignOf(G); const set = new Set();
  for (const b of E.beatsAt(G, loc)) if (b.who && b.who !== 'aman') set.add(b.who);
  for (const id of c.featured) if (CAST[id].home === loc) set.add(id);
  if (loc === 'nukkad') { set.add('raghu'); set.add('sushila'); }
  return [...set].slice(0, 6);
}
function openLocation(loc) {
  if (!E.locUnlocked(G, loc)) { const from = E.campaignOf(G).locks[loc]; toast(`${LOCATIONS[loc].name} opens on Din ${from}.`); play('wrong'); return; }
  play('page');
  const L = LOCATIONS[loc];
  const beats = G.phase === 'explore' ? E.beatsAt(G, loc) : [];
  const acts = G.phase === 'explore' ? E.genericActs(G, loc) : [];
  const ppl = peopleAt(loc);
  const canDo = G.phase === 'explore' && G.actions > 0;
  const beatBtn = (b) => `<button class="act story ${b.main ? 'main' : ''}" data-beat="${b.id}" ${canDo || (b.cost === 0) ? '' : 'disabled'}>${face(b.who || 'aman', { size: 48 })}<div><div class="row" style="gap:.3rem;margin-bottom:.15rem">${b.main ? '<span class="tag chili">Main story</span>' : '<span class="tag cream">Story</span>'}${b.major ? '<span class="tag">Big decision</span>' : ''}</div><div class="t">${esc(b.title)}</div><div class="d">${esc(CAST[b.who]?.name || '')}</div></div><span class="cost">${icon('kulhad', 26)}1</span></button>`;
  const actBtn = (a) => `<button class="act" data-gact="${a.id}" data-loc="${loc}" ${canDo ? '' : 'disabled'}>${icon(a.kind === 'bhav' ? 'coin' : a.kind === 'shop' ? 'sign' : { nukkad: 'kettle', station: 'people', college: 'star', basti: 'heart', maidan: 'sun' }[loc] || 'star', 40)}<div><div class="t">${esc(a.title)}</div><div class="d">${esc(a.text)}</div></div><span class="cost">${icon('kulhad', 26)}1</span></button>`;
  const gup = loc === 'nukkad' && !G.freeUsed && G.phase !== 'hisaab' ? `<button class="act" data-gup="1">${icon('people', 40)}<div><div class="t">Gupshup at the counter</div><div class="d">Chat with a regular. Free, once a day.</div></div><span class="cost tiny">FREE</span></button>` : '';
  let status = '';
  if (G.phase === 'subah') status = '<p class="small muted" style="margin:.6rem 0 0">Open the shop first. You can visit places after the morning rush.</p>';
  else if (G.phase === 'explore' && !G.actions) status = '<p class="small muted" style="margin:.6rem 0 0">No actions left today. Close the shop and come back tomorrow.</p>';
  else if (G.phase === 'explore' && !beats.length && !acts.length) status = '<p class="small muted" style="margin:.6rem 0 0">Nothing more to do here today.</p>';
  openSheet(`<div class="scene-wrap">${locScene(loc, { weather: G.weather, sign: META.sign })}<div class="scene-title"><div><div class="hi">${L.hi}</div><h2>${L.name}</h2></div></div></div>
    <div class="body"><p class="small muted" style="margin:.1rem 0 .4rem">${L.role}</p>
    ${ppl.length ? `<div class="people">${ppl.map((p) => `<div class="person">${face(p, { size: 52 })}<span>${CAST[p].name}</span><span class="rw">${relWord(G.rel[p])}</span></div>`).join('')}</div>` : ''}
    ${beats.map(beatBtn).join('')}${acts.map(actBtn).join('')}${gup}${status}</div>`, loc);
}
function openSheet(html, loc) {
  closeSheet();
  const back = document.createElement('div'); back.className = 'sheet-back';
  const sh = document.createElement('div'); sh.className = 'sheet'; sh.setAttribute('role', 'dialog'); sh.dataset.loc = loc || '';
  sh.innerHTML = `<div class="grab"></div><button class="icon-btn close" data-close aria-label="Close">✕</button>${html}`;
  back.addEventListener('click', closeSheet);
  document.body.append(back, sh); U.sheet = sh;
  sh.addEventListener('click', onClick);
}
function closeSheet() { document.querySelectorAll('.sheet,.sheet-back').forEach((n) => n.remove()); U.sheet = null; }

// ---------- story scenes ----------
function sceneLines(b) { const l = typeof b.lines === 'function' ? b.lines(G) : (b.lines || []); return l.length ? l : [{ w: b.who, t: b.text || '' }]; }
function openScene(b, { at = G.loc } = {}) {
  return new Promise((resolve) => {
    closeSheet();
    const el = document.createElement('div'); el.className = 'scene-overlay'; el.setAttribute('role', 'dialog');
    const loc = b.loc || at;
    el.innerHTML = `<div class="bg">${loc === 'nukkad' && b.at ? tapriScene({ upgrades: G.upgrades, weather: G.weather, sign: META.sign, time: b.at === 'evening' ? 'dusk' : 'day' }) : locScene(loc, { weather: G.weather, sign: META.sign })}</div>
      <div class="top"><span class="tag chili">${b.main ? 'Main story' : b.at === 'morning' ? 'Subah' : b.at === 'evening' ? 'Shaam' : 'Story'}</span><span class="tag cream">${esc(b.title)}</span></div>
      <div class="stage"><div class="speaker"></div><div class="bubble" aria-live="polite"></div><div class="choices"></div></div>`;
    document.body.appendChild(el);
    const lines = sceneLines(b);
    const spk = el.querySelector('.speaker'), bub = el.querySelector('.bubble'), chs = el.querySelector('.choices');
    let i = -1, typing = null, full = '';
    const showSpeaker = (w, mood = 'neutral') => { const c = CAST[w] || CAST.aman; spk.innerHTML = `${face(w || 'aman', { size: 92, mood })}<div><div class="name">${esc(c.name)}</div><div class="role">${esc(c.role || '')}</div></div>`; };
    function type(text, cls) {
      bub.className = 'bubble ' + (cls || ''); full = text; let k = 0; clearInterval(typing);
      const speed = META.settings.reduce ? 0 : 16;
      if (!speed) { bub.innerHTML = esc(text) + '<span class="more">tap ▸</span>'; spk.classList.remove('talking'); return; }
      spk.classList.add('talking'); bub.textContent = '';
      typing = setInterval(() => { k += 2; bub.textContent = text.slice(0, k); if (k % 12 === 0) play('tick'); if (k >= text.length) { clearInterval(typing); typing = null; spk.classList.remove('talking'); bub.innerHTML = esc(text) + '<span class="more">tap ▸</span>'; } }, speed);
    }
    function next() {
      if (typing) { clearInterval(typing); typing = null; spk.classList.remove('talking'); bub.innerHTML = esc(full) + '<span class="more">tap ▸</span>'; return; }
      i++;
      if (i < lines.length) { const L = lines[i]; const aside = /^\(.*\)$/.test(L.t.trim()); if (i === 0 || L.w !== lines[i - 1].w) showSpeaker(L.w); type(L.t.replace(/^\((.*)\)$/, '$1'), L.w === 'aman' ? 'aman' + (aside ? ' aside' : '') : (aside ? 'aside' : '')); return; }
      bub.removeEventListener('click', next); spk.removeEventListener('click', next);
      bub.querySelector('.more')?.remove();
      showChoices();
    }
    function showChoices() {
      if (!b.choices || !b.choices.length) { finish(null, -1); return; }
      chs.innerHTML = b.choices.map((ch, k) => { const okReq = E.check(G, ch.req); const okCash = E.affordable(G, ch); const ok = okReq && okCash; return `<button class="choice" data-k="${k}" ${ok ? '' : 'disabled'}><div class="lbl">${esc(ch.label)}${ch.bhav ? ` <span class="tag teal">Bhav Taal</span>` : ''}</div>
        <div class="hm">${(ch.hits || []).map((h) => `<span class="h">${esc(h)}</span>`).join('')}${(ch.misses || []).filter((m) => m && m !== '—').map((m) => `<span class="m">${esc(m)}</span>`).join('')}</div>${ok ? '' : `<div class="lock">${okReq ? `Needs ${rs(E.choiceCost(G, ch))} in the galla` : lockReason(ch.req)}</div>`}</button>`; }).join('');
      chs.querySelectorAll('.choice').forEach((n) => n.addEventListener('click', () => pick(+n.dataset.k)));
      if (!(META.coach || {}).choice) { chs.insertAdjacentHTML('afterbegin', `<div class="coach-hint">${icon('star', 20)}<span><b class="up">▲</b> what you may gain · <b class="dn">▼</b> what you may lose. No answer is “right”. People remember.</span></div>`); META.coach = { ...(META.coach || {}), choice: true }; saveMeta(); }
      // If nothing can be picked right now (not enough cash, missing requirement), never trap the player.
      if (!chs.querySelector('.choice:not([disabled])')) {
        chs.insertAdjacentHTML('beforeend', `<button class="btn block" data-later>Not now · come back later</button>`);
        chs.querySelector('[data-later]').addEventListener('click', () => { play('page'); el.remove(); resolve(null); });
      }
      setTimeout(() => chs.querySelector('.choice:not([disabled])')?.focus?.(), 50);
    }
    function pick(k) {
      const ch = b.choices[k]; play('tap'); buzz(10);
      if (ch.bhav) { const bh = ch.bhav; bhavTaal({ ...bh, diff: META.settings.diff }, (res) => finish(ch, k, res)); }
      else finish(ch, k);
    }
    function finish(ch, k, bhavRes) {
      const res = E.choose(G, b.id, Math.max(0, k), bhavRes ? { bhav: bhavRes } : {});
      save();
      const good = res.chips.filter((c) => c.t === 'good').length, bad = res.chips.filter((c) => c.t === 'bad').length;
      if (b.who && b.who !== 'aman') showSpeaker(b.who, good > bad ? 'happy' : bad > good ? 'worried' : 'neutral');
      chs.innerHTML = '';
      bub.className = 'bubble outcome';
      bub.innerHTML = `${ch ? `<div class="tiny muted" style="font-weight:800;text-transform:uppercase;letter-spacing:.06em">You chose: ${esc(ch.label)}</div>` : ''}<div style="margin-top:.25rem">${esc(res.out || '')}</div>${chipsHTML(res.chips)}`;
      play(good >= bad ? 'serve' : 'sad');
      if (res.chips.some((c) => c.k === 'cash' && c.t === 'good')) flyCoins(bub);
      chs.innerHTML = `<button class="btn primary block" data-done>Aage ▸</button>`;
      chs.querySelector('[data-done]').addEventListener('click', () => { play('page'); el.remove(); resolve(res); });
    }
    bub.addEventListener('click', next); spk.addEventListener('click', next);
    play('whoosh');
    next();
  });
}
function lockReason(req) {
  if (!req) return '';
  const f = req.flag || (req.any && req.any[0]?.flag);
  const map = { info_tiwari: 'Needs the facts from Tiwari Ji’s file', raghu_fights: 'Needs Raghu Kaka ready to speak', raghu_peace: 'Needs Raghu Kaka ready to speak', intro_gupta: 'Needs Gupta Ji as a client first' };
  if (f && map[f]) return map[f];
  if (req.gte && Object.keys(req.gte)[0]?.startsWith('rel.')) return `Needs a better bond with ${CAST[Object.keys(req.gte)[0].split('.')[1]]?.name}`;
  return 'Not available yet';
}

// ---------- modals ----------
function modal(html, { cls = '' } = {}) {
  return new Promise((resolve) => {
    const back = document.createElement('div'); back.className = 'modal-back';
    back.innerHTML = `<div class="modal ${cls}">${html}</div>`;
    back.addEventListener('click', (e) => { const t = e.target.closest('[data-m]'); if (t) { play('tap'); back.remove(); resolve(t.dataset.m); } });
    document.body.appendChild(back);
    setTimeout(() => back.querySelector('[data-m]')?.focus?.(), 60);
  });
}
function confirmBox(title, text, yes = 'Haan', no = 'Nahin') { return modal(`<div class="card"><h3>${title}</h3><p>${text}</p><div class="row" style="justify-content:flex-end"><button class="btn small" data-m="no">${no}</button><button class="btn small primary" data-m="yes">${yes}</button></div></div>`).then((r) => r === 'yes'); }

// ---------- day flow ----------
async function curtain() {
  if (META.settings.reduce) return;
  const c = document.createElement('div'); c.className = 'curtain';
  c.innerHTML = `<div class="l"></div><div class="r"></div><div class="title"><div class="n">Din ${G.day} of 5</div><h1>${ACTS[G.day - 1]}</h1><div class="hi">${ACT_HI[G.day - 1]}</div></div>`;
  document.body.appendChild(c); play('curtain');
  await wait(1950); c.remove();
}
async function morningFlow() {
  if (U.busy) return; U.busy = true;
  try {
    if (G.day === 1 && !(META.coach || {}).loop) { await dayLoopCard(); META.coach = { ...(META.coach || {}), loop: true }; saveMeta(); }
    await curtain();
    const d = E.dayData(G); const k = d.khabar; const fc = E.forecastWords(G); const W = WEATHER[G.weather];
    const news = (G.morningNews || []).filter(Boolean);
    play('page');
    await modal(`<div class="paper-news"><div class="mast"><h3>${esc(k.paper)}</h3><span class="date">Din ${G.day} · 2001 · 50 paise</span></div>
      <div class="art">${khabarArt(k.art)}</div><div class="head">${esc(k.head)}</div><div class="sub">${esc(k.sub)}</div>
      <div class="foot"><div class="forecast"><span class="pill">${icon(WEATHER_IC[G.weather], 22)}${W.name}</span><span class="pill">${icon('people', 22)}${fc.word}</span></div>
      <p class="small" style="margin:.5rem 0 0">${W.text} ${fc.hint}</p>
      ${news.length ? `<div style="margin-top:.5rem">${news.map((n) => `<p class="small" style="margin:.2rem 0">• ${esc(n)}</p>`).join('')}</div>${chipsHTML(G.morningChips)}` : ''}
      <button class="btn primary block" style="margin-top:.8rem" data-m="ok">Read on ▸</button></div></div>`);
    // everyday incident
    const inc = E.incidentOf(G);
    if (inc) {
      const html = `<div class="card incident"><div class="row"><span class="tag teal">Aaj ki baat</span></div><div class="row" style="margin-top:.5rem;align-items:flex-start;flex-wrap:nowrap">${face(inc.who, { size: 64 })}<div><h3>${esc(inc.title)}</h3><p style="margin:.3rem 0">${esc(inc.text)}</p></div></div>
        ${inc.choices ? `<div class="choices">${inc.choices.map((ch, i) => { const ok = E.affordable(G, ch); return `<button class="choice" data-m="${i}" ${ok ? '' : 'disabled'}><div class="lbl">${esc(ch.label)}</div><div class="hm">${(ch.hits || []).map((h) => `<span class="h">${esc(h)}</span>`).join('')}${(ch.misses || []).map((m) => `<span class="m">${esc(m)}</span>`).join('')}</div></button>`; }).join('')}</div>` : `<button class="btn block" style="margin-top:.6rem" data-m="0">Okay</button>`}</div>`;
      const r = await modal(html);
      const chips = E.resolveIncident(G, +r); save();
      if (chips.length) toast(chips.map((c) => c.x).join(' · '));
    }
    for (const b of E.timedBeats(G, 'morning')) await openScene(b, { at: 'nukkad' });
    E.finishKhabar(G); save();
    U.tab = 'tapri'; render();
  } finally { U.busy = false; }
}


// ---------- first-time guide: a spotlight that walks through each screen ----------
const DAY_LOOP = [['news', 'Subah', 'Read the news. Stock the shelf, set prices.'], ['kettle', 'Rush hour', 'Brew, pour, serve the morning crowd.'], ['map', 'Gulabganj', 'Visit 3 places. Meet people, make choices.'], ['ledger', 'Hisaab', 'See the day’s money and mood. Sleep.']];
function dayLoopCard() {
  return modal(`<div class="card day-loop"><span class="tag chili">How a day works</span><h3>5 days. Every day has 4 steps.</h3>
    <ol class="dl-steps">${DAY_LOOP.map(([ic, h, t], i) => `<li style="--d:${i * 0.12}s"><span class="dl-n">${i + 1}</span>${icon(ic, 46)}<div><b>${h}</b><span>${t}</span></div></li>`).join('')}</ol>
    <p class="small muted" style="margin:.3rem 0 .8rem">Day 5 decides how your story ends. Tap <b class="guide-mini">?</b> at the top any time for help.</p>
    <button class="btn primary block" data-m="ok">Shutter up, let’s start ▸</button></div>`);
}
function coachKey() { return G.phase === 'subah' ? 'prep' : G.phase === 'explore' ? 'board' : G.phase === 'hisaab' ? 'hisaab' : 'prep'; }
function coachSteps(k) {
  const mobile = !isWide();
  if (k === 'prep') return [
    ['.daychip', `Day ${G.day} of 5`, 'Each day: plan here, then the morning rush, then the town, then the hisaab.'],
    ['#cashPill', 'Your galla', 'This is your cash. Stock, upgrades and some choices cost money.'],
    ['.shelf', 'Stock the shelf', 'Tap + to buy. A red “spoils” tag means it goes bad overnight.'],
    ['[data-act="restock"]', 'Not sure what to buy?', 'Raghu Kaka’s list fills the shelf for today in one tap.'],
    ['.seg:has([data-price])', 'Set prices', 'Sasta brings crowds. Mehenga brings more per cup but fewer people.'],
    ['[data-act="open"]', 'Open the shop', 'Ready? This starts the morning rush. You can play it or let Sushila Kaki run it.'],
  ];
  if (k === 'board') return [
    ['.board-wrap', 'This is Gulabganj', 'Tap any place on the board to visit it and see who is there.'],
    ['.ib-loc.has', 'Something is happening here', 'A glowing ring means a story. Gold is the main story: miss it and it happens without you.'],
    ['.tokens', '3 moves a day', 'Each kulhad is one visit. When they run out, the afternoon is over.'],
    ['[data-act="close"]', 'Close for the day', 'Done? Close the shop to see the day’s hisaab and sleep.'],
    ...(mobile ? [['.tabs', 'Your three screens', 'Tapri: your stall. Gulabganj: the town. Diary: promises and notes.']] : []),
  ];
  if (k === 'hisaab') return [['[data-act="hisaab"]', 'The day is done', 'Open the ledger to see takings, costs and how people feel. Then sleep.']];
  return [];
}
let coachLive = false;
addEventListener('pointerdown', () => { U.lastInput = Date.now(); }, { capture: true });
addEventListener('keydown', () => { U.lastInput = Date.now(); }, { capture: true });
function maybeCoach(tries = 0) {
  if (coachLive || U.screen !== 'game') return;
  const k = coachKey(); if ((META.coach || {})[k]) return;
  if (G.day !== 1) return; // auto-show only on the first day; the ? button replays it any time
  if ((k === 'prep' && G.step !== 'prep') || (k === 'board' && G.phase !== 'explore') || k === 'hisaab') return;
  const blocked = document.querySelector('.modal-back, .scene-overlay, .sheet, .curtain, .svc, .svc-intro, .svc-result, .bhav') || U.busy;
  if (blocked) { if (tries < 40) setTimeout(() => maybeCoach(tries + 1), 400); return; }
  if (!isWide()) { const want = k === 'prep' ? 'tapri' : 'board'; if (U.tab !== want) return; }
  // wait for a quiet moment: never pop up while the player is tapping something
  if (Date.now() - (U.lastInput || 0) < 1500) { if (tries < 40) setTimeout(() => maybeCoach(tries + 1), 500); return; }
  setTimeout(() => { if (Date.now() - (U.lastInput || 0) < 1500 || U.screen !== 'game' || coachKey() !== k) return maybeCoach(tries + 1); if (!document.querySelector('.modal-back, .scene-overlay, .sheet, .curtain, .svc, .svc-result')) coach(k); }, 400);
}
function coach(k, force = false) {
  if (coachLive) return;
  if (!isWide() && force) { const want = k === 'prep' ? 'tapri' : k === 'board' ? 'board' : U.tab; if (U.tab !== want) { U.tab = want; render(); } }
  const steps = coachSteps(k).filter(([sel]) => { const el = document.querySelector(sel); return el && el.getClientRects().length; });
  if (!steps.length) return;
  coachLive = true;
  const el = document.createElement('div'); el.className = 'coach'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Guide');
  el.innerHTML = `<div class="coach-hole"></div><div class="coach-tip"><div class="ct-top"><span class="ct-n"></span><button class="ct-skip" data-coach="skip">Skip guide</button></div><h4></h4><p></p><div class="ct-dots"></div><div class="ct-btns"><button class="btn small" data-coach="back">Back</button><button class="btn primary small" data-coach="next">Next</button></div></div>`;
  document.body.appendChild(el);
  const hole = el.querySelector('.coach-hole'), tip = el.querySelector('.coach-tip');
  let i = 0;
  const place = () => {
    const [sel, h, t] = steps[i]; const tgt = document.querySelector(sel); if (!tgt) return;
    tgt.scrollIntoView({ block: 'center', behavior: 'instant' });
    requestAnimationFrame(() => {
      const r = tgt.getBoundingClientRect(), pad = 8;
      Object.assign(hole.style, { left: r.left - pad + 'px', top: r.top - pad + 'px', width: r.width + pad * 2 + 'px', height: r.height + pad * 2 + 'px' });
      tip.querySelector('h4').textContent = h; tip.querySelector('p').textContent = t;
      tip.querySelector('.ct-n').textContent = `${i + 1} / ${steps.length}`;
      tip.querySelector('.ct-dots').innerHTML = steps.map((_, j) => `<i class="${j === i ? 'on' : ''}"></i>`).join('');
      tip.querySelector('[data-coach="back"]').style.visibility = i ? 'visible' : 'hidden';
      tip.querySelector('[data-coach="next"]').textContent = i === steps.length - 1 ? 'Got it' : 'Next';
      const tw = Math.min(340, innerWidth - 24); tip.style.width = tw + 'px';
      const th = tip.offsetHeight || 190, gap = pad + 14, W = innerWidth, H = innerHeight;
      let top, left, mode;
      if (r.bottom + gap + th < H - 8) { mode = 'below'; top = r.bottom + gap; }
      else if (r.top - gap - th > 8) { mode = 'above'; top = r.top - gap - th; }
      if (mode) left = Math.min(Math.max(12, r.left + r.width / 2 - tw / 2), W - tw - 12);
      else if (W - r.right - pad > tw + 24) { mode = 'side'; left = r.right + pad + 14; top = Math.min(Math.max(8, r.top + r.height / 2 - th / 2), H - th - 8); }
      else if (r.left - pad > tw + 24) { mode = 'side'; left = r.left - pad - 14 - tw; top = Math.min(Math.max(8, r.top + r.height / 2 - th / 2), H - th - 8); }
      else { mode = 'over'; left = Math.min(Math.max(12, r.left + r.width / 2 - tw / 2), W - tw - 12); top = Math.max(8, H - th - 12); }
      Object.assign(tip.style, { top: top + 'px', left: left + 'px' });
      tip.classList.toggle('up', mode === 'above'); tip.classList.toggle('noarrow', mode === 'side' || mode === 'over');
      tip.style.setProperty('--ax', Math.min(Math.max(20, r.left + r.width / 2 - left), tw - 20) + 'px');
      tip.querySelector('[data-coach="next"]').focus({ preventScroll: true });
    });
  };
  const end = () => { el.remove(); coachLive = false; META.coach = { ...(META.coach || {}), [k]: true }; saveMeta(); removeEventListener('resize', place); };
  el.addEventListener('click', (e) => {
    const a = e.target.closest('[data-coach]')?.dataset.coach; if (!a) return;
    play('tap');
    if (a === 'skip') { META.coach = { ...(META.coach || {}), prep: true, board: true, hisaab: true }; return end(); }
    if (a === 'back') { i = Math.max(0, i - 1); return place(); }
    if (i >= steps.length - 1) return end();
    i++; place();
  });
  el.addEventListener('keydown', (e) => { if (e.key === 'Escape') el.querySelector('[data-coach="skip"]').click(); });
  addEventListener('resize', place);
  place();
}

// ---------- tapri panel ----------
function tapriPanel() {
  const prep = G.phase === 'subah' && G.step === 'prep';
  const folks = peopleAt('nukkad').slice(0, 3);
  const view = `<div class="tapri-view">${tapriScene({ upgrades: G.upgrades, weather: G.weather, sign: META.sign, time: G.phase === 'hisaab' ? 'dusk' : 'day' })}
    <div class="folks">${folks.map((f, i) => `<button data-gup-who="${f}" aria-label="Chat with ${CAST[f].name}" style="${i === 1 ? 'margin-left:auto;margin-right:auto' : ''}">${face(f, { size: 50 })}${!G.freeUsed && G.phase !== 'hisaab' ? '<span class="gup">Gupshup</span>' : ''}</button>`).join('')}</div></div>`;
  if (!prep) {
    const t = G.today;
    return `<div class="phase-banner"><div><h2>Lakshmi Tea Stall</h2><div class="sub">Nukkad Chowk · since 1979</div></div></div>${view}
      ${t ? `<div class="card" style="margin-top:.9rem"><h3>Today at the counter</h3><div class="kv"><span>Customers served</span><b>${t.served} of ${t.demand}</b></div><div class="kv"><span>Takings</span><b class="num">${rs(t.revenue)}</b></div><div class="kv"><span>Chai quality</span><b>${qualWord(t.quality)}</b></div></div>` : ''}
      ${stockCard(false)}${upgradesCard()}`;
  }
  return `<div class="phase-banner"><div><h2>Subah ki taiyaari</h2><div class="sub">Stock up, set prices, then open the shutter.</div></div></div>${view}
    ${planCard()}${stockCard(true)}${priceCard()}`;
}
const qualWord = (q) => q >= 0.85 ? 'Excellent' : q >= 0.7 ? 'Good' : q >= 0.55 ? 'Okay' : 'Weak';
function planCard() {
  const fc = E.forecastWords(G); const W = WEATHER[G.weather]; const warn = E.spoilWarnings(G);
  const sug = E.suggestRestock(G); const sugCost = Object.entries(sug).reduce((a, [k, n]) => a + E.packCost(G, k) * n, 0);
  const amb = AMBITIONS[G.ambition];
  return `<div class="card" style="margin-top:.9rem"><div class="row between"><h3>Aaj ka plan</h3><span class="tag cream">${amb.name}</span></div>
    <div class="forecast" style="margin:.4rem 0"><span class="pill">${icon(WEATHER_IC[G.weather], 22)}${W.name}</span><span class="pill">${icon('people', 22)}${fc.word}</span>${G.mods.today.prep ? `<span class="pill">${icon('star', 22)}Prepped</span>` : ''}</div>
    <p class="small" style="margin:.2rem 0">${fc.hint} ${W.text}</p>
    ${warn.length ? `<p class="small" style="margin:.3rem 0;color:var(--bad);font-weight:700">Spoils tonight if unsold: ${warn.map((w) => `${STOCK[w.id].name} (${w.q})`).join(', ')}.</p>` : ''}
    <div class="row" style="margin-top:.5rem">${face('raghu', { size: 40 })}<div class="grow small">${Object.keys(sug).length ? `Raghu Kaka’s list for today: <b>${Object.entries(sug).map(([k, n]) => `${n}× ${STOCK[k].name}`).join(', ')}</b> (${rs(sugCost)})` : 'Raghu Kaka: “The shelf looks enough for today.”'}</div>
    ${Object.keys(sug).length ? `<button class="btn small gold" data-act="restock" ${G.cash >= sugCost ? '' : 'disabled'}>Buy list</button>` : ''}</div></div>`;
}
function stockCard(canBuy) {
  const ids = Object.keys(STOCK).filter((k) => k !== 'besan' || G.menu.includes('pakoda'));
  const needed = new Set(); for (const m of G.menu) Object.keys(MENU[m].uses).forEach((k) => needed.add(k));
  const warn = Object.fromEntries(E.spoilWarnings(G).map((w) => [w.id, w.q]));
  return `<div class="card"><div class="row between"><h3>Shelf</h3>${G.terms.stockDisc ? `<span class="tag leaf">${Math.round(G.terms.stockDisc * 100)}% off staples</span>` : ''}</div>
    <div class="shelf">${ids.filter((k) => needed.has(k)).map((k) => { const S = STOCK[k]; const q = E.stockQty(G, k); return `<div class="stock" data-stock="${k}">${warn[k] ? '<span class="warn">spoils</span>' : ''}${q < S.pack / 2 ? '<span class="low">low</span>' : ''}${icon(S.icon, 34)}<div><div class="nm">${S.name}</div><div class="q"><b>${q}</b> left</div></div>
      ${canBuy ? `<div class="buy"><button data-buy="${k}" aria-label="Buy ${S.name}">+</button><span class="pc">${rs(E.packCost(G, k))}</span></div>` : ''}</div>`; }).join('')}</div>
    ${canBuy ? '<p class="tiny muted" style="margin:.5rem 0 0">Each + buys one pack. Doodh, malai and samose spoil overnight.</p>' : ''}</div>`;
}
function priceCard() {
  const specials = G.menu.filter((m) => MENU[m].special || ['malai', 'omelette', 'kachori', 'adrak', 'masala'].includes(m));
  return `<div class="card"><h3>Prices</h3>
    ${['chai', 'nashta'].map((k) => `<div class="row between" style="margin:.45rem 0"><b>${k === 'chai' ? 'Chai' : 'Nashta'}</b><span class="seg">${PRICE_LEVELS.map((p) => `<button data-price="${k}" data-v="${p.v}" aria-pressed="${G.prices[k] === p.v}">${p.label}</button>`).join('')}</span></div>`).join('')}
    <p class="small muted" style="margin:.2rem 0 .6rem">${priceHint()}</p>
    <h3 style="font-size:1.1rem">Today’s special</h3>
    <div class="menu-chips" style="margin-top:.35rem"><button class="menu-chip" data-special="" aria-pressed="${!G.special}">None</button>${specials.map((m) => `<button class="menu-chip" data-special="${m}" aria-pressed="${G.special === m}">${icon(MENU[m].icon, 24)}${MENU[m].name}</button>`).join('')}</div>
    <p class="tiny muted" style="margin:.4rem 0 0">A special draws a few more people and sells for a little extra.</p></div>`;
}
function priceHint() {
  const a = G.prices.chai, b = G.prices.nashta; const v = a + b;
  if (v <= -1) return 'Sasta brings students and bargain-hunters in, but every glass earns less.';
  if (v >= 1) return 'Mehenga earns more per glass. Some regulars will grumble, and fewer will come.';
  return 'Theek prices: what Gulabganj expects to pay.';
}
function upgradesCard() {
  const owned = G.upgrades;
  return `<div class="card"><h3>The stall</h3><p class="small muted" style="margin:.2rem 0 .5rem">Upgrades are bought at Nukkad Chowk on the board (one action).</p>
    <div class="row" style="gap:.35rem">${Object.entries(UPGRADES).map(([k, u]) => `<span class="pill" style="${owned.includes(k) ? 'background:#d9f2c9' : 'opacity:.55'}" title="${u.name}">${icon(u.icon, 22)}<span class="tiny">${u.name}</span></span>`).join('')}</div></div>`;
}

// ---------- service ----------
async function openShop() {
  if (G.phase === 'subah') { E.startService(G); save(); }
  const svc = E.dayData(G).service || {};
  serviceIntro({ G, diff: META.settings.diff, label: svc.label, onPlay: () => {
    const n = { aaram: 10, normal: 14, tez: 16 }[META.settings.diff] || 14;
    runService({ G, orders: E.rushOrders(G, n), diff: META.settings.diff, reduce: META.settings.reduce, onDone: (perf) => afterService(perf) });
  }, onAuto: () => afterService(null) });
}
async function afterService(perf) {
  const before = G.cash;
  const t = E.settleService(G, perf); save();
  if (perf && perf.served / perf.total >= 0.9) META.best = Math.max(META.best || 0, Math.round(perf.served / perf.total * 100));
  saveMeta();
  U.tab = 'board'; render();
  flyCoins(document.querySelector('.board-wrap') || app);
  const extra = G.serviceChips || []; G.serviceChips = null;
  await modal(`<div class="card"><span class="tag chili">Morning takings</span><h3 style="margin:.4rem 0">${rs(t.revenue)} in the galla</h3>
    <div class="kv"><span>Served</span><b>${t.served} of ${t.demand}</b></div>
    ${t.walked ? `<div class="kv"><span>Walked off (slow counter)</span><b>${t.walked}</b></div>` : ''}
    ${t.outOf ? `<div class="kv"><span>Turned away (out of stock)</span><b style="color:var(--bad)">${t.outOf}</b></div>` : ''}
    ${Object.keys(t.short || {}).length ? `<p class="small" style="color:var(--bad);margin:.3rem 0 0">Ran short of: ${Object.keys(t.short).map((k) => MENU[k].name).join(', ')}</p>` : ''}
    <div class="kv"><span>Chai quality</span><b>${qualWord(t.quality)}</b></div>${chipsHTML(extra)}
    <p class="small" style="margin:.6rem 0">Afternoon in Gulabganj: you have ${icon('kulhad', 18)} <b>${G.actions}</b> actions. Glowing tokens mark the stories waiting for you.</p>
    <button class="btn primary block" data-m="ok">To the board ▸</button></div>`);
  if (before !== G.cash) bumpCash();
}
function flyCoins(from) {
  if (META.settings.reduce || !from) return;
  const pill = document.getElementById('cashPill'); if (!pill) return;
  const a = from.getBoundingClientRect(), b = pill.getBoundingClientRect();
  for (let i = 0; i < 7; i++) {
    const c = document.createElement('div'); c.className = 'fly-coin'; c.innerHTML = icon('coin', 26);
    const x = a.left + a.width / 2 + (Math.random() - 0.5) * 80, y = a.top + a.height / 3 + (Math.random() - 0.5) * 40;
    c.style.left = x + 'px'; c.style.top = y + 'px'; c.style.setProperty('--dx', (b.left - x) + 'px'); c.style.setProperty('--dy', (b.top - y) + 'px'); c.style.animationDelay = i * 0.06 + 's';
    document.body.appendChild(c); setTimeout(() => c.remove(), 1300);
  }
  setTimeout(() => play('coin'), 500);
}
function bumpCash() { const p = document.getElementById('cashPill'); if (p) { p.classList.remove('bump'); void p.offsetWidth; p.style.animation = 'bump .4s'; } }

// ---------- board actions ----------
async function doBeat(id) {
  const b = E.allOpenBeats(G).find((x) => x.id === id); if (!b) return;
  closeSheet();
  if (U.tab !== 'board' && !isWide()) { U.tab = 'board'; render(); await wait(60); }
  await movePawn(b.loc);
  await openScene(b);
  render();
  checkActionsOut();
}
async function doGenericAct(loc, id) {
  const act = E.genericActs(G, loc).find((a) => a.id === id); if (!act) return;
  closeSheet();
  if (act.kind === 'shop') { await movePawnIfBoard(loc); return upgradeShop(); }
  await movePawnIfBoard(loc);
  if (act.kind === 'bhav') {
    const params = act.term === 'stockDisc' ? { with: 'gupta', title: 'This week’s staples bill', list: 600, floor: 420, target: 500, unit: 'Rs. ' } : { with: 'kamla', title: 'Samosas, per tokri of ten', list: G.terms.samosaCost, floor: Math.max(14, G.terms.samosaCost - 9), target: G.terms.samosaCost - 4, unit: 'Rs. ' };
    bhavTaal({ ...params, diff: META.settings.diff }, async (res) => { const r = E.doGeneric(G, act, { bhav: res }); save(); render(); await resultCard(act.title, '', r.chips); checkActionsOut(); });
    return;
  }
  const ok = await modal(`<div class="card"><span class="tag teal">${LOCATIONS[loc].name}</span><h3 style="margin:.4rem 0">${esc(act.title)}</h3><p>${esc(act.text)}</p>
    <div class="choice" style="cursor:default;box-shadow:none"><div class="hm">${(act.hits || []).map((h) => `<span class="h">${esc(h)}</span>`).join('')}${(act.misses || []).map((m) => `<span class="m">${esc(m)}</span>`).join('')}</div></div>
    <div class="row" style="justify-content:flex-end;margin-top:.7rem"><button class="btn small" data-m="no">Not now</button><button class="btn small primary" data-m="yes">Do it ${icon('kulhad', 18)}1</button></div></div>`);
  if (ok !== 'yes') return;
  const r = E.doGeneric(G, act); save(); render();
  await resultCard(act.title, '', r.chips); checkActionsOut();
}
async function movePawnIfBoard(loc) { if (U.tab !== 'board' && !isWide()) { U.tab = 'board'; render(); await wait(60); } await movePawn(loc); }
function resultCard(title, text, chips) { play('serve'); return modal(`<div class="card"><h3>${esc(title)}</h3>${text ? `<p>${esc(text)}</p>` : ''}${chipsHTML(chips)}<button class="btn primary block" style="margin-top:.8rem" data-m="ok">Aage ▸</button></div>`); }
async function upgradeShop() {
  const first = !G.locActs.upgrade;
  const html = () => `<div class="card"><div class="row between"><h3>Tapri sudhaaro</h3><span class="pill">${icon('coin', 20)}<b>${rs(G.cash)}</b></span></div>
    <p class="small muted" style="margin:.2rem 0 .6rem">${first ? 'Installing takes the afternoon: the first upgrade today uses one action. More today are free.' : 'Pappu is already here today. More upgrades cost no extra action.'}</p>
    <div class="upgrades">${Object.entries(UPGRADES).map(([k, u]) => { const own = G.upgrades.includes(k); return `<div class="upg ${own ? 'owned' : ''}">${icon(u.icon, 38)}<div class="grow"><div style="font-weight:800">${u.name}</div><div class="small muted">${u.text}</div></div>${own ? '<span class="tag leaf">Owned</span>' : `<button class="btn small gold" data-m="${k}" ${G.cash >= u.cost && (G.actions > 0 || G.locActs.upgrade) ? '' : 'disabled'}>${rs(u.cost)}</button>`}</div>`; }).join('')}</div>
    <button class="btn block" style="margin-top:.8rem" data-m="done">Done</button></div>`;
  for (;;) {
    const r = await modal(html());
    if (r === 'done' || !UPGRADES[r]) break;
    const res = E.buyUpgrade(G, r);
    if (res.ok) { if (!G.locActs.upgrade) { G.actions--; G.locActs.upgrade = true; } play('stamp'); toast(`${UPGRADES[r].name} installed!`); save(); } else toast(res.msg || 'Can’t buy that');
  }
  render(); checkActionsOut();
}
function checkActionsOut() { if (G.phase === 'explore' && G.actions <= 0) toast('Out of actions. Time to close the shop.'); }
async function gupshup(who) {
  if (G.freeUsed || G.phase === 'hisaab') { toast('You’ve had your chat for today.'); return; }
  closeSheet();
  const line = await gupshupLine(G, who, META.settings.ai);
  const r = E.gupshup(G, who); save();
  play('page');
  await modal(`<div class="card"><div class="row" style="flex-wrap:nowrap;align-items:flex-start">${face(who, { size: 70, mood: 'happy' })}<div><div class="display" style="font-size:1.2rem">${CAST[who].name}</div><p style="margin:.3rem 0">“${esc(line)}”</p></div></div>${chipsHTML(r?.chips)}<button class="btn primary block" style="margin-top:.6rem" data-m="ok">Aage ▸</button></div>`);
  render();
}

// ---------- closing and hisaab ----------
async function closeShop() {
  const open = E.allOpenBeats(G).filter((b) => b.main);
  if (G.actions > 0) { const ok = await confirmBox('Close early?', `You still have ${G.actions} action${G.actions > 1 ? 's' : ''}.${open.length ? ` <b>${esc(open[0].title)}</b> is still waiting, and it will go ahead without you.` : ''}`, 'Close shop', 'Keep going'); if (!ok) return; }
  for (const b of E.timedBeats(G, 'evening')) { U.tab = 'tapri'; await openScene(b, { at: 'nukkad' }); }
  E.endDay(G); save();
  U.tab = 'board'; render();
  showHisaab();
}
const hbars = (rows) => `<div class="hbars">${rows.map((r) => `<div class="hb"><span class="hl">${r.icon ? icon(r.icon, 22) : ''}${r.label}</span><span class="bar"><i style="width:${Math.max(3, Math.min(100, r.pct))}%;background:${r.color}"></i></span><b class="hv num ${r.cls || ''}">${r.text}</b></div>`).join('')}</div>`;
async function showHisaab() {
  const H = G.lastHisaab; if (!H) return;
  const h = H.hist; const net = h.revenue - h.spent - h.fixed;
  const prev = G.history[G.history.length - 2];
  const dR = prev ? h.rep - prev.rep : 0, dL = prev ? h.loyalty - prev.loyalty : 0;
  const arrow = (d) => d > 0 ? `<b style="color:var(--good)">▲</b>` : d < 0 ? `<b style="color:var(--bad)">▼</b>` : '<b class="muted">•</b>';
  const tips = [];
  if (h.outOf > 4) tips.push('Ran out of stock. Try Raghu Kaka’s list.');
  if (h.waste > 25) tips.push("Stock spoiled. Buy perishables closer to need.");
  if (h.rate < 0.68) tips.push('Many walked off. Upgrades speed up the counter.');
  play('page');
  await modal(`<div class="ledger"><div class="row between"><h3>Din ${G.day} ka hisaab</h3>${face('sushila', { size: 40 })}</div>
    ${hbars([
      { icon: 'coin', label: 'Bikri', pct: h.revenue / Math.max(h.revenue, h.spent + h.fixed, 1) * 100, color: 'var(--leaf)', text: '+' + rs(h.revenue), cls: 'plus' },
      { icon: 'tins', label: 'Maal', pct: h.spent / Math.max(h.revenue, h.spent + h.fixed, 1) * 100, color: 'var(--chili)', text: '−' + rs(h.spent), cls: 'minus' },
      { icon: 'stove', label: 'Kharcha', pct: h.fixed / Math.max(h.revenue, h.spent + h.fixed, 1) * 100, color: 'var(--saffron)', text: '−' + rs(h.fixed), cls: 'minus' },
    ])}
    <div class="net ${net >= 0 ? 'up' : 'down'}"><span>Din ka munafa</span><b class="num">${net >= 0 ? '+' : '−'}${rs(Math.abs(net))}</b></div>
    <div class="row" style="gap:.4rem;margin:.1rem 0 .3rem"><span class="pill">${icon('coin', 20)}<b class="num">${rs(G.cash)}</b></span>${h.waste ? `<span class="pill bad">${icon('doodh', 20)}Spoiled ${rs(h.waste)}</span>` : ''}</div>
    <div style="margin-top:.6rem">
      <div class="meter-row"><span>Reputation ${arrow(dR)}</span><span class="bar"><i style="width:${h.rep}%"></i></span><span class="tiny">${h.rep >= 65 ? 'Strong' : h.rep >= 45 ? 'Steady' : 'Shaky'}</span></div>
      <div class="meter-row"><span>Loyalty ${arrow(dL)}</span><span class="bar"><i style="width:${h.loyalty}%;background:var(--rani)"></i></span><span class="tiny">${h.loyalty >= 65 ? 'Devoted' : h.loyalty >= 45 ? 'Warm' : 'Drifting'}</span></div>
      <div class="meter-row"><span>Served</span><span class="bar"><i style="width:${Math.round(h.served / Math.max(1, h.demand) * 100)}%;background:var(--leaf)"></i></span><span class="tiny">${h.served}/${h.demand}</span></div>
    </div>
    ${H.auto.length ? `<div style="margin-top:.6rem"><b>While you were busy…</b>${H.auto.map((a) => `<p class="small" style="margin:.2rem 0">${face(a.beat.who, { size: 22 })} <b>${esc(a.beat.title)}:</b> ${esc(a.out)}</p>${chipsHTML(a.chips)}`).join('')}</div>` : ''}
    ${tips.length ? `<div style="margin-top:.6rem" class="small">${tips.map((t) => `<p style="margin:.2rem 0">💡 ${esc(t)}</p>`).join('')}</div>` : ''}
    ${G.day >= 5 ? '' : `<div class="next-chip">Next · ${ACTS[G.day]}</div>`}<button class="btn primary block nowrap" style="margin-top:.5rem" data-m="ok">${G.day >= 5 ? 'See how it ends ▸' : `Sleep · Din ${G.day + 1} ▸`}</button></div>`);
  const ended = E.nextDay(G); save();
  if (ended || G.phase === 'ending') return toEnding();
  render(); morningFlow();
}

// ---------- ending ----------
function toEnding() {
  const en = G.ended; const c = E.campaignOf(G);
  const got = META.endings[c.id] ||= [];
  const isNew = !got.includes(en.id); if (isNew) got.push(en.id);
  META.plays = (META.plays || 0) + 1; saveMeta(); save();
  U.screen = 'ending'; U.newEnding = isNew; render();
  play('stamp'); setTimeout(() => play(en.label === 'thriving' ? 'win' : en.label === 'missed' || en.label === 'recovery' ? 'sad' : 'bell'), 500);
  if (en.label === 'thriving' && !META.settings.reduce) confetti();
}
function spider(dims) {
  const keys = Object.keys(dims); const cx = 150, cy = 135, R = 92;
  const pt = (i, r) => { const a = -Math.PI / 2 + i * 2 * Math.PI / keys.length; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; };
  const rings = [0.25, 0.5, 0.75, 1].map((f) => `<polygon points="${keys.map((_, i) => pt(i, R * f).join(',')).join(' ')}" fill="none" stroke="${INK}" stroke-opacity=".2" stroke-width="1.5"/>`).join('');
  const poly = keys.map((k, i) => pt(i, R * Math.max(0.06, dims[k] / 100)).join(',')).join(' ');
  return `<svg class="spider" viewBox="0 0 300 270">${rings}${keys.map((_, i) => `<line x1="${cx}" y1="${cy}" x2="${pt(i, R)[0]}" y2="${pt(i, R)[1]}" stroke="${INK}" stroke-opacity=".2"/>`).join('')}
    <polygon points="${poly}" fill="#f2a922" fill-opacity=".55" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    ${keys.map((k, i) => { const [x, y] = pt(i, R + 22); return `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="middle">${k}</text><text x="${x}" y="${y + 13}" text-anchor="middle" dominant-baseline="middle" style="font-weight:600;font-size:10px">${dims[k]}</text>`; }).join('')}</svg>`;
}
function endingView() {
  const en = G.ended; const c = E.campaignOf(G); const A = AMBITIONS[en.ambition]; const L = LABELS[en.label];
  return `<div class="topbar"><button class="icon-btn" data-go="title" aria-label="Home">⌂</button><h2 style="font-size:1.3rem">${esc(c.title)}</h2></div>
  <div class="screen"><div class="card ending-hero"><span class="stamp ${en.label}">${L.name}</span><h1>${esc(en.title)}</h1>${U.newEnding ? '<span class="tag leaf" style="margin-top:.4rem">New ending found</span>' : ''}
    <p style="font-size:1.08rem;margin:.8rem 0 0">${esc(en.text)}</p></div>
    <div class="card epi">${en.epilogue.map((p, i) => `<p style="animation-delay:${0.5 + i * 0.35}s">${esc(p)}</p>`).join('')}</div>
    <div class="card"><h3>Your Lakshmi Tea Stall</h3>${hbars(Object.entries(en.dims).map(([k, v]) => ({ label: k, pct: v, color: { Wealth: 'var(--leaf)', Reputation: 'var(--teal)', Loyalty: 'var(--rani)', Operations: 'var(--saffron)', Growth: 'var(--chili)' }[k] || 'var(--teal)', text: Math.round(v) })))}<div class="kv"><span>Final galla</span><b class="num">${rs(en.m.cash)}</b></div><div class="kv"><span>Profit over the week</span><b class="num" style="color:${en.m.profit >= 0 ? 'var(--good)' : 'var(--bad)'}">${en.m.profit >= 0 ? '+' : ''}${rs(en.m.profit)}</b></div></div>
    <div class="card amb-card"><div class="row" style="flex-wrap:nowrap">${icon(A.icon, 44)}<div class="grow"><div class="tiny" style="font-weight:800;text-transform:uppercase">Ambition</div><h3>${A.name}</h3><div class="small">${ambText(en.ambition, c)}</div></div><span class="tag ${en.ambOk ? 'leaf' : 'chili'}">${en.ambOk ? 'Achieved' : 'Not this time'}</span></div>
      ${en.side.map((x) => `<div class="kv small"><span>${esc(x.text)}</span><b style="color:${x.ok ? 'var(--good)' : 'var(--bad)'}">${x.ok ? '✓' : '✗'}</b></div>`).join('')}</div>
    <div class="card"><h3>The people</h3><div class="rel-grid" style="margin-top:.4rem">${en.chars.map((ch) => `<div class="rel">${face(ch.id, { size: 44 })}<div><div class="nm">${CAST[ch.id].name}</div><div class="w ${['Close', 'Like family'].includes(ch.word) ? 'close' : ['Wary', 'Hurt'].includes(ch.word) ? 'hurt' : ''}">${ch.word}</div></div></div>`).join('')}</div></div>
    ${en.decisions.length ? `<div class="card"><h3>Big decisions</h3>${en.decisions.map((d) => `<div class="kv small"><span>Din ${d.day} · ${esc(d.beat)}</span><b style="text-align:right;max-width:55%">${esc(d.choice)}</b></div>`).join('')}</div>` : ''}
    ${en.promises.length ? `<div class="card"><h3>Promises</h3>${en.promises.map((p) => `<div class="promise-row small"><span>${esc(p.text)}</span><span class="st tag ${p.status === 'kept' ? 'leaf' : p.status === 'broken' ? 'chili' : 'cream'}">${p.status === 'open' ? 'Unresolved' : p.status}</span></div>`).join('')}</div>` : ''}
    <div class="card" style="text-align:center"><p class="small muted" style="margin:0 0 .6rem">Endings found here: ${(META.endings[c.id] || []).length} of ${c.endings.length}</p>
      <div style="display:grid;gap:.6rem"><button class="btn primary" data-replay="${c.id}">Play this story again</button><button class="btn" data-go="campaigns">Try another story</button><button class="btn ghost" data-go="yaadein">Gulabganj Ki Yaadein</button></div></div></div>`;
}
function confetti() {
  const c = document.createElement('div'); c.className = 'confetti';
  const cols = ['#e8573f', '#f2a922', '#2f8f9d', '#5a9e3a', '#d6336c', '#7b4fa3'];
  c.innerHTML = Array.from({ length: 60 }, (_, i) => `<i style="left:${Math.random() * 100}%;background:${cols[i % 6]};animation-delay:${Math.random() * 0.8}s;transform:rotate(${Math.random() * 360}deg)"></i>`).join('');
  document.body.appendChild(c); setTimeout(() => c.remove(), 3600);
}

// ---------- diary ----------
function diaryPanel() {
  const t = U.diary; const tab = (k, l) => `<button class="btn small ${t === k ? 'gold' : ''}" data-diary="${k}">${l}</button>`;
  const m = E.metrics(G); const A = AMBITIONS[G.ambition]; const c = E.campaignOf(G);
  let body = '';
  if (t === 'story') {
    const byDay = {}; for (const d of G.diary) (byDay[d.day] ||= []).push(d);
    body = `<div class="card amb-card"><div class="row" style="flex-wrap:nowrap">${icon(A.icon, 44)}<div class="grow"><div class="tiny" style="font-weight:800;text-transform:uppercase">Your ambition</div><h3>${A.name}</h3><div class="small">${ambText(G.ambition, c)}</div></div></div>
      <div class="bar" style="margin-top:.5rem"><i style="width:${Math.round(A.progress(m) * 100)}%;background:var(--chili)"></i></div>
      ${(c.side || []).filter((x) => G.side.includes(x.id)).map((x) => `<div class="kv small"><span>${esc(x.text)}</span><b>${x.check(G, m) ? '✓' : '…'}</b></div>`).join('')}</div>
      <div class="card"><h3>Story so far</h3><div class="timeline" style="margin-top:.4rem">${Object.keys(byDay).map((d) => `<div class="dh">Din ${d}</div>${byDay[d].map((e) => `<div class="ev ${e.k}">${esc(e.t)}</div>`).join('')}`).join('') || '<p class="muted small">Nothing yet. The day has just begun.</p>'}</div></div>`;
  } else if (t === 'people') {
    const ids = [...new Set([...c.featured, 'raghu', 'sushila', ...Object.keys(G.mem)])].filter((id) => CAST[id] && id !== 'aman');
    body = `<div class="card"><h3>People</h3><p class="small muted" style="margin:.2rem 0 .6rem">How Gulabganj feels about you. Nobody shows you numbers; you read faces.</p><div class="rel-grid">${ids.map((id) => { const w = relWord(G.rel[id]); const mem = (G.mem[id] || []).slice(-1)[0]; return `<div class="rel" style="align-items:flex-start">${face(id, { size: 46 })}<div><div class="nm">${CAST[id].name}</div><div class="w ${['Close', 'Like family'].includes(w) ? 'close' : ['Wary', 'Hurt'].includes(w) ? 'hurt' : ''}">${w}</div><div class="tiny muted">${esc(mem ? mem.t : CAST[id].role)}</div></div></div>`; }).join('')}</div></div>`;
  } else if (t === 'promises') {
    body = `<div class="card"><h3>Promises & debts</h3>${G.promises.length ? G.promises.map((p) => `<div class="promise-row">${face(p.who || 'aman', { size: 34 })}<span class="small">${esc(p.text)}<br><span class="tiny muted">Din ${p.day}</span></span><span class="st tag ${p.status === 'kept' ? 'leaf' : p.status === 'broken' ? 'chili' : 'cream'}">${p.status === 'open' ? 'Open' : p.status}</span></div>`).join('') : '<p class="small muted">No promises yet. Words given here are remembered.</p>'}</div>
      <div class="card"><h3>Decisions</h3>${G.decisions.length ? G.decisions.map((d) => `<div class="kv small"><span>Din ${d.day} · ${esc(d.beat)}</span><b style="text-align:right;max-width:55%">${esc(d.choice)}</b></div>`).join('') : '<p class="small muted">None yet.</p>'}</div>`;
  } else {
    body = `<div class="card"><h3>The week so far</h3>${G.history.length ? G.history.map((h) => `<div class="kv small"><span>Din ${h.day}</span><span>${h.served}/${h.demand} served · <b>${rs(h.revenue)}</b> takings</span></div>`).join('') : '<p class="small muted">The first day isn’t over yet.</p>'}
      <div class="kv"><span>Galla</span><b>${rs(G.cash)}</b></div><div class="kv"><span>Started with</span><b>${rs(G.startCash)}</b></div></div>
      <div class="card"><h3>Health of the stall</h3>${[['Wealth', m.wealth, 'var(--saffron)'], ['Reputation', m.rep, 'var(--teal)'], ['Loyalty', m.loyalty, 'var(--rani)'], ['Operations', m.ops, 'var(--leaf)'], ['Growth', m.growth, 'var(--jamun)']].map(([k, v, col]) => `<div class="meter-row"><span>${k}</span><span class="bar"><i style="width:${v}%;background:${col}"></i></span><span class="tiny">${v >= 70 ? 'Strong' : v >= 45 ? 'Fair' : 'Weak'}</span></div>`).join('')}</div>`;
  }
  return `<div class="phase-banner"><div><h2>Diary</h2><div class="sub">${esc(c.title)}</div></div></div><div class="diary-tabs">${tab('story', 'Story')}${tab('people', 'People')}${tab('promises', 'Promises')}${tab('money', 'Hisaab')}</div>${body}`;
}

// ---------- yaadein, help, settings ----------
function yaadeinView() {
  const n = endingCount();
  const playedIds = Object.keys(META.endings).filter((k) => META.endings[k].length);
  const knownChars = new Set(playedIds.flatMap((id) => E.CAMPAIGNS.find((c) => c.id === id)?.featured || []));
  return `<div class="topbar"><button class="icon-btn" data-go="title" aria-label="Back">←</button><h2 style="font-size:1.5rem">Gulabganj Ki Yaadein</h2></div>
  <div class="screen"><div class="card"><div class="row between"><h3>Endings found</h3><span class="tag">${n} total</span></div>
    ${E.CAMPAIGNS.map((c) => `<div style="margin-top:.6rem"><b>${c.title}</b><div class="row" style="gap:.3rem;margin-top:.25rem">${c.endings.map((e) => (META.endings[c.id] || []).includes(e.id) ? `<span class="tag ${e.label === 'thriving' ? 'leaf' : e.label === 'missed' ? 'cream' : 'teal'}">${esc(e.title)}</span>` : '<span class="tag cream" style="opacity:.6">? ? ?</span>').join('')}</div></div>`).join('')}</div>
    <div class="card"><h3>Your chai cup</h3><p class="small muted" style="margin:.2rem 0 .5rem">The pawn that hops around the board.</p><div class="row">${Object.entries(CUPS).map(([k, c]) => `<button class="amb-opt ${n >= c.need ? '' : 'lockd'}" data-cup="${k}" aria-pressed="${META.cup === k}" ${n >= c.need ? '' : 'disabled'} style="flex-direction:column;min-width:96px">${pawn(k, 34)}<span class="tiny" style="font-weight:800">${c.name}</span>${n >= c.need ? '' : `<span class="tiny">${c.need} ${c.need === 1 ? 'ending' : 'endings'}</span>`}</button>`).join('')}</div></div>
    <div class="card"><h3>Signboard</h3><div class="row" style="margin-top:.4rem">${Object.entries(SIGNS).map(([k, s]) => `<button class="amb-opt ${n >= s.need ? '' : 'lockd'}" data-sign="${k}" aria-pressed="${META.sign === k}" ${n >= s.need ? '' : 'disabled'} style="flex-direction:column;min-width:96px"><span style="display:block;width:70px;height:22px;border:2.5px solid ${INK};border-radius:4px;background:${s.bg}"></span><span class="tiny" style="font-weight:800">${s.name}</span>${n >= s.need ? '' : `<span class="tiny">${s.need} ${s.need === 1 ? 'ending' : 'endings'}</span>`}</button>`).join('')}</div></div>
    <div class="card"><h3>Backstories</h3><p class="small muted" style="margin:.2rem 0 .5rem">Finish a story to learn more about the people in it.</p><div class="rel-grid">${Object.entries(BACKSTORY).map(([id, t]) => knownChars.has(id) ? `<details class="rel" style="display:block"><summary class="row" style="flex-wrap:nowrap;cursor:pointer">${face(id, { size: 40 })}<span class="nm">${CAST[id].name}</span></summary><p class="small" style="margin:.4rem 0 0">${esc(t)}</p></details>` : `<div class="rel" style="opacity:.55">${icon('lock', 36)}<span class="nm">???</span></div>`).join('')}</div></div>
    <div class="card"><h3>Rush Hour practice</h3><p class="small muted" style="margin:.2rem 0 .6rem">Play the counter on its own. Nothing is saved except bragging rights.</p><button class="btn teal" data-go="practice">${icon('kettle', 22)} Practice the rush</button></div></div>`;
}
function helpView() {
  const page = (ic, h, pts) => `<div class="card help"><div class="row" style="flex-wrap:nowrap;align-items:center;gap:.7rem">${ic}<h3>${h}</h3></div><ul class="pts">${pts.map((t) => `<li>${t}</li>`).join('')}</ul></div>`;
  return `<div class="topbar"><button class="icon-btn" data-go="title" aria-label="Back">←</button><h2 style="font-size:1.5rem">How to play</h2></div><div class="screen">
    ${page(pawn('cutting', 44), '5 days, 1 tapri', ['You are Aman at Lakshmi Tea Stall', 'Each day has its own twist', 'Day 5 decides the ending'])}
    ${page(icon('news', 48), 'Subah · plan', ['Read the khabar', 'Buy stock, set prices', 'Doodh and samosas spoil overnight'])}
    ${page(icon('kettle', 48), 'Rush hour', ['Tap chai, pour in the green', 'Toast nashta on the tawa', 'Serve before patience runs out', 'Or let Sushila Kaki run it'])}
    ${page(icon('map', 48), 'Gulabganj · board', ['3 actions each afternoon', 'Tap a place to visit', 'Gold ring = main story'])}
    ${page(face('gupta', { size: 48 }), 'Choices · Bhav Taal', ['See gains and losses, never the answer', 'Haggle: stop the needle in the zone'])}
    ${page(icon('ledger', 48), 'Din ka hisaab', ['Bars show money and mood', 'People remember your promises'])}
    ${page(icon('star', 48), 'Endings · Yaadein', ['Many endings per story', 'Finding them unlocks extras'])}
    <button class="btn primary block" data-go="campaigns">Start a story</button></div>`;
}
async function settings() {
  const s = META.settings; const ai = await aiAvailable();
  const seg = (key, opts) => `<span class="seg">${opts.map(([v, l]) => `<button data-set="${key}" data-v="${v}" aria-pressed="${String(s[key]) === String(v)}">${l}</button>`).join('')}</span>`;
  const html = `<div class="card"><div class="row between"><h3>Settings</h3><button class="icon-btn" data-m="close" aria-label="Close">✕</button></div>
    <div class="kv" style="align-items:center"><span>Text size</span>${seg('fs', [['s', 'S'], ['m', 'M'], ['l', 'L'], ['xl', 'XL']])}</div>
    <div class="kv" style="align-items:center"><span>Rush & haggling pace</span>${seg('diff', [['aaram', 'Aaram'], ['normal', 'Normal'], ['tez', 'Tez']])}</div>
    <div class="kv" style="align-items:center"><span>Sound</span>${seg('mute', [['0', 'On'], ['1', 'Off']])}</div>
    <div class="kv" style="align-items:center"><span>Reduce motion</span>${seg('reduce', [['false', 'Off'], ['true', 'On']])}</div>
    <div class="kv" style="align-items:center"><span>AI banter ${ai ? '' : '<span class="tiny muted">(not set up on this server)</span>'}</span>${ai ? seg('ai', [['false', 'Off'], ['true', 'On']]) : ''}</div>
    ${U.screen === 'game' ? '<div class="row" style="margin-top:.8rem;gap:.5rem"><button class="btn small" data-m="home">Save & go home</button><button class="btn small" data-m="abandon">Abandon this story</button></div>' : ''}
    <div class="row" style="margin-top:.5rem"><button class="btn small ghost" data-m="reset">Reset all progress</button></div></div>`;
  const back = document.createElement('div'); back.className = 'modal-back'; back.innerHTML = `<div class="modal">${html}</div>`;
  document.body.appendChild(back);
  back.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-set]');
    if (b) { const k = b.dataset.set, v = b.dataset.v; if (k === 'mute') setMuted(v === '1'); else s[k] = v === 'true' ? true : v === 'false' ? false : v; saveMeta(); applySettings(); b.parentElement.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); play('tap'); return; }
    const m = e.target.closest('[data-m]')?.dataset.m; if (!m) return;
    back.remove();
    if (m === 'home') { U.screen = 'title'; render(); }
    if (m === 'abandon' && await confirmBox('Abandon this story?', 'Your progress in this campaign will be lost.', 'Abandon', 'Keep playing')) { G = null; store.del(LS.save); U.screen = 'title'; render(); }
    if (m === 'reset' && await confirmBox('Reset everything?', 'This clears your save, endings and unlocks.', 'Reset', 'Cancel')) { G = null; store.del(LS.save); store.del(LS.meta); META = JSON.parse(JSON.stringify(META0)); applySettings(); U.screen = 'title'; render(); }
    if (U.screen === 'game' || m === 'close') render();
  });
}
function practice() {
  const s = E.newGame('final', { seed: Math.floor(Math.random() * 1e6) });
  for (const k of ['doodh', 'patti', 'cheeni', 'pav', 'makkhan', 'samosa', 'masala', 'adrak']) E.addStock(s, k, 200);
  serviceIntro({ G: s, diff: META.settings.diff, label: 'Practice rush', onPlay: () => runService({ G: s, orders: E.rushOrders(s, 14), diff: META.settings.diff, reduce: META.settings.reduce, onDone: (p) => { const pct = Math.round(p.served / p.total * 100); if (pct > (META.best || 0)) { META.best = pct; saveMeta(); toast(`New best: ${pct}% served!`); } } }), onAuto: () => {} });
}

// ---------- routing ----------
async function startCampaign(id) {
  if (G && G.phase !== 'ending' && !(await confirmBox('Start a new story?', `Your current game (${esc(E.campaignOf(G).title)}, Din ${G.day}) will be replaced.`, 'Start new', 'Cancel'))) return;
  G = E.newGame(id, { ambition: U.amb }); save(); closeSheet();
  U.screen = 'game'; U.tab = 'tapri'; render(); morningFlow();
}
function resume() {
  U.screen = 'game';
  if (G.phase === 'ending') return toEnding();
  U.tab = G.phase === 'explore' || G.phase === 'hisaab' ? 'board' : 'tapri';
  render();
  if (G.step === 'khabar') morningFlow();
  else if (G.phase === 'hisaab') showHisaab();
  else if (G.phase === 'service') openShop();
}

async function onClick(e) {
  const t = e.target.closest('button, [data-loc], .loc'); if (!t) return;
  const d = t.dataset;
  if (d.close !== undefined) { closeSheet(); return; }
  if (d.go) {
    play('tap');
    if (d.go === 'continue') return resume();
    if (d.go === 'guide') return coach(coachKey(), true);
    if (d.go === 'settings') return settings();
    if (d.go === 'mute') { setMuted(!isMuted()); return render(); }
    if (d.go === 'practice') return practice();
    U.screen = d.go; closeSheet(); return render();
  }
  if (d.camp) { play('page'); return campaignSheet(d.camp); }
  if (d.amb) { U.amb = d.amb; play('tap'); U.sheet?.querySelectorAll('[data-amb]').forEach((n) => n.setAttribute('aria-pressed', String(n.dataset.amb === d.amb))); return; }
  if (d.start) return startCampaign(d.start);
  if (d.replay) { U.amb = null; return campaignSheet(d.replay); }
  if (d.cup) { META.cup = d.cup; saveMeta(); play('hop'); return render(); }
  if (d.sign) { META.sign = d.sign; saveMeta(); play('tap'); return render(); }
  if (d.diary) { U.diary = d.diary; play('page'); return render(); }
  if (!G) return;
  if (d.tab) { U.tab = d.tab; play('tap'); closeSheet(); return render(); }
  if (t.classList.contains('loc') && t.dataset.loc) return openLocation(t.dataset.loc);
  if (d.beat) { play('tap'); return doBeat(d.beat); }
  if (d.gact) { play('tap'); return doGenericAct(d.loc, d.gact); }
  if (d.gup) { const who = peopleAt('nukkad').find((p) => p !== 'raghu' && p !== 'sushila') || 'raghu'; return gupshup(who); }
  if (d.gupWho) return gupshup(d.gupWho);
  if (d.buy) { const r = E.buy(G, d.buy, 1); if (!r.ok) { toast(r.msg); play('wrong'); return; } play('coin'); save(); render(); const n = app.querySelector(`[data-stock="${d.buy}"]`); n?.classList.add('bump'); return; }
  if (d.price) { G.prices[d.price] = +d.v; play('tap'); save(); return render(); }
  if (d.special !== undefined) { G.special = d.special || null; play('tap'); save(); return render(); }
  if (d.act === 'restock') { const sug = E.suggestRestock(G); for (const [k, n] of Object.entries(sug)) E.buy(G, k, n); play('coin'); save(); render(); toast('Raghu Kaka’s list bought.'); return; }
  if (d.act === 'open') { play('bell'); return openShop(); }
  if (d.act === 'close') return closeShop();
  if (d.act === 'hisaab') return showHisaab();
}
app.addEventListener('click', onClick);
render();
