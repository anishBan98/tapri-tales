// Tapri Tales: shared world content. Numbers live here so balancing never touches code.
// Prices are 2001 small-town rupees.

export const MENU = {
  cutting: { name: 'Cutting Chai', cat: 'chai', price: 2, uses: { doodh: 1, patti: 1, cheeni: 1 }, icon: 'cutting' },
  kadak:   { name: 'Kadak Chai',   cat: 'chai', price: 3, uses: { doodh: 1, patti: 2, cheeni: 1 }, icon: 'kadak' },
  masala:  { name: 'Masala Chai',  cat: 'chai', price: 3, uses: { doodh: 1, patti: 1, cheeni: 1, masala: 1 }, icon: 'masala' },
  adrak:   { name: 'Adrak Chai',   cat: 'chai', price: 3, uses: { doodh: 1, patti: 1, cheeni: 1, adrak: 1 }, icon: 'adrak' },
  bunmaska:{ name: 'Bun Maska',    cat: 'nashta', price: 5, uses: { pav: 1, makkhan: 1 }, icon: 'bunmaska', cook: 2.2 },
  toast:   { name: 'Butter Toast', cat: 'nashta', price: 6, uses: { pav: 1, makkhan: 1 }, icon: 'toast', cook: 2.8 },
  malai:   { name: 'Malai Toast',  cat: 'nashta', price: 8, uses: { pav: 1, malai: 1 }, icon: 'malaitoast', cook: 2.8 },
  omelette:{ name: 'Omelette Pav', cat: 'nashta', price: 10, uses: { anda: 2, pav: 1 }, icon: 'omelette', cook: 3.4 },
  anda:    { name: 'Anda Garam',   cat: 'nashta', price: 4, uses: { anda: 1 }, icon: 'anda' },
  samosa:  { name: 'Samosa',       cat: 'nashta', price: 4, uses: { samosa: 1 }, icon: 'samosa' },
  khari:   { name: 'Khari',        cat: 'nashta', price: 2, uses: { khari: 1 }, icon: 'khari' },
  kachori: { name: 'Khasta Kachori', cat: 'nashta', price: 5, uses: { kachori: 1 }, icon: 'kachori' },
  // specials, unlocked by campaigns or Yaadein
  pakoda:  { name: 'Baarish Pakode', cat: 'nashta', price: 6, uses: { besan: 1 }, icon: 'pakoda', cook: 2.6, special: true },
  kulhad:  { name: 'Kulhad Chai',  cat: 'chai', price: 5, uses: { doodh: 1, patti: 1, cheeni: 1, masala: 1 }, icon: 'kulhad', special: true },
};
export const CHAIS = ['cutting', 'kadak', 'masala', 'adrak', 'kulhad'];
export const STARTER_MENU = ['cutting', 'kadak', 'masala', 'adrak', 'bunmaska', 'toast', 'samosa', 'khari'];

// Stock: bought in packs. life = days before it spoils (fridge adds a day to doodh, malai, makkhan).
export const STOCK = {
  doodh:   { name: 'Doodh',    unit: 'litre', pack: 16, cost: 15, life: 1, icon: 'doodh' },
  patti:   { name: 'Chai patti', unit: 'packet', pack: 80, cost: 30, life: 99, icon: 'patti' },
  cheeni:  { name: 'Cheeni',   unit: 'kilo', pack: 80, cost: 16, life: 99, icon: 'cheeni' },
  masala:  { name: 'Masala',   unit: 'pudiya', pack: 40, cost: 12, life: 99, icon: 'masalaS' },
  adrak:   { name: 'Adrak',    unit: 'pao', pack: 30, cost: 8, life: 3, icon: 'adrakS' },
  pav:     { name: 'Pav & bun', unit: 'dozen', pack: 12, cost: 15, life: 2, icon: 'pav' },
  makkhan: { name: 'Makkhan',  unit: 'tikki', pack: 15, cost: 18, life: 3, icon: 'makkhan' },
  malai:   { name: 'Malai',    unit: 'katori', pack: 8, cost: 14, life: 1, icon: 'malaiS' },
  anda:    { name: 'Ande',     unit: 'dozen', pack: 12, cost: 16, life: 4, icon: 'andaS' },
  samosa:  { name: 'Samose',   unit: 'tokri', pack: 10, cost: 25, life: 1, icon: 'samosa', supplier: 'kamla' },
  khari:   { name: 'Khari & biscuit', unit: 'dabba', pack: 20, cost: 30, life: 7, icon: 'khari' },
  kachori: { name: 'Kachori',  unit: 'tokri', pack: 10, cost: 30, life: 2, icon: 'kachori' },
  besan:   { name: 'Besan & oil', unit: 'thaila', pack: 12, cost: 22, life: 3, icon: 'besan' },
};

