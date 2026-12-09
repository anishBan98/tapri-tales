// Tapri Tales art, drawn in code. Flat, chunky, thick-outlined board-game illustration.
import { CAST, LOCATIONS, LOOP, SIGNS, UPGRADES } from './content.js';

export const INK = '#2b1a12';
const O = `stroke="${INK}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"`;
const o = `stroke="${INK}" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"`;
const shade = (hex, f) => { const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255; r = Math.round(Math.min(255, Math.max(0, r * f))); g = Math.round(Math.min(255, Math.max(0, g * f))); b = Math.round(Math.min(255, Math.max(0, b * f))); return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1); };

// ---------------- faces ----------------
const BG = { aman: '#f2a922', raghu: '#e8573f', sushila: '#d6336c', bunty: '#2f8f9d', gudiya: '#7b4fa3', mishra: '#5a9e3a', gupta: '#f2a922', kamla: '#e8573f', chhotu: '#2f8f9d', salim: '#5a9e3a', tiwari: '#7b4fa3', ananya: '#d6336c', pappu: '#f2a922', postman: '#e8573f', chintu: '#5a9e3a', verma: '#2f8f9d', prakash: '#7b4fa3', meena: '#d6336c' };

function hairBack(p) {
  const c = p.hairC;
  switch (p.hair) {
    case 'bun': return `<circle cx="50" cy="20" r="9" fill="${c}" ${O}/>`;
    case 'plait': return `<path d="M33 40 C26 60 30 78 36 92 L42 92 C36 76 34 60 38 42Z" fill="${c}" ${O}/><path d="M33 64 l6 2 M32 74 l6 2 M34 84 l6 2" ${o} fill="none"/>`;
    case 'bob': return `<path d="M27 44 C25 22 75 22 73 44 L74 62 C70 66 64 66 62 60 L38 60 C36 66 30 66 26 62Z" fill="${c}" ${O}/>`;
    default: return '';
  }
}
function headShape(p) {
  const s = p.skin; const ch = p.chubby ? 3 : 0;
  switch (p.shape) {
    case 'round': return `<ellipse cx="50" cy="46" rx="${21 + ch}" ry="22" fill="${s}" ${O}/>`;
    case 'long': return `<ellipse cx="50" cy="46" rx="${18 + ch}" ry="25" fill="${s}" ${O}/>`;
    case 'square': return `<rect x="${30 - ch}" y="23" width="${40 + ch * 2}" height="46" rx="15" fill="${s}" ${O}/>`;
    case 'heart': return `<path d="M29 40 C29 24 71 24 71 40 C71 56 60 68 50 70 C40 68 29 56 29 40Z" fill="${s}" ${O}/>`;
    case 'sharp': return `<path d="M30 38 C30 22 70 22 70 38 C70 54 58 70 50 72 C42 70 30 54 30 38Z" fill="${s}" ${O}/>`;
    default: return `<ellipse cx="50" cy="46" rx="${20 + ch}" ry="23" fill="${s}" ${O}/>`;
  }
}
function hairFront(p) {
  const c = p.hairC;
  switch (p.hair) {
    case 'wavy': return `<path d="M29 40 C26 22 40 16 50 18 C62 15 76 22 71 40 C68 33 64 30 60 33 C56 28 50 32 46 28 C42 33 36 30 33 36Z" fill="${c}" ${O}/>`;
    case 'bald': return `<path d="M29 46 C28 40 31 36 33 38 L33 50Z M71 46 C72 40 69 36 67 38 L67 50Z" fill="${c}" ${o}/><path d="M40 28 q10 -4 20 0" stroke="#fff" stroke-opacity=".5" stroke-width="2" fill="none"/>`;
    case 'bun': return `<path d="M29 42 C27 26 40 21 50 21 C60 21 73 26 71 42 C66 32 58 30 50 30 C42 30 34 32 29 42Z" fill="${c}" ${O}/>`;
    case 'spiky': return `<path d="M29 40 L31 26 L37 30 L40 18 L46 26 L51 16 L55 25 L61 17 L63 28 L70 24 L71 40 C64 32 36 32 29 40Z" fill="${c}" ${O}/>`;
    case 'plait': return `<path d="M30 42 C28 24 72 24 70 42 C66 32 56 29 50 32 C44 29 34 32 30 42Z" fill="${c}" ${O}/>`;
    case 'side': return `<path d="M30 40 C30 24 68 20 70 38 C62 30 48 28 40 32 C36 34 32 37 30 40Z" fill="${c}" ${O}/>`;
    case 'receding': return `<path d="M29 44 C28 32 34 28 38 30 L36 42Z M71 44 C72 32 66 28 62 30 L64 42Z" fill="${c}" ${o}/>`;
    case 'puff': return `<path d="M28 40 C24 20 44 12 52 16 C64 12 78 22 72 40 C66 30 58 32 52 28 C46 32 36 30 28 40Z" fill="${c}" ${O}/>`;
    case 'short': return `<path d="M29 40 C28 24 72 24 71 40 C66 32 60 30 50 30 C40 30 34 32 29 40Z" fill="${c}" ${O}/>`;
    case 'oiled': return `<path d="M29 40 C28 22 72 22 71 40 C68 30 56 27 46 29 C38 30 32 34 29 40Z" fill="${c}" ${O}/><path d="M40 26 q8 -3 18 0" stroke="#fff" stroke-opacity=".55" stroke-width="2" fill="none"/>`;
    case 'bob': return `<path d="M28 44 C26 24 74 24 72 44 C64 34 58 30 48 32 C40 34 34 38 28 44Z" fill="${c}" ${O}/>`;
    case 'messy': return `<path d="M28 42 C22 30 30 18 40 20 C44 12 58 14 60 20 C70 16 78 28 72 42 C68 34 62 36 58 30 C52 36 46 30 40 34 C36 32 32 36 28 42Z" fill="${c}" ${O}/>`;
    case 'bowl': return `<path d="M28 44 C26 22 74 22 72 44 L66 40 L60 43 L54 40 L48 43 L42 40 L36 43Z" fill="${c}" ${O}/>`;
    case 'slick': return `<path d="M29 40 C28 22 72 20 71 38 C64 30 50 30 40 34 C36 35 32 37 29 40Z" fill="${c}" ${O}/><path d="M44 26 q10 -2 20 4" stroke="#fff" stroke-opacity=".5" stroke-width="2" fill="none"/>`;
    default: return '';
  }
}
function body(p) {
  const c = p.shirt; const d = shade(c, 0.82);
  let s = `<path d="M14 100 C16 78 32 70 50 70 C68 70 84 78 86 100Z" fill="${c}" ${O}/>`;
  switch (p.collar) {
    case 'kurta': s += `<path d="M50 72 L50 88 M46 80 h8" ${o} fill="none"/>`; break;
    case 'tee': s += `<path d="M40 72 C44 78 56 78 60 72" ${o} fill="none"/><path d="M22 86 h56" stroke="#fff" stroke-opacity=".55" stroke-width="3"/>`; break;
    case 'shirt': s += `<path d="M42 70 L50 80 L58 70 L56 66 L50 74 L44 66Z" fill="#fff" ${o}/><path d="M50 80 v20" ${o}/>`; break;
    case 'jacket': s += `<path d="M38 72 L50 98 L62 72 L56 70 L50 84 L44 70Z" fill="#f6f1e6" ${o}/><path d="M28 80 L40 98 M72 80 L60 98" ${o}/>`; break;
    case 'safari': s += `<path d="M42 70 L50 80 L58 70" ${o} fill="none"/><rect x="30" y="82" width="12" height="9" rx="2" fill="${d}" ${o}/><rect x="58" y="82" width="12" height="9" rx="2" fill="${d}" ${o}/>`; break;
    case 'vest': s += `<path d="M34 74 L42 100 M66 74 L58 100" stroke="#e9e2cf" stroke-width="7"/><path d="M42 72 C46 78 54 78 58 72" ${o} fill="none"/>`; break;
    case 'saree': s += `<path d="M30 74 C44 84 60 90 80 100 L64 100 C52 92 40 86 26 82Z" fill="${p.pallu}" ${o}/>`; break;
    case 'kurti': s += `<path d="M44 72 L50 82 L56 72" ${o} fill="none"/><path d="M18 92 C36 80 52 76 82 70 L84 78 C60 82 40 88 22 98Z" fill="${p.pallu || d}" ${o}/>`; break;
  }
  if (p.scarf) s += `<path d="M34 72 C40 80 60 80 66 72 L70 76 C60 88 40 88 30 76Z" fill="${p.scarf}" ${o}/><path d="M60 80 L64 100 L56 100Z" fill="${p.scarf}" ${o}/>`;
  if (p.towel) s += `<path d="M62 70 C70 70 78 76 80 86 L72 90 C70 82 66 78 60 76Z" fill="${p.towel}" ${o}/>`;
  if (p.chain) s += `<path d="M42 74 C46 82 54 82 58 74" stroke="#f2c94c" stroke-width="2.2" fill="none"/>`;
  if (p.pens) s += `<path d="M62 82 v-8 M65 82 v-7" stroke="#2f6db0" stroke-width="2.2"/>`;
  return s;
}
function features(p, mood = 'neutral') {
  let s = '';
  const ey = p.shape === 'long' ? 44 : 45;
  // ears
  s += `<ellipse cx="${p.shape === 'long' ? 31 : 29}" cy="48" rx="3.5" ry="5" fill="${p.skin}" ${o}/><ellipse cx="${p.shape === 'long' ? 69 : 71}" cy="48" rx="3.5" ry="5" fill="${p.skin}" ${o}/>`;
  if (p.ear) s += `<circle cx="${p.shape === 'long' ? 31 : 29}" cy="55" r="2.2" fill="#f2c94c" ${o}/><circle cx="${p.shape === 'long' ? 69 : 71}" cy="55" r="2.2" fill="#f2c94c" ${o}/>`;
  const browY = ey - 6 + (mood === 'worried' ? -1 : 0);
  const bc = p.brows === 'grey' || p.age === 2 ? '#e7e2da' : INK;
  if (mood === 'worried') s += `<path d="M37 ${browY + 1} l8 -2 M55 ${browY - 1} l8 2" stroke="${bc}" stroke-width="2.4" stroke-linecap="round"/>`;
  else if (mood === 'angry') s += `<path d="M37 ${browY - 1} l8 2 M55 ${browY + 1} l8 -2" stroke="${bc}" stroke-width="2.4" stroke-linecap="round"/>`;
  else s += `<path d="M37 ${browY} q4 -2 8 0 M55 ${browY} q4 -2 8 0" stroke="${bc}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
  if (mood === 'happy') s += `<path d="M38 ${ey + 1} q3 -3 6 0 M56 ${ey + 1} q3 -3 6 0" stroke="${INK}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
  else s += `<circle cx="41" cy="${ey}" r="2.4" fill="${INK}"/><circle cx="59" cy="${ey}" r="2.4" fill="${INK}"/><circle cx="41.8" cy="${ey - 0.8}" r=".7" fill="#fff"/><circle cx="59.8" cy="${ey - 0.8}" r=".7" fill="#fff"/>`;
  if (p.glasses === 'dark') s += `<rect x="34" y="${ey - 5}" width="13" height="9" rx="3" fill="${INK}"/><rect x="53" y="${ey - 5}" width="13" height="9" rx="3" fill="${INK}"/><path d="M47 ${ey - 1} h6" ${o}/>`;
  else if (p.glasses) s += `<circle cx="41" cy="${ey}" r="6" fill="#fff" fill-opacity=".25" ${o}/><circle cx="59" cy="${ey}" r="6" fill="#fff" fill-opacity=".25" ${o}/><path d="M47 ${ey} h6" ${o}/>`;
  // nose
  s += `<path d="M50 ${ey + 2} q-3 7 0 8 q2 0 3 -1" stroke="${shade(p.skin, 0.62)}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  if (p.nose) s += `<circle cx="53.5" cy="${ey + 9}" r="1.8" fill="none" stroke="#f2c94c" stroke-width="1.4"/>`;
  // cheeks
  s += `<circle cx="36" cy="${ey + 9}" r="3.5" fill="#e8573f" opacity=".22"/><circle cx="64" cy="${ey + 9}" r="3.5" fill="#e8573f" opacity=".22"/>`;
  // age lines
  if (p.age) s += `<path d="M34 ${ey + 13} q2 2 1 4 M66 ${ey + 13} q-2 2 -1 4" ${o} stroke-width="1.2" fill="none" opacity=".6"/>`;
  if (p.age === 2) s += `<path d="M42 ${ey - 12} h16 M44 ${ey - 15} h12" stroke="${shade(p.skin, 0.7)}" stroke-width="1.2"/>`;
  // facial hair
  const my = ey + 12;
  if (p.beard === 'stubble') s += `<path d="M34 ${my - 2} C36 ${my + 14} 64 ${my + 14} 66 ${my - 2} C60 ${my + 6} 40 ${my + 6} 34 ${my - 2}Z" fill="${p.hairC}" opacity=".35"/>`;
  const mouthY = my + 5;
  const mouth = mood === 'happy' ? `<path d="M43 ${mouthY - 1} q7 7 14 0" fill="#7a2a1c" ${o}/>` : mood === 'worried' ? `<path d="M44 ${mouthY + 2} q6 -4 12 0" ${o} fill="none"/>` : mood === 'angry' ? `<path d="M44 ${mouthY + 1} h12" ${o}/>` : `<path d="M44 ${mouthY} q6 4 12 0" ${o} fill="none"/>`;
  s += mouth;
  const mc = p.mousC || INK;
  if (p.mous === 'big') s += `<path d="M36 ${my + 2} C40 ${my - 4} 48 ${my - 2} 50 ${my} C52 ${my - 2} 60 ${my - 4} 64 ${my + 2} C58 ${my + 1} 54 ${my + 3} 50 ${my + 2} C46 ${my + 3} 42 ${my + 1} 36 ${my + 2}Z" fill="${mc}" ${o}/>`;
  if (p.mous === 'full') s += `<path d="M40 ${my + 1} C44 ${my - 3} 56 ${my - 3} 60 ${my + 1} C56 ${my + 2} 44 ${my + 2} 40 ${my + 1}Z" fill="${mc}" ${o}/>`;
  if (p.mous === 'thin' || p.mous === 'pencil') s += `<path d="M42 ${my} q8 -3 16 0" stroke="${mc}" stroke-width="${p.mous === 'pencil' ? 1.6 : 2.6}" fill="none" stroke-linecap="round"/>`;
  if (p.mous === 'clip') s += `<path d="M44 ${my - 1} h12 v2.5 h-12Z" fill="${mc}"/>`;
  if (p.bindi) s += `<circle cx="50" cy="${ey - 10}" r="2" fill="#d62828"/>`;
  if (p.tilak) s += `<path d="M50 ${ey - 14} v7" stroke="#e8573f" stroke-width="2.4" stroke-linecap="round"/>`;
  if (p.grease) s += `<path d="M60 ${ey + 10} q3 1 5 -1" stroke="#3b3b3b" stroke-width="2" opacity=".5"/>`;
  return s;
}
function hats(p) {
  let s = '';
  if (p.topi) s += `<path d="M32 30 C34 20 66 20 68 30 L66 34 C56 30 44 30 34 34Z" fill="${p.topi}" ${O}/>`;
  if (p.cap) s += `<path d="M30 34 C30 18 70 18 70 34Z" fill="${p.cap}" ${O}/><path d="M48 32 C58 30 72 32 78 36 C70 38 58 38 48 36Z" fill="${shade(p.cap, 0.8)}" ${O}/>`;
  return s;
}
// A character token: circular, flat, outlined. mood: neutral | happy | worried | angry
let fcN = 0;
const PORT = new Set(['raghu','sushila','bunty','gudiya','mishra','gupta','kamla','chhotu','salim','aman','tiwari','ananya','pappu','postman','chintu','verma','prakash','meena']);
export function face(id, { size = 64, mood = 'neutral', ring = true, cls = '' } = {}) {
  if (typeof id === 'string' && PORT.has(id)) return `<img class="face face-img ${cls}" src="img/cast/${id}.webp" width="${size}" height="${size}" alt="${CAST[id] ? CAST[id].name : id}" draggable="false">`;
  const c = typeof id === 'object' ? { name: 'Customer', face: id } : CAST[id]; if (!c) return '';
  const p = c.face; const bg = typeof id === 'object' ? (p.bg || '#2f8f9d') : (BG[id] || '#f2a922');
  if (typeof id === 'object') id = 'g' + (++fcN);
  const kid = p.kid ? 'transform="translate(50 60) scale(.9) translate(-50 -60)"' : '';
  return `<svg class="face ${cls}" viewBox="0 0 100 100" width="${size}" height="${size}" role="img" aria-label="${c.name}">
    <defs><clipPath id="fc-${id}-${size}"><circle cx="50" cy="50" r="46"/></clipPath></defs>
    ${ring ? `<circle cx="50" cy="50" r="48" fill="${INK}"/><circle cx="50" cy="50" r="46" fill="${bg}"/><circle cx="50" cy="50" r="46" fill="url(#dots)" opacity=".18"/>` : ''}
    <g clip-path="url(#fc-${id}-${size})"><g ${kid}>${hairBack(p)}${body(p)}<rect x="44" y="62" width="12" height="10" fill="${p.skin}" ${o}/>${headShape(p)}${features(p, mood)}${hairFront(p)}${hats(p)}</g></g>
    ${ring ? `<circle cx="50" cy="50" r="46" fill="none" stroke="${INK}" stroke-width="3"/>` : ''}
  </svg>`;
}

// ---------------- the chai-cup pawn ----------------
export function pawn(style = 'cutting', size = 46) {
  const f = { kulhad: 'pawn_kulhad', steel: 'pawn_steel', china: 'pawn_china' }[style] || 'pawn_cutting';
  return `<img class="pawn-svg pawn-img" src="img/tiles/${f}.webp" width="${size}" height="${size}" alt="" draggable="false">`;
}

// ---------------- buildings for the board and scenes (local 0..100 x 0..80) ----------------
function bTapri(sign = SIGNS.red) {
  return `<rect x="10" y="14" width="80" height="58" fill="#f1c27d" ${O}/><path d="M10 14 h80 v6 h-80z" fill="#d9a35b" ${o}/>
  <path d="M22 72 V40 C22 28 78 28 78 40 V72Z" fill="#5a2f1a" ${O}/>
  <rect x="26" y="40" width="48" height="4" fill="#9b5a2e" ${o}/><rect x="30" y="34" width="6" height="6" fill="#e8573f" ${o}/><rect x="40" y="34" width="6" height="6" fill="#2f8f9d" ${o}/><rect x="50" y="34" width="6" height="6" fill="#f2a922" ${o}/><rect x="60" y="35" width="4" height="5" fill="#fff" fill-opacity=".7" ${o}/><rect x="66" y="35" width="4" height="5" fill="#fff" fill-opacity=".7" ${o}/>
  <path d="M38 50 h14 l-2 8 h-10z" fill="#c08040" ${o}/><path d="M52 52 q5 0 4 4" fill="none" ${o}/>
  <rect x="16" y="58" width="68" height="14" fill="#a8652f" ${O}/><path d="M16 63 h68" ${o}/>
  <rect x="18" y="2" width="64" height="12" rx="2" fill="${sign.bg}" ${O}/><text x="50" y="11" font-family="Yatra One, serif" font-size="8" fill="${sign.fg}" text-anchor="middle">LAKSHMI TEA</text>
  <g class="steam-b"><path d="M44 46 C41 40 47 38 44 32" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/><path d="M48 46 C45 40 51 38 48 32" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7"/></g>
  <rect x="88" y="62" width="22" height="5" rx="1" fill="#9b5a2e" ${o}/><path d="M91 67 v6 M107 67 v6" ${o}/>`;
}
function bBazaar() {
  const shop = (x, c1, c2) => `<rect x="${x}" y="24" width="30" height="48" fill="#f6dfb0" ${O}/><path d="M${x + 4} 72 V46 C${x + 4} 38 ${x + 26} 38 ${x + 26} 46 V72Z" fill="#7a4a2a" ${o}/>
    <path d="M${x - 2} 34 L${x + 32} 34 L${x + 29} 44 L${x + 1} 44Z" fill="${c1}" ${O}/><path d="M${x + 6} 34 l-1 10 M${x + 14} 34 v10 M${x + 22} 34 l1 10" stroke="${c2}" stroke-width="4"/>
    <circle cx="${x + 10}" cy="60" r="3" fill="#e8573f" ${o}/><circle cx="${x + 16}" cy="62" r="3" fill="#f2a922" ${o}/><circle cx="${x + 21}" cy="60" r="3" fill="#5a9e3a" ${o}/>`;
  return `${shop(4, '#f2a922', '#fff')}${shop(36, '#2f8f9d', '#fff')}${shop(68, '#e8573f', '#f2a922')}
  <path d="M4 24 L18 8 L32 24 M36 24 L50 6 L64 24 M68 24 L82 10 L96 24" fill="#d6336c" ${O}/>`;
}
function bStation() {
  return `<rect x="8" y="26" width="84" height="40" fill="#e8573f" ${O}/><path d="M8 26 h84 l-8 -12 h-68z" fill="#7a2a1c" ${O}/>
  <rect x="40" y="2" width="20" height="16" fill="#f6dfb0" ${O}/><circle cx="50" cy="10" r="5" fill="#fff" ${o}/><path d="M50 10 v-3 M50 10 h2" ${o}/>
  <path d="M16 66 V44 C16 38 26 38 26 44 V66Z M37 66 V44 C37 38 47 38 47 44 V66Z M58 66 V44 C58 38 68 38 68 44 V66Z" fill="#5a2f1a" ${o}/>
  <rect x="74" y="40" width="12" height="10" fill="#fff" ${o}/><path d="M0 72 h100 M0 77 h100" stroke="${INK}" stroke-width="2"/><path d="M6 72 v5 M18 72 v5 M30 72 v5 M42 72 v5 M54 72 v5 M66 72 v5 M78 72 v5 M90 72 v5" stroke="#7a4a2a" stroke-width="2.4"/>
  <text x="50" y="34" font-family="Yatra One, serif" font-size="7" fill="#fff3c4" text-anchor="middle">GULABGANJ JN.</text>`;
}
function bMaidan() {
  return `<ellipse cx="50" cy="52" rx="48" ry="24" fill="#7cc04f" ${O}/><ellipse cx="50" cy="52" rx="36" ry="16" fill="none" stroke="#fff" stroke-width="1.6" stroke-dasharray="3 3" opacity=".8"/>
  <rect x="44" y="40" width="12" height="24" fill="#e9d29a" ${o}/><path d="M47 40 v-5 M50 40 v-5 M53 40 v-5 M47 64 v5 M50 64 v5 M53 64 v5" stroke="${INK}" stroke-width="1.6"/>
  <path d="M70 34 L82 18 L94 34Z" fill="#f2a922" ${O}/><path d="M76 34 L82 18 L88 34" fill="#e8573f" ${o}/><path d="M82 18 v-8" ${o}/><path d="M82 10 l8 3 l-8 3z" fill="#d6336c" ${o}/>`;
}
function bCollege() {
  return `<rect x="6" y="28" width="88" height="44" fill="#f6efe0" ${O}/><path d="M2 28 L50 6 L98 28Z" fill="#7b4fa3" ${O}/><circle cx="50" cy="19" r="5" fill="#f2a922" ${o}/>
  <path d="M18 72 V34 M32 72 V34 M68 72 V34 M82 72 V34" stroke="${INK}" stroke-width="5"/><path d="M18 72 V34 M32 72 V34 M68 72 V34 M82 72 V34" stroke="#fff" stroke-width="2.4"/>
  <path d="M42 72 V54 C42 46 58 46 58 54 V72Z" fill="#2f8f9d" ${o}/><rect x="4" y="68" width="92" height="5" fill="#d9c7a3" ${o}/>`;
}
function bBasti() {
  const h = (x, y, w, hh, c) => `<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="${c}" ${O}/><rect x="${x + w / 2 - 4}" y="${y + hh - 12}" width="8" height="12" fill="#7a4a2a" ${o}/><rect x="${x + 4}" y="${y + 6}" width="7" height="7" fill="#2f8f9d" ${o}/>`;
  return `${h(4, 30, 30, 42, '#f6a6c1')}${h(36, 18, 32, 54, '#9fd0e0')}${h(70, 34, 26, 38, '#f2d070')}
  <rect x="50" y="8" width="12" height="10" rx="2" fill="#3b3b3b" ${o}/><path d="M6 26 h28 M38 14 h28" ${o}/>
  <path d="M70 30 q12 6 26 0" ${o} fill="none"/><rect x="74" y="31" width="5" height="7" fill="#e8573f" ${o}/><rect x="84" y="32" width="5" height="7" fill="#f2a922" ${o}/>`;
}
const BUILD = { nukkad: bTapri, bazaar: bBazaar, station: bStation, maidan: bMaidan, college: bCollege, basti: bBasti };
export function building(loc, opts) { return (BUILD[loc] || bBasti)(opts); }

function tree(x, y, s = 1) { return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-3" y="-2" width="6" height="14" fill="#7a4a2a" ${o}/><circle cx="0" cy="-10" r="12" fill="#5a9e3a" ${O}/><circle cx="-7" cy="-6" r="7" fill="#6fb24a" ${o}/><circle cx="6" cy="-14" r="6" fill="#4b8a2f" ${o}/></g>`; }
function cow(x, y) { return `<g class="cow" transform="translate(${x} ${y})"><ellipse cx="0" cy="0" rx="11" ry="6" fill="#fff" ${o}/><circle cx="-4" cy="-1" r="2.5" fill="${INK}" opacity=".7"/><ellipse cx="12" cy="-3" rx="4.5" ry="3.5" fill="#fff" ${o}/><path d="M10 -6 l-2 -3 M14 -6 l2 -3" ${o}/><path d="M-7 5 v5 M-2 5 v5 M3 5 v5 M7 5 v5" ${o}/></g>`; }
function rickshaw() { return `<g><circle cx="-8" cy="6" r="5" fill="#fff" ${o}/><circle cx="8" cy="6" r="5" fill="#fff" ${o}/><path d="M-10 -10 h14 l4 10 h-20z" fill="#2f8f9d" ${o}/><path d="M-12 -10 C-12 -18 6 -18 6 -10" fill="#f2a922" ${o}/><circle cx="12" cy="-6" r="3" fill="#c98b5e" ${o}/></g>`; }

