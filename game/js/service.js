// Dukaan Khuli: the rush-hour mini-game. Chai Master (brew and pour on time), Nashta Express
// (sequence the tawa) and Rush Hour (who do you serve first?) in one counter.
// It only measures performance; the engine turns that into money, stock and reputation.
import { MENU, CAST } from './content.js';
import { face, icon, randomFace } from './art.js';
import { mulberry, hash, stockQty, autoRate } from './engine.js';
import { play, buzz } from './sfx.js';

const CFG = {
  aaram:  { dur: 105, pat: 28, zone: [0.42, 0.88], boil: 5.2, n: 10, label: 'Aaram se' },
  normal: { dur: 80, pat: 19, zone: [0.56, 0.82], boil: 4.3, n: 14, label: 'Normal' },
  tez:    { dur: 68, pat: 14, zone: [0.63, 0.8], boil: 3.6, n: 16, label: 'Tez' },
};
const QV = { perfect: 1, ok: 0.72, kachcha: 0.45 };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export function serviceIntro({ G, diff, label, onPlay, onAuto }) {
  const c = CFG[diff] || CFG.normal;
  const el = document.createElement('div'); el.className = 'svc-intro';
  el.innerHTML = `<div class="card modal" style="max-width:420px">
    <div class="row between"><span class="tag chili">Dukaan Khuli</span><span class="tag cream">${c.label}</span></div>
    <h2 style="font-size:2rem;margin:.5rem 0 .2rem">${esc(label || 'Morning rush')}</h2>
    <p class="muted" style="margin:.2rem 0 .7rem">The rush decides how much of today’s crowd you can serve. About ${c.n} orders in ${c.dur} seconds.</p>
    <div class="howto-mini">
      ${icon('kettle', 34)}<div><b>Tap a chai</b> to start a batch on the stove.</div>
      ${icon('cutting', 34)}<div><b>Pour</b> when the needle is in the <b style="color:var(--good)">green</b>. Too early is weak, too late boils over.</div>
      ${icon('bunmaska', 34)}<div><b>Tap nashta</b> to put it on the tawa. Samosa and khari are instant.</div>
      ${face('aman', { size: 34 })}<div><b>Tap a customer</b> when the tray has their order. Watch their patience.</div>
    </div>
    <div style="display:grid;gap:.6rem;margin-top:1rem">
      <button class="btn primary xl" data-a="play">Chalo! Open the counter</button>
      <button class="btn small" data-a="auto">Let Sushila Kaki run it (steady, average)</button>
    </div></div>`;
  el.addEventListener('click', (e) => { const a = e.target.closest('[data-a]')?.dataset.a; if (!a) return; play('tap'); el.remove(); a === 'play' ? onPlay() : onAuto(); });
  document.body.appendChild(el);
}