export const UPGRADES = {
  stove:   { name: 'Better stove', cost: 450, text: 'Chai boils faster. Less waiting at the counter.', icon: 'stove' },
  kettle:  { name: 'Larger kettle', cost: 300, text: 'Six glasses per pour instead of four.', icon: 'kettle' },
  tins:    { name: 'Storage tins', cost: 160, text: 'Bread and adrak keep a day longer.', icon: 'tins' },
  counter: { name: 'Better counter', cost: 260, text: 'Customers wait a little longer without grumbling.', icon: 'counter' },
  warmer:  { name: 'Samosa warmer', cost: 220, text: 'Warm samosas sell better and please regulars.', icon: 'warmer' },
  bench:   { name: 'Extra bench', cost: 180, text: 'More regulars sit, sip and talk. Loyalty grows.', icon: 'bench' },
  awning:  { name: 'Better awning', cost: 240, text: 'Rain and sun hurt business less.', icon: 'awning' },
  sign:    { name: 'Painted signboard', cost: 200, text: 'More passers-by notice the tapri.', icon: 'sign' },
  surface: { name: 'Prep surface', cost: 200, text: 'A second tawa for nashta.', icon: 'surface' },
  fridge:  { name: 'Small fridge', cost: 900, text: 'Doodh, malai and makkhan last a day longer.', icon: 'fridge' },
};

export const PRICE_LEVELS = [
  { v: -1, label: 'Sasta', demand: 1.12, margin: 0.85, rep: 0.4, loyalty: 0.6 },
  { v: 0, label: 'Theek', demand: 1, margin: 1, rep: 0, loyalty: 0 },
  { v: 1, label: 'Mehenga', demand: 0.86, margin: 1.2, rep: -0.6, loyalty: -1 },
];

export const WEATHER = {
  dhoop:   { name: 'Dhoop', demand: 1, text: 'Clear sky, warm afternoon.' },
  thand:   { name: 'Thandi hawa', demand: 1.12, text: 'A cool breeze. Chai weather.' },
  garmi:   { name: 'Garmi', demand: 0.86, text: 'Hot and sticky. Fewer takers for chai.' },
  baadal:  { name: 'Baadal', demand: 1.05, text: 'Clouds gathering. People linger.' },
  baarish: { name: 'Baarish', demand: 0.9, text: 'Rain. Fewer walkers, longer stays.' },
  toofan:  { name: 'Toofani baarish', demand: 0.62, text: 'Heavy rain. The lanes empty out.' },
};

// Locations on the board. x,y are in board units (viewBox 400 x 520).
export const LOCATIONS = {
  nukkad:  { name: 'Nukkad Chowk', hi: '', x: 200, y: 440, role: 'Lakshmi Tea Stall, regulars and gossip', color: '#e8573f' },
  bazaar:  { name: 'Purana Bazaar', hi: '', x: 318, y: 338, role: 'Suppliers, vendors and haggling', color: '#f2a922' },
  station: { name: 'Station Road', hi: '', x: 316, y: 172, role: 'Commuters, rushes and bulk orders', color: '#2f8f9d' },
  maidan:  { name: 'Naya Maidan', hi: '', x: 196, y: 82, role: 'Cricket, fairs and public meetings', color: '#5a9e3a' },
  college: { name: 'College Gali', hi: '', x: 82, y: 176, role: 'Students, trends and youth', color: '#7b4fa3' },
  basti:   { name: 'Purani Basti', hi: '', x: 84, y: 340, role: 'Families, kitchens and community', color: '#d6336c' },
};
export const LOOP = ['nukkad', 'bazaar', 'station', 'maidan', 'college', 'basti'];

