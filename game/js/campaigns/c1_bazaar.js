// Campaign 1: The Bazaar Is Changing. Community, negotiation and change.
export default {
  id: 'bazaar', n: 1, title: 'The Bazaar Is Changing', hi: "Bazaar badal raha hai", cover: 'bazaar',
  tagline: 'A notice on the wall. Five days to the public meeting.',
  blurb: 'The municipality wants to redevelop Purana Bazaar. Preserve it, negotiate a fair deal, or ride the change.',
  theme: 'Community, negotiation and change',
  featured: ['raghu', 'gupta', 'mishra', 'kamla', 'tiwari', 'verma', 'chhotu'],
  ambitions: ['champion', 'favourite', 'paisa', 'adda', 'comeback'],
  side: [
    { id: 'allies3', text: 'Win over at least three people for the meeting', check: (s) => (s.flags.allies || 0) >= 3 },
    { id: 'clean', text: 'Never take the builder’s money', check: (s) => !s.flags.took_verma_money },
    { id: 'kamla', text: 'Keep your promise to Kamla Mausi', check: (s) => s.promises.some((p) => p.id === 'help_kamla' && p.status === 'kept') },
  ],
  start: { cash: 1000, rep: 52, loyalty: 54, rel: { raghu: { t: 1, w: 2, r: 0 }, sushila: { w: 1 }, mishra: { w: 1 }, gupta: { t: 1 } } },
  locks: {},
  days: [
    { // Day 1
      weather: ['dhoop', 'thand'],
      khabar: { paper: 'Gulabganj Samachar', head: 'Purana Bazaar to be redeveloped', sub: 'Objections to be heard at a public meeting on Naya Maidan this Friday.', art: 'notice' },
      service: { vip: [{ who: 'mishra', items: ['kadak', 'khari'] }, { who: 'gupta', items: ['cutting'] }] },
      beats: [
        { id: 'c1_keys', at: 'morning', who: 'raghu', title: 'The keys and the notice', major: true,
          lines: [
            { w: 'raghu', t: 'Forty-two years, beta. Mother’s name on the board, and now a paper on the wall says it may all go.' },
            { w: 'raghu', t: 'The stall is yours to run this week. Run it your way. I will be on the bench, criticising.' },
            { w: 'aman', t: 'And the notice, Kaka?' },
          ],
          choices: [
            { label: 'We fight for the bazaar', hits: ['Raghu Kaka feels you are with him'], misses: ['Commits you early'], effects: { rel: { raghu: { w: 2 } }, inc: { lean_preserve: 1 } }, out: 'Raghu Kaka thumps the counter. “That is Lakshmi Devi’s grandson-in-spirit talking.”' },
            { label: 'Let’s find out what the plan really is', hits: ['Keeps every door open', 'Mishra Dada likes a careful mind'], misses: ['Some will call it sitting on the fence'], effects: { rel: { mishra: { r: 1 }, raghu: { r: 1 } }, flag: 'curious' }, out: 'Raghu Kaka nods slowly. “Kolkata taught you to read the fine print. Good.”' },
            { label: 'Maybe change is a chance', hits: ['Sees opportunity others miss'], misses: ['Raghu Kaka goes quiet'], effects: { rel: { raghu: { w: -1, r: 1 } }, inc: { lean_modern: 1 } }, out: '“Maybe,” Raghu Kaka says, and looks at the signboard for a long time.' },
          ] },
        { id: 'c1_gupta1', loc: 'bazaar', who: 'gupta', title: 'Gupta Ji’s worry', main: true, auto: 1,
          lines: [
            { w: 'gupta', t: 'They say the new shops will be by the bypass. Rent three times. Who walks to the bypass for dal and soap?' },
            { w: 'gupta', t: 'Forty families buy on my khata. If I move, half of them stop coming.' },
          ],
          choices: [
            { label: '“We stand together, Gupta Ji.”', hits: ['Gupta Ji trusts you', 'An ally for Friday'], misses: ['A promise you must keep'], effects: { rel: { gupta: { t: 1, w: 1 } }, inc: { allies: 1 }, flag: 'gupta_ally', promise: { id: 'stand_gupta', who: 'gupta', text: 'Stand with Gupta Ji at the meeting.' } }, out: 'Gupta Ji wipes his glasses. “Then I will send my doodh at last year’s rate. For the cause.”' },
            { label: 'Ask what he would actually want', hits: ['Learn what a fair deal looks like'], misses: ['No commitment either way'], effects: { rel: { gupta: { r: 1 } }, flag: 'knows_gupta' }, out: '“Same footfall, same rent, my khata customers near me. Is that too much?” You write it down.' },
            { label: 'Suggest he cut his own deal', hits: ['Practical advice'], misses: ['Gupta Ji feels alone'], effects: { rel: { gupta: { t: -1 } }, inc: { split: 1 } }, out: 'He goes quiet. “Everyone for himself, then.”' },
          ] },
        { id: 'c1_kamla1', loc: 'basti', who: 'kamla', title: 'No name on any paper',
          lines: [
            { w: 'kamla', t: 'Twenty years I have sold samosas at the bazaar corner. My spot is not on any paper.' },
            { w: 'kamla', t: 'Shops with licences get new shops. Me? A broom will sweep me out.' },
          ],
          choices: [
            { label: 'Promise to get her registered', hits: ['Kamla Mausi trusts you deeply'], misses: ['You don’t yet know how'], effects: { rel: { kamla: { t: 2 } }, promise: { id: 'help_kamla', who: 'kamla', text: 'Help Kamla Mausi get a vendor registration.' } }, out: 'She presses three hot samosas into your hand. “Don’t forget, beta.”' },
            { label: 'Offer her space at the tapri counter', hits: ['Fresh samosas, cheaper', 'She keeps earning'], misses: ['Crowds the tiny counter'], effects: { rel: { kamla: { w: 2 } }, flag: 'kamla_counter', terms: { samosaCost: 21 }, community: 1 }, out: 'From tomorrow, Kamla Mausi fries at your corner and the whole chowk smells of jeera.' },
            { label: '“I can only fight one fight, Mausi.”', hits: ['Focus'], misses: ['She feels abandoned'], effects: { rel: { kamla: { w: -2 } } }, out: 'She turns back to her kadhai without a word.' },
          ] },
        { id: 'c1_mishra1', loc: 'nukkad', who: 'mishra', title: 'Mishra Dada remembers',
          lines: [
            { w: 'mishra', t: '1952. The first stalls went up under the neem. My father bought my first slate there.' },
            { w: 'mishra', t: 'If you want, I will write an appeal. Old men write good appeals. We have practice.' },
          ],
          choices: [
            { label: 'Ask him to write it', hits: ['A strong voice for the old bazaar'], misses: ['Ties you to the preserve side'], effects: { rel: { mishra: { r: 1, w: 1 } }, flag: 'mishra_writes', inc: { lean_preserve: 1 } }, out: 'He is already sharpening a pencil.' },
            { label: '“Let’s keep it simple, Dada.”', hits: ['Stays neutral'], misses: ['He feels unneeded'], effects: { rel: { mishra: { w: -1 } } }, out: '“As you say.” He returns to his newspaper, a little stiffly.' },
          ] },
      ],
    },
    { // Day 2
      weather: ['dhoop', 'baadal'],
      khabar: { paper: 'Gulabganj Samachar', head: '“Gulabganj Plaza” drawings unveiled', sub: 'Builder Verma Ji opens a site office in the bazaar, with glossy posters and free laddoos.', art: 'plaza' },
      service: { vip: [{ who: 'tiwari', items: ['cutting', 'samosa'] }, { who: 'salim', items: ['masala'] }] },
      beats: [
        { id: 'c1_verma', loc: 'bazaar', who: 'verma', title: 'Verma Ji’s offer', main: true, major: true, auto: 1,
          lines: [
            { w: 'verma', t: 'Aman-babu! A Kolkata man understands progress. Corner kiosk in the Plaza, rent-free for a year.' },
            { w: 'verma', t: 'Small thing in return: Lakshmi Tea Stall supports the plan on Friday. And here is a little goodwill. Rs. 1,000.' },
          ],
          choices: [
            { label: 'Take the money and the kiosk', hits: ['Rs. 1,000 now', 'A guaranteed new spot'], misses: ['The bazaar will hear of it', 'Raghu Kaka and Gupta Ji may never forgive it'], effects: { cash: 1000, flag: ['took_verma_money', 'verma_deal'], rel: { raghu: { t: -2 }, gupta: { t: -2 }, verma: { w: 2 } }, inc: { split: 1, lean_modern: 1 } }, out: 'The envelope is thick. It feels heavier walking back past Gupta Ji’s shop.' },
            { label: 'Listen, commit to nothing', hits: ['You learn the Plaza’s real terms'], misses: ['Verma Ji will keep pushing'], effects: { flag: 'knows_plaza', rel: { verma: { r: 1 } } }, out: 'Rent-free for one year, then Rs. 1,800 a month. Vendors without licences: “not my department.”' },
            { label: 'Refuse him to his face', hits: ['Raghu Kaka is proud'], misses: ['A powerful man is now annoyed'], effects: { rel: { raghu: { r: 1 }, verma: { w: -2 } }, flag: 'verma_hostile', inc: { lean_preserve: 1 } }, out: 'Verma Ji laughs too loudly. “Friday will teach you, Aman-babu.”' },
          ] },
        { id: 'c1_tiwari', loc: 'station', who: 'tiwari', title: 'The file in Tiwari Ji’s office',
          lines: [
            { w: 'tiwari', t: 'The file? Public document. Technically. Practically, it lives under my elbow.' },
          ],
          choices: [
            { label: 'Bring him chai and ask nicely', hits: ['You see the real plan', 'Tiwari Ji warms to you'], misses: ['An hour of his cricket opinions'], effects: { flag: 'info_tiwari', rel: { tiwari: { w: 1 } } }, out: 'Licensed shops get a spot in the new block. Unlicensed vendors get nothing. And objections can change the rent clause.' },
            { label: 'Slip him Rs. 100', hits: ['Fast answers'], misses: ['Word travels', 'It costs'], effects: { cash: -100, flag: ['info_tiwari', 'bribed'], rep: -2 }, out: 'He pockets it without blinking and opens the file. Chintu saw. Chintu sees everything.' },
          ] },
        { id: 'c1_students', loc: 'college', who: 'bunty', title: 'Students want a cyber café',
          lines: [
            { w: 'bunty', t: 'Bhaiya, honestly? Half of College Gali wants the Plaza. Cyber café, STD booth, a proper ice-cream parlour!' },
          ],
          choices: [
            { label: 'Invite them to the meeting to speak', hits: ['Young voices in the room'], misses: ['They may not side with you'], effects: { flag: 'youth_voice', rel: { bunty: { r: 1 } }, growth: 1 }, out: 'Bunty grins. “We’ll bring posters. Good ones.”' },
            { label: 'Ask what they’d keep from the old bazaar', hits: ['A surprising answer'], misses: ['No promises from them'], effects: { rel: { bunty: { w: 1 } }, flag: 'youth_keep' }, out: '“The chai and the samosas, obviously. And Mishra Dada shouting about grammar.”' },
          ] },
        { id: 'c1_kamla2', loc: 'basti', who: 'kamla', title: 'Kamla Mausi’s form', req: { all: [{ done: 'c1_kamla1' }, { chose: { c1_kamla1: 0 } }] },
          lines: [
            { w: 'kamla', t: 'So, beta? This registration. Where does one even begin?' },
          ],
          choices: [
            { label: 'Fill the vendor form together', req: { flag: 'info_tiwari' }, hits: ['Promise kept', 'A loyal ally'], misses: ['Takes your afternoon'], effects: { keep: 'help_kamla', rel: { kamla: { t: 2, w: 1 } }, inc: { allies: 1 }, flag: 'kamla_ally', community: 1 }, out: 'With Tiwari Ji’s file in mind, you know exactly which box matters. Kamla Mausi signs her name slowly, proudly.' },
            { label: 'Pay an agent Rs. 150 to do it', hits: ['Promise kept'], misses: ['Costs money', 'Agents are agents'], effects: { cash: -150, keep: 'help_kamla', rel: { kamla: { t: 1 } }, flag: 'kamla_ally', inc: { allies: 1 } }, out: 'The agent takes the money and her thumbprint. It will do.' },
            { label: '“Give me two more days, Mausi.”', hits: ['Time to learn the process'], misses: ['She worries'], effects: { rel: { kamla: { t: -1 } } }, out: 'She nods, but you see her counting days on her fingers.' },
          ] },
      ],
    },
    { // Day 3
      weather: ['baadal', 'dhoop', 'garmi'],
      khabar: { paper: 'Gulabganj Samachar', head: 'Bazaar split over Plaza deal', sub: 'Rumours fly that some shopkeepers have already signed with the builder.', art: 'crowd' },
      service: { vip: [{ who: 'chhotu', items: ['cutting'], note: 'Checking out the competition' }] },
      beats: [
        { id: 'c1_rumour', at: 'morning', who: 'chhotu', title: '“Raghu ka tapri bik gaya?”',
          lines: [
            { w: 'chhotu', t: 'Arre, Aman! Everyone at Station Road is saying Lakshmi Tea Stall has sold out to Verma. Is it true?' },
          ],
          choices: [
            { label: 'Call him out in front of everyone', hits: ['Sets the record straight loudly'], misses: ['Chhotu Lal will hold a grudge'], effects: (s) => s.flags.took_verma_money ? { rel: { chhotu: { w: -2 } }, rep: -3, diary: 'Called Chhotu a liar. Everyone knew about the envelope.' } : { rel: { chhotu: { w: -2 } }, rep: 2 }, out: 'Voices rise. The chowk takes sides, as chowks do.' },
            { label: 'Explain calmly over free chai', hits: ['Regulars hear your side'], misses: ['A kettle on the house'], effects: { loyalty: 2, stock: { doodh: -4 } }, out: 'Salim Bhai raises his glass. “I believe him. Also, free chai.”' },
            { label: 'Ignore it and open the shutter', hits: ['No drama'], misses: ['The rumour grows'], effects: { rep: -1 }, out: 'The rumour walks around the chowk twice before lunch.' },
          ] },
        { id: 'c1_split', loc: 'bazaar', who: 'gupta', title: 'Meeting in Gupta Ji’s godown', main: true, major: true, auto: 1,
          lines: [
            { w: 'gupta', t: 'Half want compensation and peace. Half want to fight. Everyone wants to know what Lakshmi Tea Stall will say.' },
            { w: 'mishra', t: 'Choose, Aman. A room like this follows whoever speaks clearly.' },
          ],
          choices: [
            { label: 'Preserve: fight to keep the old bazaar', hits: ['The old guard rallies', 'Mishra Dada’s appeal carries weight'], misses: ['Builder and youth turn against you'], effects: (s) => ({ f: { stance: 'preserve' }, community: 1, inc: { allies: s.flags.mishra_writes ? 1 : 0 }, rel: { mishra: { r: 1 }, raghu: { w: 1 }, verma: { w: -1 } } }), out: 'Mishra Dada stands. “Then we write, we sign, we speak.”' },
            { label: 'Negotiate: one bazaar, moved fairly', hits: ['Realistic', 'Vendors could get spaces'], misses: ['Needs facts to work'], effects: (s) => ({ f: { stance: 'negotiate' }, community: 1, inc: { allies: s.flags.info_tiwari ? 1 : 0 }, rel: { gupta: { r: 1 } } }), out: '“Same rent for a year, spaces for every vendor, and the khata families nearby.” Heads nod around the room.' },
            { label: 'Modernise: get the best of the Plaza', hits: ['A shiny future for those who move first'], misses: ['The old guard feels betrayed'], effects: { f: { stance: 'modernise' }, inc: { split: 1, lean_modern: 1 }, rel: { verma: { r: 1 }, mishra: { w: -1 }, raghu: { w: -1 } } }, out: 'The godown goes silent. Then two young shopkeepers start clapping.' },
          ] },
        { id: 'c1_raghu', loc: 'nukkad', who: 'raghu', title: 'Raghu Kaka at closing time',
          lines: [
            { w: 'raghu', t: 'Maybe it is time I let go, beta. Maybe the stall belongs wherever the people are.' },
          ],
          choices: [
            { label: '“This corner is your life, Kaka.”', hits: ['Raghu Kaka finds his fire'], misses: ['Harder to accept a move later'], effects: { rel: { raghu: { w: 2 } }, flag: 'raghu_fights' }, out: 'He straightens. “Then on Friday, I will speak.”' },
            { label: '“Lakshmi’s name goes wherever we go.”', hits: ['He makes peace with change'], misses: ['He may stop fighting'], effects: { rel: { raghu: { t: 2, r: 1 } }, flag: 'raghu_peace' }, out: 'He touches the signboard. “Mother would like that.”' },
          ] },
      ],
    },
    { // Day 4
      weather: ['dhoop', 'thand'],
      khabar: { paper: 'Gulabganj Samachar', head: 'Public meeting tomorrow, Naya Maidan, 5 pm', sub: 'Every shop may send one speaker. The Collector’s office will decide by evening.', art: 'meeting' },
      service: { vip: [{ who: 'kamla', items: ['adrak'] }, { who: 'mishra', items: ['kadak'] }] },
      beats: [
        { id: 'c1_sign', loc: 'basti', who: 'meena', title: 'Signatures in the basti', main: true, req: { eq: { stance: 'preserve' } }, auto: 1,
          lines: [{ w: 'meena', t: 'Beta, the whole lane knows you. Ask them yourself, they won’t say no to Meena’s son.' }],
          choices: [
            { label: 'Go door to door with Amma', hits: ['Many signatures', 'Families feel heard'], misses: ['Long, tiring afternoon'], effects: { inc: { sig: 2, allies: 1 }, loyalty: 2, community: 1, rel: { meena: { w: 1 } } }, out: '212 signatures and one very tired Aman.' },
            { label: 'Leave forms at Gupta Ji’s shop', hits: ['Easy'], misses: ['Fewer names'], effects: { inc: { sig: 1 } }, out: 'Forty-one names by evening.' },
          ] },
        { id: 'c1_terms', loc: 'bazaar', who: 'verma', title: 'Hard bargain with Verma Ji', main: true, req: { eq: { stance: 'negotiate' } }, auto: 1,
          lines: [{ w: 'verma', t: 'Fine, fine. You want terms? Let’s talk numbers, Aman-babu. Rent for the whole bazaar block.' }],
          choices: [
            { label: 'Bhav Taal over the rent', hits: ['A better deal for everyone'], misses: ['Push too hard and he walks'], bhav: { with: 'verma', title: 'Rent per shop, per month', list: 1800, floor: 900, target: 1100, unit: 'Rs. ', on: { great: { f: { terms_win: 2 }, rel: { verma: { r: 1 }, gupta: { r: 1 } }, inc: { allies: 1 } }, good: { f: { terms_win: 1 }, rel: { gupta: { r: 1 } } }, poor: { f: { terms_win: 0 }, rel: { verma: { w: -1 } } } } }, effects: {}, out: 'Verma Ji writes the number on the back of a laddoo box and signs it.' },
            { label: 'Accept his first offer', hits: ['Quick and polite'], misses: ['Leaves money on the table'], effects: { f: { terms_win: 0 }, rel: { verma: { w: 1 } } }, out: '“A sensible man!” Verma Ji beams.' },
          ] },
        { id: 'c1_kiosk', loc: 'bazaar', who: 'verma', title: 'Choosing a kiosk', main: true, req: { eq: { stance: 'modernise' } }, auto: 1,
          lines: [{ w: 'verma', t: 'Corner by the entrance or one inside by the escalator? Everyone wants the entrance.' }],
          choices: [
            { label: 'Bhav Taal for the entrance kiosk', hits: ['Best footfall in the Plaza'], misses: ['He may squeeze you'], bhav: { with: 'verma', title: 'Kiosk deposit', list: 1500, floor: 600, target: 800, unit: 'Rs. ', on: { great: { f: { kiosk: 2 } }, good: { f: { kiosk: 1 } }, poor: { f: { kiosk: 0 }, cash: -150 } } }, effects: {}, out: 'You shake hands under a poster of a building that doesn’t exist yet.' },
            { label: 'Take the inside kiosk, no deposit', hits: ['No money down'], misses: ['Less footfall'], effects: { f: { kiosk: 0 } }, out: 'Inside, by an escalator that may or may not be built.' },
          ] },
        { id: 'c1_kamla3', loc: 'basti', who: 'kamla', title: 'Feeding the meeting', req: { any: [{ flag: 'kamla_ally' }, { flag: 'kamla_counter' }] },
          lines: [{ w: 'kamla', t: 'Half of Gulabganj will be on that maidan, hungry and arguing. Let’s feed them together.' }],
          choices: [
            { label: 'Set up a joint stall at the maidan', hits: ['Big sales tomorrow', 'Everyone sees you united'], misses: ['Rs. 80 for the setup'], effects: { cash: -80, flag: 'maidan_stall', stock: { samosa: 20 }, rel: { kamla: { w: 1 } }, community: 1 }, out: 'Two kadhais, one kettle, a banner painted by Chintu.' },
            { label: '“Let’s keep our heads in the meeting.”', hits: ['Focus on the speech'], misses: ['Missed crowd'], effects: { rel: { mishra: { r: 1 } } }, out: 'She shrugs. “Speeches don’t fill stomachs, but okay.”' },
          ] },
        { id: 'c1_salim', loc: 'station', who: 'salim', title: 'Salim Bhai’s auto stand',
          lines: [{ w: 'salim', t: 'Twenty-two autos wait at the station. If you want a crowd on Friday, we can bring one.' }],
          choices: [
            { label: 'Ask the auto-wallas to come', hits: ['A visible crowd behind you'], misses: ['You owe Salim Bhai one'], effects: { inc: { allies: 1 }, rel: { salim: { t: 1 } }, promise: { id: 'salim_favour', who: 'salim', text: 'Return Salim Bhai’s favour.' } }, out: '“Done. Tell Kaki to keep the masala chai ready.”' },
            { label: 'Just share a chai with him', hits: ['A friend, no strings'], misses: ['No crowd'], effects: { rel: { salim: { w: 1 } } }, out: 'You talk about everything except the bazaar. It helps.' },
          ] },
      ],
    },
    { // Day 5
      weather: ['thand', 'dhoop'],
      khabar: { paper: 'Gulabganj Samachar', head: 'Today: the bazaar decides', sub: 'Naya Maidan fills from 4 pm. The Collector arrives at 5.', art: 'meeting' },
      service: { demand: 1.15, label: 'The meeting-day rush', vip: [{ who: 'raghu', items: ['kadak'] }, { who: 'gupta', items: ['cutting'] }] },
      demandFx: [{ when: { flag: 'maidan_stall' }, mult: 1.25 }],
      beats: [
        { id: 'c1_meeting', at: 'evening', who: 'mishra', title: 'The public meeting', main: true, major: true, auto: 0,
          lines: [
            { w: 'tiwari', t: 'Next speaker: Lakshmi Tea Stall, Nukkad Chowk.' },
            { w: 'aman', t: '(Two hundred faces. Raghu Kaka in the front row. Verma Ji by the Collector.)' },
          ],
          choices: [
            { label: 'Speak from the heart', hits: ['Moves the crowd'], misses: ['Officials want numbers'], effects: { inc: { speech: 1 }, rep: 2 }, out: 'You talk about the first glass of chai you ever drank here, at nine, with your father.' },
            { label: 'Speak with facts from the file', req: { flag: 'info_tiwari' }, hits: ['Hard to argue with'], misses: ['Less stirring'], effects: { inc: { speech: 2 } }, out: 'Rent clause, licence list, vendor count. The Collector writes something down.' },
            { label: 'Hand the mic to Raghu Kaka', req: { any: [{ flag: 'raghu_fights' }, { flag: 'raghu_peace' }] }, hits: ['Forty-two years of trust speaks'], misses: ['Your voice is unheard'], effects: { inc: { speech: 2 }, rel: { raghu: { r: 2 } } }, out: 'Raghu Kaka speaks for four minutes. Nobody coughs.' },
          ] },
      ],
      skipExplore: false,
      onEnd: (s) => ((s.promises.find((p) => p.id === 'stand_gupta' && p.status === 'open') && s.flags.stance !== 'modernise') ? { keep: 'stand_gupta' } : s.flags.stance === 'modernise' ? { break: 'stand_gupta' } : {}),
    },
  ],
  endings: [
    { id: 'preserved', label: 'thriving', title: 'Bazaar Bachaa Liya',
      when: { all: [{ eq: { stance: 'preserve' } }, { gte: { 'f.sig': 2, 'f.allies': 2, 'f.speech': 1 } }] },
      text: 'The Collector orders repairs instead of demolition. The neem stays. The bazaar stays. Lakshmi Tea Stall stays exactly where Lakshmi Devi’s son put it.',
      epilogue: ['A month later, the municipality fixes the drains and paints the arches.', 'Mishra Dada frames a copy of the appeal above the counter.'] },
    { id: 'fair_move', label: 'thriving', title: 'One Bazaar, Moved Together',
      when: { all: [{ eq: { stance: 'negotiate' } }, { gte: { 'f.terms_win': 1, 'f.allies': 2, 'f.speech': 1 } }] },
      text: 'The whole bazaar moves as one block, with fair rent and a row of spaces for vendors. Kamla Mausi gets a licensed corner. The tapri gets a new recess, just as small, and just as busy.',
      epilogue: ['Gupta Ji’s khata families follow him across the road.', 'The old neem gets a plaque. Raghu Kaka insisted.'] },
    { id: 'plaza', label: 'thriving', title: 'Lakshmi in the Plaza',
      when: { all: [{ eq: { stance: 'modernise' } }, { gte: { 'f.kiosk': 1, 'f.allies': 1 } }, { lt: { 'f.split': 3 } }] },
      text: 'Lakshmi Tea Stall reopens at the Plaza entrance under the same hand-painted sign. Students love it. Some old regulars never make the walk.',
      epilogue: ['The kiosk outsells every shop in its first month.', 'Raghu Kaka visits on Sundays and sits on the steps, not the bench.'] },
    { id: 'fractured', label: 'bittersweet', title: 'Money In, Friends Out',
      when: { any: [{ flag: 'took_verma_money' }, { gte: { 'f.split': 2 } }] },
      text: 'The deal goes through and the money is good. But Gupta Ji’s doodh no longer comes at a friend’s rate, and the chowk talks a little quieter when you pass.',
      epilogue: ['The Plaza rises. The neem does not survive it.', 'Business is fine. Evenings are lonelier.'] },
    { id: 'compromise', label: 'resilient', title: 'A Hard Compromise',
      when: null,
      text: 'The Collector splits the difference: half the bazaar is rebuilt, half stays. Nobody is fully happy. Lakshmi Tea Stall keeps its corner, for now, on a two-year lease.',
      epilogue: ['The fight isn’t over. But the kettle is still on.'] },
  ],
  epilogue: [
    { when: { flag: 'kamla_ally' }, t: 'Kamla Mausi’s registration card hangs from a nail above her kadhai.' },
    { when: { flag: 'bribed' }, t: 'Chintu still teases you about “Tiwari Ji’s hundred-rupee chai”.' },
    { when: { gte: { 'rel.raghu': 6 } }, t: 'Raghu Kaka hands you the spare key for good.' },
  ],
};