export function runService({ G, orders, diff = 'normal', onDone, reduce = false }) {
  const c = CFG[diff] || CFG.normal;
  const ups = G.upgrades;
  const boilT = c.boil * (ups.includes('stove') ? 0.78 : 1);
  const batch = ups.includes('kettle') ? 6 : 4;
  const patMul = ups.includes('counter') ? 1.18 : 1;
  const tawas = ups.includes('surface') ? 2 : 1;
  const chais = G.menu.filter((m) => MENU[m].cat === 'chai');
  const foods = G.menu.filter((m) => MENU[m].cat === 'nashta');
  const avail = {}; for (const k of ['doodh', 'patti', 'cheeni', 'masala', 'adrak', 'pav', 'makkhan', 'malai', 'anda', 'samosa', 'khari', 'kachori', 'besan']) avail[k] = stockQty(G, k);
  const canMake = (it, n = 1) => Object.entries(MENU[it].uses).every(([k, q]) => (avail[k] || 0) >= q * n);
  const use = (it, n = 1) => { for (const [k, q] of Object.entries(MENU[it].uses)) avail[k] -= q * n; };
  const list = orders.slice(0, c.n);
  const N = list.length;
  const spawnAt = list.map((_, i) => i < 3 ? 0.6 + i * 1.2 : 3.5 + (i - 3) * ((c.dur * 0.74 - 3.5) / Math.max(1, N - 3)));
  const st = { t: 0, slots: Array(6).fill(null), next: 0, tray: [], pan: null, tawa: Array(tawas).fill(null), served: 0, missed: 0, quals: [], perfect: 0, burnt: 0, coins: 0, lastServe: -9, combo: 0, vipServed: [], done: false, resolved: 0 };
  if (G.mods?.today?.prep) for (let i = 0; i < 4 && canMake('cutting'); i++) { use('cutting'); st.tray.push({ it: 'cutting', q: 'perfect' }); }

  const el = document.createElement('div'); el.className = 'svc';
  el.innerHTML = `<div class="svc-top">
      <div class="timer"><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="16" fill="#fffaf0" stroke="#2b1a12" stroke-width="3"/><circle class="tr" cx="20" cy="20" r="16" fill="none" stroke="#e8573f" stroke-width="6" stroke-dasharray="100.5" stroke-dashoffset="0" pathLength="100.5"/></svg><b class="tt">${c.dur}</b></div>
      <div><div class="display" style="font-size:1.15rem">Rush Hour</div><div class="tiny"><b class="sv">0</b> served · <b class="ms">0</b> left unhappy</div></div>
      <span class="pill handoff-c">${icon('coin', 22)}<b class="cn num">Rs. 0</b></span>
      <button class="btn small handoff" data-a="handoff">${face('sushila', { size: 22 })} Hand over</button>
    </div>
    <div class="counter-wall">${Array.from({ length: 6 }, (_, i) => `<div class="cust empty" data-slot="${i}"></div>`).join('')}</div>
    <div class="tray" aria-label="tray"></div>
    <div class="stations">
      <div class="station"><h4>Stove <span class="tiny muted">${batch} glasses a pour</span></h4>
        <div class="pan" data-a="pour" style="--z1:${c.zone[0] * 100}%;--z2:${c.zone[1] * 100}%"><div class="liquid" style="height:0"></div><div class="bubbles"></div><div class="meter"></div><div class="needle" style="left:6px"></div><div class="label">Pick a chai</div></div>
        <div class="brew-btns">${chais.map((ch) => `<button class="mini" data-brew="${ch}">${icon(MENU[ch].icon, 26)}<span>${MENU[ch].name.split(' ')[0]}</span></button>`).join('')}</div>
      </div>
      <div class="station"><h4>Tawa & jars</h4>
        <div class="food-btns">${foods.map((f) => `<button class="mini" data-food="${f}">${icon(MENU[f].icon, 26)}<span>${MENU[f].name.replace('Khasta ', '').split(' ')[0]}</span><svg class="ring" viewBox="0 0 54 58" preserveAspectRatio="none"><rect x="2" y="2" width="50" height="54" rx="11" fill="none" stroke="#5a9e3a" stroke-width="4" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100"/></svg></button>`).join('')}</div>
      </div>
    </div>`;
  document.body.appendChild(el);
  el._st = st; // inspected by the automated playtests
  const $ = (s) => el.querySelector(s);
  const slotsEl = [...el.querySelectorAll('.cust')];
  const panEl = $('.pan'), liq = panEl.querySelector('.liquid'), needle = panEl.querySelector('.needle'), plabel = panEl.querySelector('.label');

  function renderTray() {
    const t = $('.tray');
    t.innerHTML = st.tray.length ? st.tray.map((x) => `<span class="it ${x.q === 'perfect' ? 'perfect' : ''}">${icon(MENU[x.it].icon, 34)}</span>`).join('') : '<span class="empty">Tray is empty. Brew some chai!</span>';
    // highlight what each waiting customer can already get
    st.slots.forEach((cu, i) => { if (!cu) return; const pool = st.tray.map((x) => x.it); slotsEl[i].querySelectorAll('.it').forEach((n, j) => { const k = pool.indexOf(cu.items[j]); n.classList.toggle('have', k >= 0); if (k >= 0) pool.splice(k, 1); n.classList.remove('miss'); }); });
    el.querySelectorAll('[data-brew]').forEach((b) => { b.disabled = !!st.pan || !canMake(b.dataset.brew); });
    el.querySelectorAll('[data-food]').forEach((b) => { const f = b.dataset.food; const cooking = st.tawa.some((x) => x && x.it === f); b.disabled = !canMake(f) || st.tray.length >= 9 || (MENU[f].cook && !st.tawa.some((x) => !x) && !cooking); });
  }
  function spawn(i) {
    const slot = st.slots.findIndex((x) => !x); if (slot < 0) return false;
    const o = list[i];
    const r = mulberry(hash(`${G.seed}:${G.day}:cust:${i}`));
    const cu = { ...o, slot, pat: c.pat * (o.patience || 1) * patMul, max: c.pat * (o.patience || 1) * patMul, face: o.who ? null : randomFace(r, o.seg) };
    st.slots[slot] = cu;
    const n = slotsEl[slot];
    n.className = 'cust' + (o.who ? ' vip' : '');
    n.innerHTML = `${o.who ? face(o.who, { size: 54 }) : face(cu.face, { size: 54 })}<div class="who">${o.who ? esc(CAST[o.who].name) : ({ student: 'Student', commuter: 'Commuter', regular: 'Regular', elder: 'Elder', family: 'Family' }[o.seg] || 'Customer')}</div><div class="order">${o.items.map((it) => `<span class="it">${icon(MENU[it].icon, 26)}</span>`).join('')}</div><div class="pat"><i style="width:100%"></i></div>`;
    play('bell');
    renderTray();
    return true;
  }
  function leave(slot, happy) {
    const n = slotsEl[slot]; st.slots[slot] = null; st.resolved++;
    n.classList.add(happy ? 'leaving' : 'angry');
    setTimeout(() => { if (!st.slots[slot]) { n.className = 'cust empty'; n.innerHTML = ''; } }, 460);
  }
  function popCoin(n, txt, color) { const p = document.createElement('div'); p.className = 'coin-pop'; p.textContent = txt; if (color) p.style.color = color; p.style.left = '50%'; p.style.top = '20%'; p.style.transform = 'translateX(-50%)'; n.appendChild(p); setTimeout(() => p.remove(), 1000); }
  function banner(txt) { if (reduce) return; const b = document.createElement('div'); b.className = 'combo'; b.textContent = txt; document.body.appendChild(b); setTimeout(() => b.remove(), 1100); }

  function serve(slot) {
    const cu = st.slots[slot]; if (!cu) return;
    const pool = [...st.tray]; const take = [];
    for (const it of cu.items) { const k = pool.findIndex((x) => x.it === it); if (k < 0) { const n = slotsEl[slot]; n.classList.remove('wrong'); void n.offsetWidth; n.classList.add('wrong'); n.querySelectorAll('.it').forEach((x, j) => { if (!st.tray.some((y) => y.it === cu.items[j])) x.classList.add('miss'); }); play('wrong'); buzz(30); return; } take.push(pool.splice(k, 1)[0]); }
    st.tray = pool;
    const q = take.map((x) => QV[x.q] ?? 0.8); const avg = q.reduce((a, b) => a + b, 0) / q.length; st.quals.push(avg);
    const money = cu.items.reduce((a, it) => a + MENU[it].price, 0);
    const fast = cu.pat / cu.max > 0.6;
    st.coins += money + (fast ? 1 : 0); st.served++;
    if (cu.who) st.vipServed.push(cu.who);
    popCoin(slotsEl[slot], `+Rs. ${money}${fast ? ' ⚡' : ''}`);
    play('serve'); setTimeout(() => play('coin'), 90); buzz(12);
    if (st.t - st.lastServe < 4.5) { st.combo++; if (st.combo === 2) { banner('Chai Garam!'); play('combo'); st.slots.forEach((x) => { if (x) x.pat = Math.min(x.max, x.pat + 3); }); } else if (st.combo === 4) { banner('Waah, ustaad!'); play('combo'); } } else st.combo = 0;
    st.lastServe = st.t;
    leave(slot, true); renderTray(); hud();
  }
  function brew(ch) { if (st.pan || !canMake(ch)) return; const n = Math.min(batch, [1, 2, 3, 4, 5, 6].filter((k) => canMake(ch, k)).pop() || 0); if (!n) return; use(ch, n); st.pan = { it: ch, n, t: 0 }; panEl.classList.add('boiling'); plabel.textContent = MENU[ch].name; play('sizzle'); renderTray(); }
  function pour() {
    if (!st.pan) return;
    const f = st.pan.t / boilT; const q = f < c.zone[0] ? 'kachcha' : f <= c.zone[1] ? 'perfect' : 'ok';
    const room = Math.max(0, 9 - st.tray.length); const n = Math.min(st.pan.n, room);
    for (let i = 0; i < n; i++) st.tray.push({ it: st.pan.it, q });
    if (q === 'perfect') { st.perfect++; popCoin(panEl, 'Shabaash!', '#f2a922'); } else if (q === 'kachcha') popCoin(panEl, 'Kachchi chai…', '#8fd3e8');
    play('pour'); buzz(15);
    st.pan = null; panEl.classList.remove('boiling', 'ready-zone'); liq.style.height = '0'; needle.style.left = '6px'; plabel.textContent = 'Pick a chai';
    renderTray();
  }
  function food(f) {
    if (!canMake(f) || st.tray.length >= 9) return;
    if (!MENU[f].cook) { use(f); st.tray.push({ it: f, q: 'ok' }); play('tap'); renderTray(); return; }
    const k = st.tawa.findIndex((x) => !x); if (k < 0) return;
    use(f); st.tawa[k] = { it: f, t: 0, d: MENU[f].cook }; play('sizzle'); renderTray();
  }
  function hud() {
    $('.sv').textContent = st.served; $('.ms').textContent = st.missed; $('.cn').textContent = 'Rs. ' + st.coins;
  }

  el.addEventListener('pointerdown', (e) => {
    const t = e.target.closest('[data-brew],[data-food],[data-a],.cust'); if (!t || st.done) return;
    if (t.dataset.brew) brew(t.dataset.brew);
    else if (t.dataset.food) food(t.dataset.food);
    else if (t.dataset.a === 'pour') pour();
    else if (t.dataset.a === 'handoff') finish(true);
    else if (t.classList.contains('cust') && !t.classList.contains('empty')) serve(+t.dataset.slot);
  });

  let last = performance.now(); let raf;
  function frame(now) {
    const dt = Math.min(0.1, (now - last) / 1000); last = now; st.t += dt;
    while (st.next < N && st.t >= spawnAt[st.next]) { if (spawn(st.next)) st.next++; else { spawnAt[st.next] += 0.5; break; } }
    // patience
    st.slots.forEach((cu, i) => { if (!cu) return; cu.pat -= dt; const f = Math.max(0, cu.pat / cu.max); const bar = slotsEl[i].querySelector('.pat i'); if (bar) { bar.style.width = (f * 100) + '%'; bar.style.background = f > 0.5 ? '#5a9e3a' : f > 0.25 ? '#f2a922' : '#e8573f'; } if (cu.pat <= 0) { st.missed++; play('wrong'); leave(i, false); hud(); } });
    // pan
    if (st.pan) {
      st.pan.t += dt; const f = st.pan.t / boilT;
      liq.style.height = Math.min(100, 30 + f * 60) + '%';
      needle.style.left = `calc(6px + ${Math.min(1, f)} * (100% - 12px))`;
      panEl.classList.toggle('ready-zone', f >= c.zone[0] && f <= c.zone[1]);
      if (f >= 1.08) { st.burnt++; play('boilover'); buzz(60); panEl.classList.add('over'); popCoin(panEl, 'Ubaal aa gaya!', '#e8573f'); setTimeout(() => panEl.classList.remove('over'), 400); st.pan = null; panEl.classList.remove('boiling', 'ready-zone'); liq.style.height = '0'; needle.style.left = '6px'; plabel.textContent = 'Boiled over! Brew again'; renderTray(); }
    }
    // tawa
    st.tawa.forEach((tw, k) => { if (!tw) return; tw.t += dt; const b = el.querySelector(`[data-food="${tw.it}"]`); if (b) { b.classList.add('cooking'); const r = b.querySelector('.ring rect'); if (r) r.style.strokeDashoffset = String(100 - Math.min(100, tw.t / tw.d * 100)); } if (tw.t >= tw.d) { st.tray.push({ it: tw.it, q: 'ok' }); st.tawa[k] = null; if (b) { b.classList.remove('cooking'); const r = b.querySelector('.ring rect'); if (r) r.style.strokeDashoffset = '100'; } play('tap'); renderTray(); } });
    // clock
    const left = Math.max(0, c.dur - st.t);
    $('.tt').textContent = Math.ceil(left); $('.tr').style.strokeDashoffset = String(100.5 * (1 - left / c.dur));
    if (left < 10 && Math.ceil(left) !== Math.ceil(left + dt)) play('tick');
    const allDone = st.next >= N && st.slots.every((x) => !x);
    if (left <= 0 || allDone) return finish(false);
    raf = requestAnimationFrame(frame);
  }
  renderTray(); hud();
  raf = requestAnimationFrame((t) => { last = t; frame(t); });

  function finish(handoff) {
    if (st.done) return; st.done = true; cancelAnimationFrame(raf);
    let served = st.served, quals = [...st.quals];
    const waiting = st.slots.filter(Boolean).length; const unspawned = N - st.next;
    if (handoff) { const rest = waiting + unspawned; const extra = Math.round(rest * autoRate(G) * 0.9); served += extra; for (let i = 0; i < extra; i++) quals.push(0.62); }
    else st.missed += waiting + unspawned;
    const quality = quals.length ? quals.reduce((a, b) => a + b, 0) / quals.length : 0.55;
    const perf = { total: N, served, quality, perfect: st.perfect, burnt: st.burnt, vipServed: st.vipServed, coins: st.coins, handoff };
    const stars = served / N >= 0.9 && quality >= 0.85 ? 3 : served / N >= 0.7 ? 2 : served / N >= 0.45 ? 1 : 0;
    play(stars >= 2 ? 'win' : 'bell');
    const r = document.createElement('div'); r.className = 'svc-result';
    r.innerHTML = `<div class="card modal" style="max-width:400px;text-align:center">
      <span class="tag chili">Rush over</span>
      <h2 style="font-size:2rem;margin:.4rem 0">${['Mushkil tha!', 'Theek-thaak', 'Badhiya!', 'Ustaad chaiwala!'][stars]}</h2>
      <div class="stars">${[0, 1, 2].map((i) => `<span style="animation-delay:${0.2 + i * 0.15}s;display:inline-block;${i < stars ? '' : 'filter:grayscale(1);opacity:.3'}">${icon('star', 44)}</span>`).join('')}</div>
      <div style="text-align:left;margin-top:.8rem">
        <div class="kv"><span>Orders served</span><b>${served} / ${N}</b></div>
        <div class="kv"><span>Perfect pours</span><b>${st.perfect}</b></div>
        <div class="kv"><span>Boil-overs</span><b>${st.burnt}</b></div>
        <div class="kv"><span>Chai quality</span><b>${quality >= 0.85 ? 'Excellent' : quality >= 0.7 ? 'Good' : quality >= 0.55 ? 'Okay' : 'Weak'}</b></div>
      </div>
      <p class="small muted">${handoff ? 'Sushila Kaki took over the rest.' : 'The rest of the day follows the rhythm you set.'}</p>
      <button class="btn primary block" data-a="ok">Count the day’s takings</button></div>`;
    r.addEventListener('click', (e) => { if (e.target.closest('[data-a="ok"]')) { play('tap'); r.remove(); el.remove(); onDone(perf); } });
    document.body.appendChild(r);
  }
  return { stop: () => finish(true) };
}