// Generic things Aman can do at each place (one major action each). Campaign beats are added on top.
export const LOC_ACTIONS = {
  nukkad: [
    { id: 'upgrade', title: 'Tapri sudhaaro', text: 'Spend on an upgrade for the stall.', kind: 'shop' },
    { id: 'prep', title: 'Kal ki taiyaari', text: 'Prep with Sushila Kaki tonight. Tomorrow opens with glasses ready and a calmer counter.',
      hits: ['Smoother service tomorrow'], misses: ['An action not spent in town'], effects: { tomorrow: { prep: 1 }, rel: { sushila: { w: 1 } }, diary: 'Prepped with Sushila Kaki for tomorrow.' } },
  ],
  bazaar: [
    { id: 'bhav_gupta', title: 'Bhav Taal with Gupta Ji', text: 'Haggle over the price of doodh, patti and cheeni for the rest of the week.', kind: 'bhav', with: 'gupta', term: 'stockDisc' },
    { id: 'bhav_kamla', title: 'Samosa rates with Kamla Mausi', text: 'Settle what you pay for her samosas from tomorrow.', kind: 'bhav', with: 'kamla', term: 'samosaCost' },
  ],
  station: [
    { id: 'commuters', title: 'Call out to the 8:10 crowd', text: 'Stand by the ticket window with a kettle and a grin.',
      hits: ['More commuters tomorrow', 'Station Road learns your name'], misses: ['A few regulars notice you were away'], effects: { tomorrow: { demand: 0.08 }, rep: 1, loyalty: -1, diary: 'Pitched chai to the morning commuters.' } },
  ],
  college: [
    { id: 'students', title: 'Hang out at College Gali', text: 'Find out what students are drinking, eating and arguing about.',
      hits: ['Students drop by tomorrow', 'Learn a trend'], misses: ['Students expect sasta prices'], effects: { tomorrow: { demand: 0.06, student: 0.1 }, growth: 1, diary: 'Spent the afternoon at College Gali.' } },
  ],
  basti: [
    { id: 'families', title: 'Visit families in the basti', text: 'Sit in courtyards, hear the news, deliver a flask or two.',
      hits: ['Loyalty grows', 'Hear what people really think'], misses: ['No money made today'], effects: { loyalty: 3, rep: 1, diary: 'Visited families in Purani Basti.' } },
  ],
  maidan: [
    { id: 'scout', title: 'Look around the maidan', text: 'Matches, melas and meetings happen here. See what is coming.',
      hits: ['Spot an opportunity early'], misses: ['Quiet afternoon, little else'], effects: { growth: 1, tomorrow: { demand: 0.03 }, diary: 'Walked the maidan and noted what is coming up.' } },
  ],
};