// ---------------- the board ----------------
function loopPath() {
  // smooth closed curve through the six places (Catmull-Rom to Bezier)
  const pts = LOOP.map((k) => [LOCATIONS[k].x, LOCATIONS[k].y + 8]);
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < pts.length; i++) {
    const p0 = pts[(i - 1 + pts.length) % pts.length], p1 = pts[i], p2 = pts[(i + 1) % pts.length], p3 = pts[(i + 2) % pts.length];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0]} ${p2[1]}`;
  }
  return d + 'Z';
}
export const LOOP_D = loopPath();

export function board({ markers = {}, locked = [], here = 'nukkad', weather = 'dhoop', sign = 'red', flood = false, time = 'day', pawnAt = null } = {}) {
  const W = 400, H = 520;
  const tiles = Object.entries(LOCATIONS).map(([k, L]) => {
    const isLocked = locked.includes(k);
    const m = markers[k];
    return `<g class="loc ${isLocked ? 'locked' : ''} ${here === k ? 'here' : ''}" data-loc="${k}" transform="translate(${L.x} ${L.y})" tabindex="0" role="button" aria-label="${L.name}${m ? ', ' + m.count + ' story' : ''}">
      <rect class="hit" x="-50" y="-58" width="100" height="90" rx="20" fill="#000" fill-opacity="0"/>
      <ellipse class="loc-glow" cx="0" cy="8" rx="50" ry="18" fill="${L.color}" opacity=".0"/>
      <ellipse cx="0" cy="10" rx="44" ry="13" fill="${INK}" opacity=".18"/>
      <g transform="translate(-34 -46) scale(.68)">${building(k, SIGNS[sign] || SIGNS.red)}</g>
      <g transform="translate(0 20)"><rect x="-44" y="-9" width="88" height="18" rx="9" fill="${L.color}" stroke="${INK}" stroke-width="2.4"/><text x="0" y="4.5" text-anchor="middle" class="loc-label">${L.name}</text></g>
      ${isLocked ? `<g transform="translate(0 -18)"><circle r="14" fill="#fff4dc" stroke="${INK}" stroke-width="2.4"/><rect x="-6" y="-3" width="12" height="10" rx="2" fill="${INK}"/><path d="M-4 -3 v-4 a4 4 0 0 1 8 0 v4" fill="none" stroke="${INK}" stroke-width="2.4"/></g>` : ''}
      ${m && !isLocked ? `<g class="marker ${m.main ? 'main' : ''}" transform="translate(${m.side || 26} -50)">
          <path d="M0 22 L-6 12 h12z" fill="${INK}"/><circle r="17" fill="${m.main ? '#f2a922' : '#fff4dc'}" stroke="${INK}" stroke-width="2.6"/>
          <g transform="translate(-14 -14)">${m.who ? face(m.who, { size: 28, ring: false }) : ''}</g>
          ${m.main ? `<g transform="translate(13 -13)"><circle r="8" fill="#e8573f" stroke="${INK}" stroke-width="2"/><text y="4" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">!</text></g>` : m.count > 1 ? `<g transform="translate(13 -13)"><circle r="8" fill="#2f8f9d" stroke="${INK}" stroke-width="2"/><text y="4" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">${m.count}</text></g>` : ''}
        </g>` : ''}
    </g>`;
  }).join('');
  const rain = weather === 'baarish' || weather === 'toofan';
  return `<svg class="board-svg ${time}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" role="group" aria-label="Gulabganj board">
  <defs>
    <pattern id="dots" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="1.3" fill="#fff"/></pattern>
    <pattern id="grass" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M4 18 l2 -5 l2 5 M14 8 l2 -5 l2 5" stroke="#5a9e3a" stroke-width="1.4" fill="none" opacity=".45"/></pattern>
    <pattern id="border" width="24" height="24" patternUnits="userSpaceOnUse"><rect width="24" height="24" fill="#d6336c"/><path d="M12 3 L21 12 L12 21 L3 12Z" fill="#f2a922" stroke="${INK}" stroke-width="1.4"/><circle cx="12" cy="12" r="3" fill="#2f8f9d" stroke="${INK}" stroke-width="1.2"/></pattern>
    <filter id="softsh" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="0" dy="3" stdDeviation="0" flood-color="${INK}" flood-opacity=".35"/></filter>
  </defs>
  <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="22" fill="url(#border)" stroke="${INK}" stroke-width="4"/>
  <rect x="16" y="16" width="${W - 32}" height="${H - 32}" rx="14" fill="#f6dfb0" stroke="${INK}" stroke-width="3"/>
  <rect x="16" y="16" width="${W - 32}" height="${H - 32}" rx="14" fill="url(#grass)"/>
  <!-- fields and pond -->
  <path d="M20 250 C60 236 70 262 40 286 C28 296 20 290 20 280Z" fill="#a9d36e" ${o} opacity=".8"/>
  <ellipse cx="350" cy="262" rx="26" ry="14" fill="#8fd3e8" ${O}/><path d="M338 262 q6 -4 12 0 M352 266 q6 -4 12 0" stroke="#fff" stroke-width="1.6" fill="none"/>
  ${flood ? `<path class="flood" d="M18 300 C60 290 90 330 140 320 C150 360 120 400 60 410 C40 412 20 400 18 390Z" fill="#6cb6d1" opacity=".75" ${o}/>` : ''}
  <!-- the road loop and its spaces -->
  <path d="${LOOP_D}" pointer-events="none" fill="none" stroke="${INK}" stroke-width="26" stroke-linejoin="round" opacity=".9"/>
  <path id="road" d="${LOOP_D}" fill="none" stroke="#e9c48a" stroke-width="21" stroke-linejoin="round"/>
  <g class="spaces"></g>
  <!-- centre: the banyan and the board title -->
  <g transform="translate(200 262)">
    <ellipse cx="0" cy="26" rx="58" ry="14" fill="#c99a5b" ${O}/><rect x="-8" y="-4" width="16" height="30" fill="#7a4a2a" ${O}/>
    <path d="M-6 6 C-14 14 -16 22 -20 26 M6 6 C14 14 16 22 20 26" ${o} fill="none"/>
    <circle cx="0" cy="-24" r="32" fill="#4b8a2f" ${O}/><circle cx="-26" cy="-12" r="18" fill="#5a9e3a" ${O}/><circle cx="26" cy="-12" r="18" fill="#5a9e3a" ${O}/><circle cx="-10" cy="-36" r="14" fill="#6fb24a" ${o}/><circle cx="14" cy="-40" r="12" fill="#6fb24a" ${o}/>
    <circle cx="-14" cy="-20" r="2.6" fill="#e8573f"/><circle cx="12" cy="-28" r="2.6" fill="#e8573f"/><circle cx="22" cy="-8" r="2.6" fill="#e8573f"/>
    <g transform="translate(0 52)"><path d="M-74 -14 h148 l-8 14 l8 14 h-148 l8 -14z" fill="#e8573f" stroke="${INK}" stroke-width="3"/><text y="7" text-anchor="middle" class="board-title">GULABGANJ</text></g>
  </g>
  ${tree(44, 120, 0.9)}${tree(350, 100, 0.8)}${tree(140, 150, 0.7)}${tree(270, 420, 0.8)}${tree(130, 470, 0.7)}${tree(356, 440, 0.8)}${tree(36, 470, 0.7)}${tree(250, 140, 0.6)}
  ${cow(150, 390)}
  <g class="bird b1"><path d="M0 0 q5 -5 10 0 q5 -5 10 0" fill="none" stroke="${INK}" stroke-width="2"/></g>
  <g class="bird b2"><path d="M0 0 q4 -4 8 0 q4 -4 8 0" fill="none" stroke="${INK}" stroke-width="2"/></g>
  <g class="kite"><path d="M0 -10 L8 0 L0 10 L-8 0Z" fill="#d6336c" stroke="${INK}" stroke-width="1.8"/><path d="M0 10 q6 14 -4 26 q-8 12 4 24" fill="none" stroke="${INK}" stroke-width="1" opacity=".6"/></g>
  <g class="rick"><g class="rick-in">${rickshaw()}</g></g>
  <g class="train"><rect x="0" y="0" width="34" height="14" rx="3" fill="#2f8f9d" stroke="${INK}" stroke-width="2"/><rect x="36" y="0" width="34" height="14" rx="3" fill="#2f8f9d" stroke="${INK}" stroke-width="2"/><rect x="72" y="-3" width="26" height="17" rx="4" fill="#e8573f" stroke="${INK}" stroke-width="2"/><rect x="4" y="3" width="6" height="5" fill="#fff4dc"/><rect x="14" y="3" width="6" height="5" fill="#fff4dc"/><rect x="24" y="3" width="6" height="5" fill="#fff4dc"/><rect x="40" y="3" width="6" height="5" fill="#fff4dc"/><rect x="50" y="3" width="6" height="5" fill="#fff4dc"/><rect x="60" y="3" width="6" height="5" fill="#fff4dc"/></g>
  <g class="tiles">${tiles}</g>
  <g class="pawn-layer">${pawnAt ? `<g class="pawn-static" transform="translate(${pawnAt.x} ${pawnAt.y})"><g class="pawn-in">${pawn(pawnAt.style || 'cutting', 30).replace('<svg class="pawn-svg"', '<svg class="pawn-svg" x="-15" y="-36" width="30" height="37"')}</g></g>` : ''}</g>
  <g class="cloud c1"><ellipse cx="0" cy="0" rx="22" ry="9" fill="#fff" ${o}/><ellipse cx="-12" cy="-5" rx="11" ry="8" fill="#fff"/><ellipse cx="10" cy="-6" rx="12" ry="9" fill="#fff"/></g>
  <g class="cloud c2"><ellipse cx="0" cy="0" rx="18" ry="7" fill="#fff" ${o}/><ellipse cx="-8" cy="-4" rx="9" ry="7" fill="#fff"/><ellipse cx="8" cy="-5" rx="10" ry="7" fill="#fff"/></g>
  ${rain ? `<rect class="rain-veil" x="16" y="16" width="${W - 32}" height="${H - 32}" rx="14" fill="#46607a" opacity="${weather === 'toofan' ? '.28' : '.16'}"/><g class="rain">${Array.from({ length: 46 }, (_, i) => `<path d="M${(i * 37) % 380 + 10} ${(i * 53) % 480 + 10} l-5 12" stroke="#cfe8f5" stroke-width="1.8" stroke-linecap="round"/>`).join('')}</g>` : ''}
  <rect class="dusk-veil" x="16" y="16" width="${W - 32}" height="${H - 32}" rx="14" fill="#3a1a4a" opacity="0" pointer-events="none"/>
  </svg>`;
}

