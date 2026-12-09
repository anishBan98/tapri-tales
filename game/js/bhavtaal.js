// Bhav Taal: haggling as rhythm. A needle swings across the price track; stop it where the deal is good
// without being greedy. Three tries, the needle speeds up each time. The engine decides what a deal means.
import { CAST } from './content.js';
import { face, icon } from './art.js';
import { play, buzz } from './sfx.js';

const LINES = {
  greedy: ['Arre, itna kam? Mazaak hai kya?', 'Bas karo, bhai. Ghar bhi chalana hai.', 'Is bhav mein to main khud kharid lun!'],
  poor: ['Chalo, theek hai. Pakka.', 'Done. Agli baar mol-bhav seekh ke aana.', 'Hmm, okay. Your loss.'],
  good: ['Achha bhav hai. Haath milao.', 'Theek hai, theek hai. Deal.', 'Fair. You drive a fair bargain.'],
  great: ['Uff! Tumne to loot liya. Okay, deal.', 'Wah! Kolkata ka dimaag. Deal.', 'Only for you, and only today.'],
};
const greedySell = ['Itna? Sona bech rahe ho kya?', 'Arre, thoda reasonable bano.', 'Is bhav mein to Chhotu kar dega!'];

// opts: { with, title, list, floor, target, ceil, mode: 'buy'|'sell', unit, diff, reduce }
export function bhavTaal(opts, onDone) {
  const sell = opts.mode === 'sell';
  const lo = sell ? opts.list : opts.floor; const hi = sell ? opts.ceil : opts.list;
  const span = hi - lo;
  // zones as fractions of the track (0 = lo, 1 = hi)
  const tf = (opts.target - lo) / span;
  const greedyW = 0.09;
  const zones = sell
    ? [{ k: 'poor', a: 0, b: Math.max(0.15, tf - 0.32) }, { k: 'good', a: Math.max(0.15, tf - 0.32), b: tf }, { k: 'great', a: tf, b: 1 - greedyW }, { k: 'greedy', a: 1 - greedyW, b: 1 }]
    : [{ k: 'greedy', a: 0, b: greedyW }, { k: 'great', a: greedyW, b: tf }, { k: 'good', a: tf, b: Math.min(0.85, tf + 0.32) }, { k: 'poor', a: Math.min(0.85, tf + 0.32), b: 1 }];
  const zoneAt = (f) => zones.find((z) => f >= z.a && f <= z.b)?.k || 'poor';
  const who = opts.with; const c = CAST[who];
  const speed0 = { aaram: 0.42, normal: 0.62, tez: 0.8 }[opts.diff || 'normal'];
  let tries = 0, f = 0.5, dir = 1, raf, stopped = false, last = performance.now();
  const el = document.createElement('div'); el.className = 'bhav';
  const fmt = (v) => (opts.unit || 'Rs. ') + Math.round(v).toLocaleString('en-IN');
  el.innerHTML = `<div class="card">
    <div class="row between"><span class="tag teal">Bhav Taal</span><span class="tries">${[0, 1, 2].map(() => '<i></i>').join('')}</span></div>
    <div class="row" style="justify-content:center;gap:.8rem;margin-top:.5rem"><span class="fc">${face(who, { size: 78 })}</span>
      <div style="text-align:left"><div class="display" style="font-size:1.25rem">${c.name}</div><div class="small muted">${opts.title}</div><div class="small">${sell ? 'Opening offer' : 'Asking'}: <b>${fmt(sell ? opts.list : opts.list)}</b></div></div></div>
    <div class="track">${zones.map((z) => `<div class="zone ${z.k}" style="left:${z.a * 100}%;width:${(z.b - z.a) * 100}%"><span>${{ greedy: 'Too greedy', great: 'Great', good: 'Good', poor: 'Meh' }[z.k]}</span></div>`).join('')}<div class="needle" style="left:50%"></div></div>
    <div class="row between tiny muted"><span>${fmt(lo)}</span><span>${sell ? 'Higher is better for you' : 'Lower is better for you'}</span><span>${fmt(hi)}</span></div>
    <div class="price num">${fmt(lo + span * 0.5)}</div>
    <p class="say">${sell ? 'Name your price. Watch the rhythm.' : 'Bolo, kitna doge? Watch the rhythm.'}</p>
    <button class="btn primary block xl" data-a="lock">Yahi bhav!</button>
  </div>`;
  document.body.appendChild(el);
  const needle = el.querySelector('.needle'), price = el.querySelector('.price'), say = el.querySelector('.say'), fc = el.querySelector('.fc');
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const sp = speed0 * (1 + tries * 0.35);
    f += dir * sp * dt; if (f >= 1) { f = 1; dir = -1; } if (f <= 0) { f = 0; dir = 1; }
    needle.style.left = (f * 100) + '%'; price.textContent = fmt(lo + span * f);
    if (!stopped) raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame((t) => { last = t; frame(t); });
  const pickLine = (k) => { const arr = k === 'greedy' && sell ? greedySell : LINES[k]; return arr[Math.floor(Math.random() * arr.length)]; };
  el.addEventListener('click', (e) => {
    if (!e.target.closest('[data-a="lock"]') || stopped) return;
    const z = zoneAt(f); const value = Math.round(lo + span * f);
    el.querySelectorAll('.tries i')[tries].classList.add('used'); tries++;
    if (z === 'greedy') {
      play('wrong'); buzz(40); say.textContent = pickLine('greedy'); fc.innerHTML = face(who, { size: 78, mood: 'angry' });
      if (tries >= 3) { stopped = true; cancelAnimationFrame(raf); say.textContent = 'Bas! Pura daam, ya rehne do.'; setTimeout(() => close('poor', opts.list), 1200); }
      return;
    }
    stopped = true; cancelAnimationFrame(raf);
    play(z === 'great' ? 'win' : z === 'good' ? 'coin' : 'tap');
    say.textContent = pickLine(z); fc.innerHTML = face(who, { size: 78, mood: z === 'great' ? 'worried' : 'happy' });
    el.querySelector('[data-a="lock"]').textContent = { great: 'Shaandaar deal!', good: 'Achhi deal', poor: 'Deal done' }[z];
    setTimeout(() => close(z, value), 1100);
  });
  function close(q, value) { el.remove(); onDone({ q, value }); }
}
export { icon };