// Cast. face: parameters for the flat portrait builder in art.js.
export const CAST = {
  aman:    { name: 'Aman', role: 'You. 27, back from Kolkata', home: 'nukkad',
             face: { skin: '#c98b5e', shape: 'oval', hair: 'wavy', hairC: '#2a1a12', shirt: '#3d6fb6', collar: 'kurta', scarf: '#e8573f' } },
  raghu:   { name: 'Raghu Kaka', role: 'Original owner', tension: 'Holding on versus letting go', home: 'nukkad',
             face: { skin: '#b97a4f', shape: 'long', hair: 'bald', hairC: '#e9e4dc', mous: 'big', mousC: '#efeae2', brows: 'grey', shirt: '#f3ead4', collar: 'kurta', scarf: '#2f6db0', age: 2, glasses: false } },
  sushila: { name: 'Sushila Kaki', role: 'Runs the counter with Raghu', tension: 'Security versus risk', home: 'nukkad',
             face: { skin: '#a8693f', shape: 'round', hair: 'bun', hairC: '#5b5048', bindi: true, shirt: '#2f8f9d', collar: 'saree', pallu: '#f2a922', age: 1, ear: true } },
  bunty:   { name: 'Bunty', role: 'College student, cricketer', tension: 'Cricket dream versus family expectations', home: 'college',
             face: { skin: '#d39a6a', shape: 'square', hair: 'spiky', hairC: '#1c120c', shirt: '#e8573f', collar: 'tee', cap: '#2f6db0' } },
  gudiya:  { name: 'Gudiya', role: 'Aspiring printer and designer', tension: 'Independence versus social expectations', home: 'basti',
             face: { skin: '#c4875a', shape: 'heart', hair: 'plait', hairC: '#22150e', shirt: '#f2a922', collar: 'kurti', pallu: '#d6336c', ear: true, bindi: false, specs: false } },
  mishra:  { name: 'Mishra Dada', role: 'Retired teacher', tension: 'Nostalgia versus change', home: 'nukkad',
             face: { skin: '#d8a77c', shape: 'long', hair: 'side', hairC: '#d9d4cc', glasses: true, mous: 'thin', mousC: '#d9d4cc', shirt: '#7d6a4f', collar: 'jacket', topi: '#f6f1e6', age: 2 } },
  gupta:   { name: 'Gupta Ji', role: 'Kirana supplier', tension: 'Tradition versus modernisation', home: 'bazaar',
             face: { skin: '#cf9466', shape: 'round', hair: 'receding', hairC: '#1f1712', glasses: true, mous: 'clip', mousC: '#1f1712', shirt: '#f6f0de', collar: 'shirt', tilak: true, age: 1, chubby: true } },
  kamla:   { name: 'Kamla Mausi', role: 'Snack vendor, samosa supplier', tension: 'Cooperation versus competition', home: 'basti',
             face: { skin: '#9c5f37', shape: 'round', hair: 'bun', hairC: '#1c1410', bindi: true, nose: true, shirt: '#d6336c', collar: 'saree', pallu: '#5a9e3a', age: 1, chubby: true, ear: true } },
  chhotu:  { name: 'Chhotu Lal', role: 'Rival tea seller', tension: 'Ambition versus reputation', home: 'station',
             face: { skin: '#b5784c', shape: 'sharp', hair: 'puff', hairC: '#120c08', mous: 'pencil', mousC: '#120c08', shirt: '#f2d43a', collar: 'shirt', chain: true } },
  salim:   { name: 'Salim Bhai', role: 'Auto driver and regular', tension: 'Stability and independence', home: 'station',
             face: { skin: '#a46a40', shape: 'square', hair: 'short', hairC: '#1d1611', beard: 'stubble', mous: 'full', mousC: '#1d1611', shirt: '#8a9aa8', collar: 'shirt', towel: '#f2efe6', cap: false } },
  tiwari:  { name: 'Tiwari Ji', role: 'Municipal clerk', home: 'bazaar',
             face: { skin: '#c99063', shape: 'long', hair: 'oiled', hairC: '#120c08', mous: 'clip', mousC: '#120c08', shirt: '#cfd8e0', collar: 'shirt', pens: true, glasses: true } },
  ananya:  { name: 'Ananya Madam', role: 'Lecturer at the college', home: 'college',
             face: { skin: '#e0a97e', shape: 'oval', hair: 'bob', hairC: '#2a1c14', glasses: true, shirt: '#2f6db0', collar: 'kurti', pallu: '#f6f1e6', ear: true } },
  pappu:   { name: 'Pappu Mechanic', role: 'Fixes everything on Station Road', home: 'station',
             face: { skin: '#8f5531', shape: 'round', hair: 'messy', hairC: '#120c08', shirt: '#5c6e3a', collar: 'vest', grease: true, mous: 'thin', mousC: '#120c08' } },
  postman: { name: 'Postman Chacha', role: 'Knows every address and rumour', home: 'basti',
             face: { skin: '#b07850', shape: 'long', hair: 'short', hairC: '#9a958e', mous: 'full', mousC: '#9a958e', shirt: '#c9a24a', collar: 'shirt', cap: '#8a6a2a', age: 1 } },
  chintu:  { name: 'Chintu', role: 'Neighbourhood kid, errand runner', home: 'nukkad',
             face: { skin: '#c88a5a', shape: 'round', hair: 'bowl', hairC: '#1c120c', shirt: '#5a9e3a', collar: 'tee', kid: true } },
  verma:   { name: 'Verma Ji', role: 'Builder with big plans', home: 'bazaar',
             face: { skin: '#d6a074', shape: 'square', hair: 'slick', hairC: '#120c08', mous: 'clip', mousC: '#120c08', shirt: '#f6f1e6', collar: 'safari', glasses: 'dark', chain: true, chubby: true } },
  prakash: { name: 'Prakash', role: "Aman's father", home: 'basti',
             face: { skin: '#b9804f', shape: 'square', hair: 'side', hairC: '#6b655f', mous: 'full', mousC: '#6b655f', shirt: '#e9e2cf', collar: 'shirt', glasses: true, age: 1 } },
  meena:   { name: 'Meena', role: "Aman's mother", home: 'basti',
             face: { skin: '#c08657', shape: 'oval', hair: 'bun', hairC: '#3b322c', bindi: true, shirt: '#7b4fa3', collar: 'saree', pallu: '#f2a922', ear: true, age: 1 } },
};

