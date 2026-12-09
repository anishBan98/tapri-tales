// Every sound is synthesised live with Web Audio. No audio files to download.
let ctx = null, master = null;
let muted = false;
try { muted = localStorage.getItem('tt_mute') === '1'; } catch { /* storage blocked */ }

function ac() {
  if (muted) return null;
  if (!ctx) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; ctx = new C(); master = ctx.createGain(); master.gain.value = 0.6; master.connect(ctx.destination); }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
addEventListener('pointerdown', () => { if (!muted) ac(); }, { once: true, capture: true });
export const isMuted = () => muted;
export function setMuted(v) { muted = v; try { localStorage.setItem('tt_mute', v ? '1' : '0'); } catch { /* ignore */ } if (v && ctx) ctx.suspend(); else ac(); }

function tone(f, t, dur, { type = 'sine', gain = 0.12, to = null, attack = 0.005 } = {}) {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.05);
}
function noise(t, dur, { gain = 0.1, f = 1200, q = 1, type = 'bandpass', to = null } = {}) {
  const len = Math.floor(ctx.sampleRate * dur), buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  const src = ctx.createBufferSource(); src.buffer = buf;
  const fl = ctx.createBiquadFilter(); fl.type = type; fl.frequency.setValueAtTime(f, t); if (to) fl.frequency.exponentialRampToValueAtTime(to, t + dur); fl.Q.value = q;
  const g = ctx.createGain(); g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(fl); fl.connect(g); g.connect(master); src.start(t); src.stop(t + dur);
}
const S = {
  tap: (t) => tone(660, t, 0.06, { type: 'triangle', gain: 0.06 }),
  hop: (t) => tone(420, t, 0.12, { type: 'triangle', gain: 0.07, to: 780 }),
  coin: (t) => { tone(1320, t, 0.09, { type: 'square', gain: 0.04 }); tone(1980, t + 0.07, 0.18, { type: 'square', gain: 0.035 }); },
  pour: (t) => noise(t, 0.5, { gain: 0.09, f: 500, to: 1600, q: 2 }),
  sizzle: (t) => noise(t, 0.7, { gain: 0.05, f: 4000, type: 'highpass' }),
  boilover: (t) => { noise(t, 0.4, { gain: 0.12, f: 300, q: 0.7 }); tone(180, t, 0.3, { type: 'sawtooth', gain: 0.05, to: 90 }); },
  bell: (t) => { tone(880, t, 0.9, { gain: 0.08 }); tone(1760, t, 0.6, { gain: 0.03 }); tone(1320, t + 0.02, 0.7, { gain: 0.02 }); },
  wrong: (t) => { tone(220, t, 0.14, { type: 'square', gain: 0.05 }); tone(180, t + 0.12, 0.18, { type: 'square', gain: 0.05 }); },
  serve: (t) => { tone(784, t, 0.1, { type: 'triangle', gain: 0.07 }); tone(1046, t + 0.08, 0.16, { type: 'triangle', gain: 0.07 }); },
  combo: (t) => [523, 659, 784, 1046].forEach((f, i) => tone(f, t + i * 0.07, 0.2, { type: 'triangle', gain: 0.07 })),
  whoosh: (t) => noise(t, 0.35, { gain: 0.08, f: 300, to: 3000, q: 0.8 }),
  page: (t) => noise(t, 0.18, { gain: 0.07, f: 2500, q: 0.6 }),
  stamp: (t) => { tone(110, t, 0.25, { type: 'sine', gain: 0.25, to: 50 }); noise(t, 0.12, { gain: 0.1, f: 600 }); },
  win: (t) => [523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, t + i * 0.09, 0.32, { type: 'triangle', gain: 0.07 })),
  sad: (t) => [392, 349, 311].forEach((f, i) => tone(f, t + i * 0.16, 0.34, { type: 'triangle', gain: 0.06 })),
  tick: (t) => tone(1200, t, 0.03, { type: 'square', gain: 0.025 }),
  curtain: (t) => { noise(t, 0.9, { gain: 0.06, f: 200, to: 900, q: 0.5 }); tone(523, t + 0.6, 0.5, { type: 'triangle', gain: 0.06 }); tone(784, t + 0.75, 0.6, { type: 'triangle', gain: 0.06 }); },
};
export function play(name) { const c = ac(); if (!c || !S[name]) return; try { S[name](c.currentTime + 0.01); } catch { /* audio hiccup */ } }
export function buzz(ms = 20) { try { navigator.vibrate?.(ms); } catch { /* no vibration */ } }
