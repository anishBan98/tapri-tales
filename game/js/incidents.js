// Layer 3: everyday incidents. Small, seeded, never campaign-breaking.
export const INCIDENTS = [
  { id: 'milk_late', who: 'sushila', title: 'Doodhwala is late', text: 'The milkman’s cycle has a flat. He promises the cans by nine.',
    choices: [
      { label: 'Wait for him', hits: ['Keeps a good supplier happy'], misses: ['A slow first hour'], effects: { today: { demand: -0.05 }, rel: { sushila: { t: 1 } } } },
      { label: 'Buy from the dairy (Rs. 20 extra)', hits: ['Open on time'], misses: ['Costs more'], effects: { cash: -20, stock: { doodh: 10 } } },
    ] },
  { id: 'dog_bun', who: 'chintu', title: 'Bun chor!', text: 'A street dog makes off with two buns. Chintu gives chase and comes back laughing, empty-handed.', effects: { stock: { pav: -2 }, rel: { chintu: { w: 1 } } } },
  { id: 'postman_letter', who: 'postman', title: 'A letter from Kolkata', text: 'Postman Chacha hands Aman an envelope: his old colleague asks if he would come back for a contract job next month.',
    choices: [
      { label: 'Tuck it away for now', hits: ['Keeps a door open'], misses: ['Raghu Kaka notices you hesitate'], effects: { flag: 'kolkata_letter', rel: { raghu: { t: -1 } } } },
      { label: 'Write back: "Not now"', hits: ['Raghu Kaka sees you are here to stay'], misses: ['One less safety net'], effects: { rel: { raghu: { t: 1, r: 1 } }, flag: 'staying' } },
    ] },
  { id: 'radio_match', who: 'mishra', title: 'Cricket on the radio', text: 'India are batting and the transistor is crackling. A crowd gathers to listen.',
    choices: [
      { label: 'Turn the volume up', hits: ['A crowd that orders round after round'], misses: ['Quieter customers drift away'], effects: { today: { demand: 0.08 }, rep: -1 } },
      { label: 'Keep it low', hits: ['A calm counter'], misses: ['Missed buzz'], effects: { rel: { mishra: { r: 1 } } } },
    ] },
  { id: 'gas_short', who: 'raghu', title: 'Cylinder running low', text: 'The gas cylinder sounds hollow. A refill means a trip to the agency.',
    choices: [
      { label: 'Refill now (Rs. 60)', hits: ['No mid-rush surprise'], misses: ['Cash out today'], effects: { cash: -60 } },
      { label: 'Use the angithi for a day', hits: ['Saves money'], misses: ['Slower boiling today'], effects: { today: { demand: -0.04 }, rel: { raghu: { r: 1 } } } },
    ] },
  { id: 'student_credit', who: 'bunty', title: '"Kal de dunga, bhaiya"', text: 'Three students want chai on credit until their pocket money arrives.',
    choices: [
      { label: 'Write it in the khata', hits: ['Students remember who helped'], misses: ['Money you may not see'], effects: { loyalty: 2, cash: -18, later: { in: 2, effects: { cash: 18 }, text: 'The students paid back their chai money, as promised.', when: { gte: { loyalty: 40 } } } } },
      { label: 'Politely refuse', hits: ['Cash protected'], misses: ['Students grumble'], effects: { loyalty: -1 } },
    ] },
  { id: 'cow_lane', who: 'chintu', title: 'A cow blocks the lane', text: 'A very calm cow has decided the lane outside is her afternoon seat. Nobody is going anywhere fast.', effects: { today: { demand: -0.03 } } },
  { id: 'wedding_band', who: 'salim', title: 'Baraat passing by', text: 'A wedding procession with a full brass band dances past the chowk. Thirsty drummers stop for chai.', effects: { today: { demand: 0.07 }, rep: 1 } },
  { id: 'power_cut', who: 'pappu', title: 'Bijli gayi', text: 'Power cut until evening. Pappu offers to rig a battery lamp for Rs. 15.',
    choices: [
      { label: 'Take the lamp', hits: ['The counter stays bright'], misses: ['Rs. 15'], effects: { cash: -15, rel: { pappu: { w: 1 } } } },
      { label: 'Manage with a lantern', hits: ['Cosy, cheaper'], misses: ['Fewer evening customers'], effects: { today: { demand: -0.03 } } },
    ] },
  { id: 'inspector', who: 'tiwari', title: 'Hygiene inspector', text: 'A municipal inspector peers at the glasses and the washing area.',
    choices: [
      { label: 'Show him around honestly', hits: ['Clean record'], misses: ['An hour lost'], effects: { rep: 2, today: { demand: -0.03 } } },
      { label: 'Offer him free chai and samosa', hits: ['Quick visit'], misses: ['Feels like a bribe to onlookers'], effects: { rep: -1, stock: { samosa: -2 } } },
    ] },
  { id: 'kid_exam', who: 'chintu', title: 'Chintu’s exam', text: 'Chintu has a maths exam tomorrow and asks Aman for help with fractions between orders.',
    choices: [
      { label: 'Teach him with chai glasses', hits: ['Chintu adores you', 'Mishra Dada approves'], misses: ['Slower service for a bit'], effects: { rel: { chintu: { w: 2 }, mishra: { r: 1 } }, today: { demand: -0.02 } } },
      { label: '"After closing, okay?"', hits: ['Counter stays quick'], misses: ['He looks disappointed'], effects: { rel: { chintu: { w: -1 } } } },
    ] },
  { id: 'old_customer', who: 'mishra', title: 'An old face returns', text: 'A man who left Gulabganj twenty years ago comes looking for “Raghu’s chai” and is moved to find it still here.', effects: { rep: 1, loyalty: 1, rel: { raghu: { w: 1 } } } },
  { id: 'monsoon_drip', who: 'raghu', title: 'Leaky tin roof', text: 'Last night’s drizzle found a hole in the roof right above the sugar tin.',
    choices: [
      { label: 'Patch it now (Rs. 25)', hits: ['Stock stays dry'], misses: ['Cash'], effects: { cash: -25 } },
      { label: 'Move the tins and hope', hits: ['No cost'], misses: ['Some sugar ruined'], effects: { stock: { cheeni: -10 } } },
    ] },
  { id: 'cable_tv', who: 'salim', title: 'New cable channel', text: 'The cable-wallah now shows a film every afternoon. Half the chowk has gone indoors.', effects: { today: { demand: -0.04 } } },
  { id: 'free_kulhad', who: 'kamla', title: 'Kulhads from the potter', text: 'The potter from Purani Basti offers a stack of kulhads cheap. Chai in clay tastes like a fair.',
    req: { not: { flag: 'has_kulhad' } },
    choices: [
      { label: 'Buy them (Rs. 40)', hits: ['Kulhad Chai on the menu'], misses: ['Rs. 40'], effects: { cash: -40, unlock: 'kulhad', flag: 'has_kulhad', growth: 1 } },
      { label: 'Not this week', hits: ['Cash saved'], misses: ['Missed novelty'], effects: {} },
    ] },
  { id: 'rain_umbrella', who: 'ananya', title: 'Forgotten umbrella', text: 'Ananya Madam left her umbrella yesterday. It is pouring.',
    choices: [
      { label: 'Send Chintu to the college with it', hits: ['A grateful regular'], misses: ['Chintu is away for an hour'], effects: { rel: { ananya: { w: 1, t: 1 } }, today: { demand: -0.01 } } },
      { label: 'Keep it safe till she comes', hits: ['No fuss'], misses: [], effects: { rel: { ananya: { t: 1 } } } },
    ] },
  { id: 'newspaper', who: 'mishra', title: 'Paper ka mudda', text: 'Mishra Dada reads the headlines aloud and a lively debate breaks out over chai.', effects: { loyalty: 2 } },
];