// Relationship words, never numbers.
export function relWord(r) {
  const s = (r?.t || 0) + (r?.w || 0) + (r?.r || 0);
  if (s >= 9) return 'Like family';
  if (s >= 5) return 'Close';
  if (s >= 2) return 'Friendly';
  if (s >= -1) return 'Polite';
  if (s >= -4) return 'Wary';
  return 'Hurt';
}

const tg = (m, k, d) => (m && m.t && m.t[k]) || d;
const NUMW = { 2: 'two', 3: 'three', 4: 'four' };
// Ambition text with this campaign's own targets filled in
export function ambText(id, campaign) {
  const A = AMBITIONS[id]; const t = { ...(A.def || {}), ...((campaign && campaign.targets) || {}) };
  return A.text.replace(/\{(\w+)\}/g, (_, k) => (k === 'adda' ? NUMW[t[k]] || t[k] : Number(t[k]).toLocaleString('en-IN')));
}
export const AMBITIONS = {
  favourite: { name: 'The Neighbourhood Favourite', focus: 'Loyalty and reputation', text: 'End with loyalty and reputation both strong.', icon: 'heart',
    check: (m) => m.loyalty >= 62 && m.rep >= 60, progress: (m) => Math.min(1, (m.loyalty / 62 + m.rep / 60) / 2) },
  paisa: { name: 'Paisa Hi Paisa', focus: 'Financial strength', text: 'Finish with at least Rs. {paisa} more than you started with.', icon: 'coin', def: { paisa: 1200 },
    check: (m) => m.profit >= tg(m, 'paisa', 1200), progress: (m) => Math.max(0, Math.min(1, m.profit / tg(m, 'paisa', 1200))) },
  master: { name: 'The Master Chaiwala', focus: 'Quality and operations', text: 'Average 80% of customers served with good chai.', icon: 'kettle',
    check: (m) => m.ops >= 74, progress: (m) => Math.min(1, m.ops / 74) },
  expansionist: { name: 'The Expansionist', focus: 'Growth', text: 'Build the tapri up: upgrades, new items, new ventures.', icon: 'sign',
    check: (m) => m.growth >= 60, progress: (m) => Math.min(1, m.growth / 60) },
  champion: { name: "The People's Champion", focus: 'Community impact', text: 'Stand by the neighbourhood when it counts, at least four times.', icon: 'hands',
    check: (m) => m.community >= 4, progress: (m) => Math.min(1, m.community / 4) },
  comeback: { name: 'The Comeback', focus: 'Turn it around', text: 'Start the week Rs. 400 short and still finish Rs. {comeback} up.', icon: 'rise', def: { comeback: 900 },
    start: { cash: -400 }, check: (m) => m.profit >= tg(m, 'comeback', 900), progress: (m) => Math.max(0, Math.min(1, m.profit / tg(m, 'comeback', 900))) },
  adda: { name: 'The Social Adda', focus: 'A neighbourhood hub', text: 'Be close with at least {adda} people by the end.', icon: 'bench', def: { adda: 3 },
    check: (m) => m.closeCount >= tg(m, 'adda', 3), progress: (m) => Math.min(1, m.closeCount / tg(m, 'adda', 3)) },
};