// ---------------- scenes ----------------
const SKY = { dhoop: ['#8fd3e8', '#d8f1f7'], thand: ['#a9d8e6', '#eaf6f8'], garmi: ['#f7c86a', '#fde9b4'], baadal: ['#a3b6c4', '#dfe7ec'], baarish: ['#7d93a6', '#c3d0da'], toofan: ['#55687a', '#93a4b2'] };
export function locScene(loc, { weather = 'dhoop' } = {}) {
  const rain = weather === 'baarish' || weather === 'toofan';
  return `<div class="scene img-scene ${weather}" aria-hidden="true"><img class="sc-img" src="img/scenes/${loc}.webp" alt="" draggable="false">${wx(weather)}${rain ? '' : ''}</div>`;
}
const wx = (w) => (w === 'baarish' || w === 'toofan' ? '<i class="wx rain"></i>' : w === 'baadal' ? '<i class="wx cloudy"></i>' : w === 'garmi' ? '<i class="wx hot"></i>' : '');

// Lakshmi Tea Stall: the painted shopfront, with a live signboard and steam.
export function tapriScene({ upgrades = [], weather = 'dhoop', sign = 'red', time = 'day' } = {}) {
  const S = SIGNS[sign] || SIGNS.red;
  const ups = upgrades.map((u) => UPGRADES[u]).filter(Boolean);
  return `<div class="scene img-scene tapri-scene ${time} ${weather}" role="img" aria-label="Lakshmi Tea Stall"><img class="sc-img" src="img/scenes/nukkad.webp" alt="" draggable="false">
    <div class="sign-over" style="--sbg:${sign === 'red' ? 'transparent' : S.bg};--sfg:${S.fg}"><span>Lakshmi</span><span>Tea Stall</span></div>
    <i class="steam s1"></i><i class="steam s2"></i><i class="steam s3"></i>${wx(weather)}${time === 'dusk' ? '<i class="wx dusk"></i>' : ''}
    ${ups.length ? `<div class="ups">${ups.map((u) => `<span title="${u.name}">${icon(u.icon, 24)}</span>`).join('')}</div>` : ''}</div>`;
}

