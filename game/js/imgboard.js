// The illustrated board: 32 chunky tiles clockwise from HOME (Lakshmi Tea Stall).
// Coordinates are in pixels of img/board.webp (1086 x 1448).
import { pawn, icon } from './art.js';
import { LOCATIONS } from './content.js';
export const BW = 1086, BH = 1448;
export const TRACK = [{"k": "home", "x": 543, "y": 1110}, {"k": "t", "x": 359, "y": 1080}, {"k": "t", "x": 292, "y": 1056}, {"k": "t", "x": 228, "y": 1022}, {"k": "ms:basti", "x": 165, "y": 935}, {"k": "t", "x": 124, "y": 860}, {"k": "t", "x": 119, "y": 787}, {"k": "t", "x": 119, "y": 714}, {"k": "t", "x": 121, "y": 642}, {"k": "t", "x": 123, "y": 569}, {"k": "t", "x": 132, "y": 497}, {"k": "ms:college", "x": 205, "y": 437}, {"k": "t", "x": 266, "y": 385}, {"k": "t", "x": 320, "y": 362}, {"k": "t", "x": 381, "y": 342}, {"k": "t", "x": 442, "y": 330}, {"k": "ms:maidan", "x": 538, "y": 330}, {"k": "t", "x": 635, "y": 333}, {"k": "t", "x": 698, "y": 344}, {"k": "t", "x": 756, "y": 367}, {"k": "t", "x": 812, "y": 395}, {"k": "ms:station", "x": 873, "y": 442}, {"k": "t", "x": 945, "y": 505}, {"k": "t", "x": 957, "y": 569}, {"k": "t", "x": 960, "y": 641}, {"k": "t", "x": 960, "y": 712}, {"k": "t", "x": 958, "y": 784}, {"k": "t", "x": 951, "y": 858}, {"k": "ms:bazaar", "x": 895, "y": 935}, {"k": "t", "x": 830, "y": 1012}, {"k": "t", "x": 766, "y": 1055}, {"k": "t", "x": 698, "y": 1081}];
export const ORDER = ['nukkad', 'basti', 'college', 'maidan', 'station', 'bazaar']; // clockwise
export const atIndex = {}; TRACK.forEach((p, i) => { if (p.k === 'home') atIndex.nukkad = i; else if (p.k.startsWith('ms:')) atIndex[p.k.slice(3)] = i; });
const pc = (x, y) => `left:${(x / BW * 100).toFixed(3)}%;top:${(y / BH * 100).toFixed(3)}%`;
const ink = '#2b1a12';
const SYM = Object.fromEntries(['step','twist','decide','action','outcome'].map((k) => [k, `<img src="img/tiles/${k}.webp" alt="" draggable="false">`]));
export const SYM_NAMES = { step: 'Step', twist: 'Plot twist awaits', decide: 'New decision', action: 'Action', outcome: 'Din ka hisaab' };
// What each approach tile promises, driven by the day's open beats.
export function tileKinds(openBeats) {
  const kinds = TRACK.map(() => 'step');
  const byLoc = {}; for (const b of openBeats) (byLoc[b.loc] ||= []).push(b);
  for (const loc of ORDER) {
    if (loc === 'nukkad') continue;
    const i = atIndex[loc]; if (i == null) continue;
    const bs = byLoc[loc] || []; if (!bs.length) continue;
    kinds[(i - 1 + TRACK.length) % TRACK.length] = bs.some((b) => b.main) ? 'twist' : bs.some((b) => b.major) ? 'decide' : 'action';
  }
  kinds[TRACK.length - 1] = 'outcome';
  return kinds;
}
export function imgBoard({ markers = {}, locked = [], here = 'nukkad', openBeats = [], flood = false, cup = 'cutting', interactive = true } = {}) {
  const kinds = tileKinds(interactive ? openBeats : []);
  const tiles = TRACK.map((p, i) => p.k === 'home' || p.k.startsWith('ms:') ? '' : `<i class="tsym ${kinds[i]}" style="${pc(p.x, p.y)}" title="${SYM_NAMES[kinds[i]]}" aria-hidden="true">${SYM[kinds[i]]}</i>`).join('');
  const places = ORDER.map((k) => {
    const L = LOCATIONS[k]; const p = TRACK[atIndex[k]]; const m = markers[k]; const lk = locked.includes(k);
    return `<button class="loc ib-loc ${lk ? 'locked' : ''} ${here === k ? 'here' : ''} ${m ? 'has' : ''} ${m && m.main ? 'main' : ''}" data-loc="${k}" style="${pc(p.x, p.y)}" aria-label="${L.name}${m ? ', ' + m.count + ' stor' + (m.count > 1 ? 'ies' : 'y') : ''}${lk ? ', locked' : ''}">
      <span class="ring"></span>${m ? `<b class="badge">${m.count}</b>` : ''}${lk ? `<span class="lk">${icon('lock', 22)}</span>` : ''}<em class="nm">${L.name}</em></button>`;
  }).join('');
  const p0 = TRACK[atIndex[here] ?? 0];
  return `<div class="ib ${flood ? 'flood' : ''}" style="aspect-ratio:${BW}/${BH}"><img class="ib-img" src="img/board.webp" alt="Board of Gulabganj: a clockwise road of tiles from Lakshmi Tea Stall" draggable="false">
    <div class="ib-layer">${tiles}${places}<div class="ib-pawn" style="${pc(p0.x, p0.y)}"><div class="ib-hop">${pawn(cup, 40)}</div></div></div></div>`;
}