export const ACTS = ['Nayi Shuruaat', 'Gali Gali Mein', 'Bawaal', 'Faisla', 'Anjaam'];
export const ACT_HI = ['A new start', 'Street by street', 'Trouble brews', 'Decision day', 'How it ends'];

export const LABELS = {
  thriving: { name: 'Thriving', text: 'The tapri and the people around it are better for your week.' },
  resilient: { name: 'Resilient', text: 'It was hard, and you held it together.' },
  bittersweet: { name: 'Bittersweet', text: 'Something was won and something was lost.' },
  missed: { name: 'Missed Opportunity', text: 'The chance was there. Next time, perhaps.' },
  recovery: { name: 'Recovery', text: 'A rough week, but the road back is open.' },
};

// Cosmetic unlocks from Gulabganj Ki Yaadein.
export const CUPS = {
  cutting: { name: 'Cutting glass', need: 0 },
  kulhad: { name: 'Kulhad', need: 1 },
  steel: { name: 'Steel tumbler', need: 2 },
  china: { name: 'Gold-rim china cup', need: 4 },
};
export const SIGNS = {
  red: { name: 'Lal signboard', need: 0, bg: '#c8372d', fg: '#ffe9a6' },
  blue: { name: 'Neela signboard', need: 2, bg: '#2a4f9a', fg: '#ffffff' },
  green: { name: 'Hara signboard', need: 3, bg: '#2f7a3a', fg: '#fff3c4' },
  truck: { name: 'Truck-art signboard', need: 5, bg: '#f2a922', fg: '#7a1c1c' },
};

// Unlocked in Gulabganj Ki Yaadein when a campaign featuring the character is finished.
export const BACKSTORY = {
  raghu: 'Raghu Kaka pushed his first tea cart past the station in 1979, the year his mother Lakshmi Devi died. He named the stall after her so that people would say her name every day. They still do.',
  sushila: 'Sushila Kaki kept the accounts of a cloth shop before she married. She still keeps them, for the tapri, in a red ledger nobody else is allowed to touch.',
  bunty: 'Bunty bowls left-arm, bats right-handed and lies about neither. His father drives the 6:40 bus to Bareilly and has never once watched him play.',
  gudiya: 'Gudiya learnt lettering from a signboard painter who worked opposite her school. She paid him in samosas and kept every one of his brushes when he retired.',
  mishra: 'Mishra Dada taught Hindi and English at the government school for thirty-six years. Half of Gulabganj still sits up straighter when he walks past.',
  gupta: 'Gupta Ji’s kirana has had a khata book since 1961. He has never charged interest and has never forgotten a debt.',
  kamla: 'Kamla Mausi started frying samosas the year her husband left. She sent two sons to college with them. Neither can cook.',
  chhotu: 'Chhotu Lal was the fastest tea-boy at the station canteen for nine years. He borrowed money to open his own stall because he was tired of being called "boy".',
  salim: 'Salim Bhai’s auto, Rani, is older than Bunty. He has driven half of Gulabganj to hospitals, weddings and exams, and the other half home after cricket matches.',
  tiwari: 'Tiwari Ji has served the municipality for twenty-two years. He knows where every file is and which ones should stay lost.',
  ananya: 'Ananya Madam came from Lucknow to teach economics for one year. That was six years ago.',
  pappu: 'Pappu once fixed a train signal with a bicycle chain. The railways never thanked him, but the drivers wave.',
};