// ---------------- item and UI icons ----------------
const glass = (fill, extra = '') => `<path d="M10 8 L30 8 L27 34 C26 36 14 36 13 34Z" fill="#fff" fill-opacity=".6" ${o}/><path d="M11.6 16 L28.4 16 L26.8 33 C25.6 34.6 14.4 34.6 13.2 33Z" fill="${fill}"/><path d="M10 8 L30 8 L27 34 C26 36 14 36 13 34Z" fill="none" ${o}/><path d="M14 10 L15.4 30" stroke="#fff" stroke-width="2" opacity=".85"/>${extra}`;
const IC = {
  cutting: glass('#c98a4a'),
  kadak: glass('#7a4422'),
  masala: glass('#b06a36', `<circle cx="17" cy="21" r="1.4" fill="#5a2a12"/><circle cx="23" cy="26" r="1.4" fill="#5a2a12"/><path d="M26 3 l3 4 M30 4 l-1 4" stroke="#5a9e3a" stroke-width="2" stroke-linecap="round"/>`),
  adrak: glass('#c08a4e', `<path d="M24 2 C30 2 34 6 31 9 C28 11 24 8 22 10 C20 7 21 3 24 2Z" fill="#e6c27a" ${o}/>`),
  kulhad: `<path d="M8 10 L32 10 L28 34 C27 37 13 37 12 34Z" fill="#c8642e" ${o}/><ellipse cx="20" cy="10" rx="12" ry="3.4" fill="#8a4a24" ${o}/><path d="M10 15 h20" stroke="#8e3f17" stroke-width="1.6"/>`,
  bunmaska: `<ellipse cx="20" cy="26" rx="15" ry="8" fill="#e0a052" ${o}/><path d="M6 22 C6 10 34 10 34 22Z" fill="#f0be6a" ${o}/><path d="M8 22 h24" stroke="#fff4c4" stroke-width="3.4"/><circle cx="16" cy="15" r="1" fill="#fff"/><circle cx="24" cy="14" r="1" fill="#fff"/>`,
  toast: `<path d="M8 32 V14 C8 6 32 6 32 14 V32Z" fill="#e3a24a" ${o}/><path d="M12 30 V15 C12 10 28 10 28 15 V30Z" fill="#f6d28a"/><path d="M14 18 l10 8 M18 16 l8 6" stroke="#f2c14e" stroke-width="3"/>`,
  malaitoast: `<path d="M8 32 V14 C8 6 32 6 32 14 V32Z" fill="#e3a24a" ${o}/><path d="M11 22 C14 16 26 16 29 22 C26 26 14 26 11 22Z" fill="#fff8e6" ${o}/><circle cx="20" cy="20" r="1.6" fill="#f2a922"/>`,
  omelette: `<ellipse cx="20" cy="24" rx="16" ry="10" fill="#f7d046" ${o}/><circle cx="14" cy="22" r="1.6" fill="#5a9e3a"/><circle cx="24" cy="26" r="1.6" fill="#e8573f"/><circle cx="22" cy="19" r="1.4" fill="#5a9e3a"/><path d="M4 30 h32" ${o}/>`,
  anda: `<ellipse cx="20" cy="22" rx="11" ry="14" fill="#fff8ec" ${o}/><circle cx="20" cy="24" r="6" fill="#f2a922" ${o}/>`,
  samosa: `<path d="M20 6 L35 32 L5 32Z" fill="#e3a24a" ${o}/><path d="M20 6 L22 32" stroke="#c07a2a" stroke-width="2"/><circle cx="14" cy="26" r="1" fill="#a85a1a"/><circle cx="27" cy="25" r="1" fill="#a85a1a"/>`,
  khari: `<rect x="6" y="14" width="28" height="12" rx="4" fill="#f0c87a" ${o}/><path d="M10 18 c3 3 6 -3 9 0 c3 3 6 -3 9 0" stroke="#d29a42" stroke-width="1.6" fill="none"/>`,
  kachori: `<ellipse cx="20" cy="22" rx="15" ry="11" fill="#d98e3a" ${o}/><ellipse cx="20" cy="20" rx="8" ry="4" fill="#e8a75a"/><circle cx="16" cy="25" r="1" fill="#8a4a14"/><circle cx="25" cy="24" r="1" fill="#8a4a14"/>`,
  pakoda: `<path d="M6 26 C4 16 14 14 16 18 C18 10 28 12 26 18 C34 16 36 26 30 30 C24 34 12 34 6 26Z" fill="#c98a2e" ${o}/><circle cx="14" cy="24" r="1.4" fill="#5a9e3a"/><circle cx="24" cy="22" r="1.4" fill="#7a4a14"/>`,
  doodh: `<path d="M12 8 h16 v4 l4 6 v16 a2 2 0 0 1 -2 2 h-20 a2 2 0 0 1 -2 -2 v-16 l4 -6z" fill="#e9f1f4" ${o}/><rect x="12" y="20" width="16" height="8" fill="#2f8f9d"/><path d="M12 8 h16" ${o}/>`,
  patti: `<rect x="8" y="8" width="24" height="26" rx="2" fill="#5a9e3a" ${o}/><path d="M20 12 C14 16 14 24 20 28 C26 24 26 16 20 12Z" fill="#a9d36e" ${o}/>`,
  cheeni: `<path d="M8 14 C8 8 32 8 32 14 L30 34 h-20z" fill="#fff8ec" ${o}/><path d="M12 20 h16" stroke="#e8573f" stroke-width="3"/><circle cx="16" cy="27" r="1.2" fill="#ccc"/><circle cx="22" cy="29" r="1.2" fill="#ccc"/>`,
  masalaS: `<circle cx="20" cy="22" r="13" fill="#e8573f" ${o}/><circle cx="15" cy="19" r="2.4" fill="#7a2a1c"/><circle cx="24" cy="18" r="2" fill="#f2a922"/><circle cx="21" cy="27" r="2.4" fill="#5a2a12"/><path d="M12 10 l6 4 M28 8 l-4 6" stroke="#5a9e3a" stroke-width="2.4" stroke-linecap="round"/>`,
  adrakS: `<path d="M8 22 C6 14 16 12 18 16 C20 8 30 8 30 16 C36 18 34 28 28 28 C24 34 12 32 8 22Z" fill="#e6c27a" ${o}/><path d="M16 22 h8" ${o}/>`,
  pav: `<rect x="5" y="16" width="14" height="16" rx="6" fill="#e3a24a" ${o}/><rect x="13" y="12" width="14" height="20" rx="6" fill="#f0be6a" ${o}/><rect x="21" y="16" width="14" height="16" rx="6" fill="#e3a24a" ${o}/>`,
  makkhan: `<path d="M6 24 L20 16 L34 24 L20 32Z" fill="#fff1a8" ${o}/><path d="M6 24 v4 l14 8 v-4 M34 24 v4 l-14 8" fill="#f2d070" ${o}/>`,
  malaiS: `<path d="M6 18 h28 l-4 14 h-20z" fill="#e9f1f4" ${o}/><path d="M8 18 C12 12 28 12 32 18Z" fill="#fff8e6" ${o}/>`,
  andaS: `<rect x="4" y="20" width="32" height="12" rx="2" fill="#c9a26a" ${o}/><ellipse cx="12" cy="18" rx="5" ry="6" fill="#fff8ec" ${o}/><ellipse cx="20" cy="17" rx="5" ry="6" fill="#fff8ec" ${o}/><ellipse cx="28" cy="18" rx="5" ry="6" fill="#fff8ec" ${o}/>`,
  besan: `<path d="M10 12 C10 6 30 6 30 12 L32 34 h-24z" fill="#f2d070" ${o}/><path d="M12 12 C16 16 24 16 28 12" ${o} fill="none"/><path d="M28 18 C34 18 36 26 30 28" fill="#f7a23b" ${o}/>`,
  coin: `<circle cx="20" cy="20" r="14" fill="#f7d046" ${o}/><circle cx="20" cy="20" r="10" fill="none" stroke="#c8962e" stroke-width="2"/><text x="20" y="25" text-anchor="middle" font-size="14" font-weight="800" fill="#8a5a14">₹</text>`,
  heart: `<path d="M20 34 C6 24 4 16 8 11 C12 6 18 8 20 13 C22 8 28 6 32 11 C36 16 34 24 20 34Z" fill="#e8573f" ${o}/>`,
  star: `<path d="M20 4 L24.5 14.5 L36 15.5 L27 23 L30 34 L20 28 L10 34 L13 23 L4 15.5 L15.5 14.5Z" fill="#f2a922" ${o}/>`,
  kettle: `<path d="M8 32 C4 14 34 14 30 32Z" fill="#c8862e" ${o}/><path d="M30 24 C36 20 38 16 40 14" fill="none" stroke="${INK}" stroke-width="3"/><rect x="15" y="12" width="10" height="5" rx="2" fill="#a86a1e" ${o}/>`,
  sign: `<rect x="4" y="8" width="32" height="16" rx="2" fill="#e8573f" ${o}/><path d="M10 24 v10 M30 24 v10" ${o}/><path d="M9 16 h22" stroke="#fff4c4" stroke-width="2.4"/>`,
  hands: `<path d="M6 26 C10 16 18 14 20 20 C22 14 30 16 34 26 C28 32 12 32 6 26Z" fill="#c98b5e" ${o}/><path d="M20 20 v10" ${o}/>`,
  rise: `<path d="M4 32 L14 22 L22 26 L36 10" fill="none" stroke="#5a9e3a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M28 10 h8 v8" fill="none" stroke="#5a9e3a" stroke-width="4" stroke-linecap="round"/>`,
  bench: `<rect x="4" y="16" width="32" height="7" rx="2" fill="#9b5a2e" ${o}/><path d="M8 23 v10 M32 23 v10" stroke="${INK}" stroke-width="3.4"/><circle cx="14" cy="10" r="4" fill="#c98b5e" ${o}/><circle cx="26" cy="10" r="4" fill="#a8693f" ${o}/>`,
  diary: `<rect x="8" y="5" width="24" height="30" rx="2" fill="#7b4fa3" ${o}/><path d="M12 5 v30" ${o}/><rect x="16" y="11" width="12" height="6" rx="1" fill="#fff4dc" ${o}/>`,
  map: `<path d="M4 10 L14 6 L26 10 L36 6 V30 L26 34 L14 30 L4 34Z" fill="#a9d36e" ${o}/><path d="M14 6 V30 M26 10 V34" ${o}/><circle cx="20" cy="18" r="3" fill="#e8573f" ${o}/>`,
  tapri: `<rect x="6" y="12" width="28" height="22" fill="#f1c27d" ${o}/><path d="M12 34 V22 C12 16 28 16 28 22 V34Z" fill="#5a2f1a" ${o}/><rect x="8" y="6" width="24" height="7" rx="1" fill="#e8573f" ${o}/>`,
  clock: `<circle cx="20" cy="20" r="14" fill="#fff4dc" ${o}/><path d="M20 12 V20 L26 24" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`,
  lock: `<rect x="10" y="18" width="20" height="16" rx="3" fill="${INK}"/><path d="M14 18 v-5 a6 6 0 0 1 12 0 v5" fill="none" stroke="${INK}" stroke-width="3"/>`,
  sun: `<circle cx="20" cy="20" r="8" fill="#f7d046" ${o}/>${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<path d="M20 20 m${(Math.cos(a * Math.PI / 180) * 11).toFixed(1)} ${(Math.sin(a * Math.PI / 180) * 11).toFixed(1)} l${(Math.cos(a * Math.PI / 180) * 4).toFixed(1)} ${(Math.sin(a * Math.PI / 180) * 4).toFixed(1)}" stroke="#f2a922" stroke-width="2.6" stroke-linecap="round"/>`).join('')}`,
  cloudI: `<ellipse cx="20" cy="24" rx="15" ry="8" fill="#fff" ${o}/><ellipse cx="14" cy="20" rx="7" ry="6" fill="#fff"/><ellipse cx="24" cy="18" rx="8" ry="7" fill="#fff"/>`,
  rainI: `<ellipse cx="20" cy="16" rx="14" ry="7" fill="#c9d6e0" ${o}/><path d="M12 26 l-2 6 M20 26 l-2 6 M28 26 l-2 6" stroke="#2f8f9d" stroke-width="2.4" stroke-linecap="round"/>`,
  wind: `<path d="M4 16 h22 a5 5 0 1 0 -5 -5 M4 24 h28 a5 5 0 1 1 -5 5" fill="none" stroke="#2f8f9d" stroke-width="3" stroke-linecap="round"/>`,
  stove: `<rect x="4" y="18" width="32" height="12" rx="3" fill="#5b6670" ${o}/><path d="M12 18 q3 -8 6 0 M22 18 q3 -8 6 0" fill="#f7a23b" stroke="#e8573f" stroke-width="1.4"/>`,
  tins: `<rect x="6" y="12" width="12" height="20" rx="2" fill="#2f8f9d" ${o}/><rect x="22" y="14" width="12" height="18" rx="2" fill="#e8573f" ${o}/>`,
  counter: `<rect x="4" y="14" width="32" height="18" fill="#b8743a" ${o}/><path d="M4 20 h32" ${o}/>`,
  warmer: `<rect x="4" y="14" width="32" height="18" rx="3" fill="#fff" fill-opacity=".5" ${o}/><path d="M9 28 l5 -8 l5 8z M21 28 l5 -8 l5 8z" fill="#e3a24a" ${o}/>`,
  awning: `<path d="M4 12 h32 l4 10 h-40z" fill="#f2a922" ${o}/><path d="M10 12 l-2 10 M20 12 v10 M30 12 l2 10" stroke="#e8573f" stroke-width="4"/>`,
  surface: `<rect x="4" y="20" width="32" height="10" rx="2" fill="#5b6670" ${o}/><ellipse cx="20" cy="18" rx="12" ry="3" fill="#3b3b3b" ${o}/>`,
  fridge: `<rect x="10" y="4" width="20" height="32" rx="3" fill="#e9f1f4" ${o}/><path d="M10 15 h20 M26 8 v4 M26 19 v6" ${o}/>`,
  news: `<rect x="5" y="7" width="30" height="26" rx="2" fill="#fff8ec" ${o}/><path d="M9 12 h22 M9 17 h14 M9 21 h22 M9 25 h22 M9 29 h14" stroke="${INK}" stroke-width="1.6"/>`,
  ledger: `<rect x="6" y="6" width="28" height="28" rx="2" fill="#c8372d" ${o}/><rect x="10" y="10" width="20" height="20" fill="#fff4dc" ${o}/><path d="M13 15 h14 M13 20 h14 M13 25 h10" stroke="${INK}" stroke-width="1.4"/>`,
  people: `<circle cx="14" cy="14" r="5" fill="#c98b5e" ${o}/><circle cx="27" cy="14" r="5" fill="#a8693f" ${o}/><path d="M5 32 C6 22 22 22 23 32Z" fill="#2f8f9d" ${o}/><path d="M18 32 C19 22 35 22 36 32Z" fill="#e8573f" ${o}/>`,
  sound: `<path d="M6 16 h6 l8 -7 v22 l-8 -7 h-6z" fill="#f2a922" ${o}/><path d="M25 14 q4 6 0 12 M29 10 q8 10 0 20" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>`,
  mute: `<path d="M6 16 h6 l8 -7 v22 l-8 -7 h-6z" fill="#cfc4ae" ${o}/><path d="M26 15 l9 10 M35 15 l-9 10" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`,
  gear: `<circle cx="20" cy="20" r="7" fill="#fff4dc" ${o}/><path d="M20 4 v6 M20 30 v6 M4 20 h6 M30 20 h6 M8.7 8.7 l4.2 4.2 M27.1 27.1 l4.2 4.2 M8.7 31.3 l4.2 -4.2 M27.1 12.9 l4.2 -4.2" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`,
};
const IMG_IC = new Set(['cutting','kadak','masala','adrak','kulhad','bunmaska','toast','malaitoast','omelette','anda','samosa','khari','kachori','pakoda','doodh','patti','cheeni','pav','makkhan','besan','coin','heart','star','kettle','sign','hands','rise','bench','diary','map','tapri','clock','lock','sun','wind','cloudI','rainI','stove','tins','counter','warmer','awning','surface','fridge','news','ledger','people','gear']);
export function icon(name, size = 28, cls = '') { if (IMG_IC.has(name)) return `<img class="ic ic-img ${cls}" src="img/icons/${name}.webp" width="${size}" height="${size}" alt="" draggable="false">`; const b = IC[name]; if (!b) return ''; return `<svg class="ic ${cls}" viewBox="0 0 40 40" width="${size}" height="${size}" aria-hidden="true">${b}</svg>`; }
export const WEATHER_IC = { dhoop: 'sun', thand: 'wind', garmi: 'sun', baadal: 'cloudI', baarish: 'rainI', toofan: 'rainI' };

// Small khabar illustrations
export function khabarArt(key) {
  const fb = { notice: 'bazaar', plaza: 'bazaar', crowd: 'nukkad', meeting: 'maidan', cricket: 'maidan', milk: 'bazaar', wedding: 'basti', rival: 'nukkad', rain: 'station', flood: 'basti', sun: 'maidan', press: 'college' }[key] || 'bazaar';
  return `<div class="scene img-scene khabar" aria-hidden="true"><img class="sc-img" src="img/khabar/${key}.webp" onerror="this.onerror=null;this.src='img/scenes/${fb}.webp'" alt="" draggable="false"></div>`;
}

// Everyday customers: faces built from a seeded random source so the same rush looks the same on replay.
const SKINS = ['#e0a97e', '#d39a6a', '#c98b5e', '#b97a4f', '#a8693f', '#8f5531', '#c4875a'];
const HAIRC = ['#1c120c', '#2a1a12', '#3b2a1c', '#5b5048', '#9a958e'];
const SHIRTS = ['#e8573f', '#2f8f9d', '#f2a922', '#7b4fa3', '#5a9e3a', '#d6336c', '#3d6fb6', '#8a9aa8', '#f6f1e6'];
export function randomFace(r, seg = 'regular') {
  const pk = (a) => a[Math.floor(r() * a.length)];
  const fem = r() < 0.42;
  const old = seg === 'elder';
  return {
    skin: pk(SKINS), shape: pk(['oval', 'round', 'long', 'square', 'heart']), bg: pk(['#f2a922', '#e8573f', '#2f8f9d', '#5a9e3a', '#7b4fa3', '#d6336c']),
    hair: fem ? pk(['bun', 'plait', 'bob']) : old ? pk(['bald', 'receding', 'side']) : pk(['short', 'wavy', 'side', 'messy', 'spiky', 'oiled']),
    hairC: old ? '#d9d4cc' : pk(HAIRC), shirt: pk(SHIRTS),
    collar: fem ? pk(['saree', 'kurti']) : pk(['shirt', 'tee', 'kurta', 'vest']), pallu: pk(SHIRTS),
    mous: !fem && r() < 0.5 ? pk(['full', 'thin', 'clip']) : null, mousC: old ? '#d9d4cc' : '#1c120c',
    glasses: r() < 0.22, bindi: fem && r() < 0.6, ear: fem, age: old ? 2 : 0, kid: seg === 'student' && r() < 0.2,
    cap: seg === 'commuter' && r() < 0.25 ? pk(['#2f6db0', '#8a6a2a']) : false, topi: old && r() < 0.3 ? '#f6f1e6' : false,
  };
}
