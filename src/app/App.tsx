import { useEffect, useMemo, useRef, useState, type ChangeEvent } from 'react';
import { ArrowLeft, ArrowRight, CalendarDays, Check, ChevronRight, CircleHelp, Coffee, Download, Heart, Map, MapPin, MessageCircle, NotebookPen, Package, Save, Sparkles, Store, Upload, Users, Wallet } from 'lucide-react';
import { campaigns } from '../game/content/campaigns';
import { stockOffers } from '../game/content/menu';
import { getAmbitionOutcome, getBusinessHealth, getEnding } from '../game/engine/engine';
import type { CampaignDefinition, GamePhase } from '../game/engine/types';
import { useGameStore } from '../game/store';
import { exportAllSaves, importAllSaves } from '../game/persistence/save';
import GameCanvas from '../components/GameCanvas';
import ChaiMaster from '../components/ChaiMaster';
import MenuPriceDesk from '../components/MenuPriceDesk';
import '../styles/landing.css';

const locations = [
  { id: 'tapri', name: 'Lakshmi Tea Stall', note: 'Home base · the kettle is always on', icon: '⌂', character: 'Raghu Kaka', unlockDay: 1, x: 15, y: 80, scene: 'Check in with Raghu Kaka, review the day’s supplies and decide what kind of morning the tapri needs.' },
  { id: 'chowk', name: 'Nukkad Chowk', note: 'The social heart of the neighbourhood', icon: '◉', character: 'Salim Bhai', unlockDay: 1, x: 19, y: 28, scene: 'Catch the first gossip at the crossroads. Salim Bhai usually knows which way the town’s mood is turning.' },
  { id: 'bazaar', name: 'Purana Bazaar', note: 'Suppliers, vendors and old shopfronts', icon: '▤', character: 'Gupta Ji', unlockDay: 1, x: 44, y: 57, scene: 'Walk the old lanes, compare notes with shopkeepers and see who might stand with Lakshmi.' },
  { id: 'college', name: 'College Gali', note: 'Students, ideas and restless energy', icon: '▥', character: 'Bunty', unlockDay: 2, x: 71, y: 17, scene: 'The college crowd brings new tastes, quick opinions and a cricket dream that needs a little backing.' },
  { id: 'basti', name: 'Purani Basti', note: 'Families and familiar faces', icon: '⌂', character: 'Sushila Kaki', unlockDay: 3, x: 75, y: 83, scene: 'Old neighbours have long memories. A little time here can matter more than a loud promise.' },
  { id: 'maidan', name: 'Naya Maidan', note: 'Cricket, fairs and public gatherings', icon: '◇', character: 'Bunty', unlockDay: 4, x: 86, y: 53, scene: 'The town gathers here for matches and melas. Your next move could put Lakshmi in the middle of it all.' },
];
const laneSegments = [
  { from: 'tapri', to: 'chowk', path: 'M150 400 C190 365 255 320 235 265 C215 210 175 185 190 140' },
  { from: 'chowk', to: 'bazaar', path: 'M190 140 C260 165 350 270 440 285' },
  { from: 'bazaar', to: 'college', path: 'M440 285 C500 245 590 170 710 85' },
  { from: 'bazaar', to: 'basti', path: 'M440 285 C525 345 640 420 750 415' },
  { from: 'basti', to: 'maidan', path: 'M750 415 C810 390 835 320 860 265' },
  { from: 'college', to: 'maidan', path: 'M710 85 C790 130 840 205 860 265' },
];
function laneRouteBetween(start: string, finish: string) {
  if (start === finish) return '';
  const queue: { stop: string; paths: string[] }[] = [{ stop: start, paths: [] }];
  const visited = new Set([start]);
  while (queue.length) {
    const current = queue.shift()!;
    for (const lane of laneSegments) {
      if (lane.from !== current.stop && lane.to !== current.stop) continue;
      const next = lane.from === current.stop ? lane.to : lane.from;
      if (visited.has(next)) continue;
      const paths = [...current.paths, lane.path];
      if (next === finish) return paths.join(' ');
      visited.add(next);
      queue.push({ stop: next, paths });
    }
  }
  return '';
}
const characterPortraits: Record<string, string> = {
  'Raghu Kaka': 'raghu', 'Sushila Kaki': 'sushila', 'Salim Bhai': 'salim', 'Gupta Ji': 'gupta', Bunty: 'bunty', Gudiya: 'gudiya',
};

function phaseLabel(phase: GamePhase) {
  return ({ morning: 'Subah · Plan', operate: 'Dukaan Khuli · Serve', explore: 'Gulabganj · Explore', closing: 'Dukaan Band · Reflect', complete: 'Anjaam · Complete' })[phase];
}

export default function App() {
  const { game, savedGames, hydrated, persistenceError, startCampaign, dispatch, choose, hydrate } = useGameStore();
  const [tab, setTab] = useState<'tapri' | 'town' | 'diary'>('tapri');
  const [storyPaneOpen, setStoryPaneOpen] = useState(() => typeof window === 'undefined' || window.matchMedia('(min-width: 761px)').matches);
  const [actionPaneOpen, setActionPaneOpen] = useState(() => typeof window === 'undefined' || window.matchMedia('(min-width: 761px)').matches);
  const [selectedCampaign, setSelectedCampaign] = useState<CampaignDefinition>(campaigns[0]);
  const [selectedLocationId, setSelectedLocationId] = useState('chowk');
  const [showCampaigns, setShowCampaigns] = useState(false);
  const [toast, setToast] = useState('');
  const saveFileRef = useRef<HTMLInputElement>(null);
  const homeRef = useRef<HTMLElement>(null);
  const exportSaves = async () => { const data = await exportAllSaves(); const url = URL.createObjectURL(new Blob([data], { type: 'application/json' })); const link = document.createElement('a'); link.href = url; link.download = 'tapri-tales-saves.json'; link.click(); URL.revokeObjectURL(url); setToast('All campaign saves exported.'); };
  const importSaves = async (event: ChangeEvent<HTMLInputElement>) => { const file = event.target.files?.[0]; if (!file) return; try { const count = await importAllSaves(await file.text()); await hydrate(); setToast(`${count} campaign save(s) imported.`); } catch { setToast('That save archive could not be imported.'); } finally { event.target.value = ''; } };

  useEffect(() => { void hydrate(); }, [hydrate]);
  useEffect(() => { if (persistenceError) setToast(persistenceError); }, [persistenceError]);
  useEffect(() => { if (toast) { const timer = window.setTimeout(() => setToast(''), 2800); return () => window.clearTimeout(timer); } }, [toast]);
  useEffect(() => { if (game) setTab(game.phase === 'explore' ? 'town' : 'tapri'); }, [game?.phase]);
  useEffect(() => {
    const root = homeRef.current;
    if (!root) return;
    const scenes = [...root.querySelectorAll<HTMLElement>('[data-story-reveal]')];
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !('IntersectionObserver' in window)) {
      scenes.forEach((scene) => scene.classList.add('is-revealed'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -6% 0px' });
    scenes.forEach((scene) => observer.observe(scene));
    return () => observer.disconnect();
  }, [game, showCampaigns, hydrated]);

  const campaign = useMemo(() => campaigns.find((item) => item.id === game?.campaignId) ?? campaigns[0], [game?.campaignId]);
  const content = game ? campaign.days[game.day - 1] : null;
  const health = game ? getBusinessHealth(game) : null;
  const ending = game ? getEnding(game) : null;
  const ambitionOutcome = game ? getAmbitionOutcome(game) : null;

  if (!hydrated) return <div className="boot-screen"><div className="boot-cup">☕</div><p>Warming the kettle...</p></div>;

  if (!game || showCampaigns) return <main className="start-screen story-home story-scroll-home" ref={homeRef}>
    <div className="start-top"><a className="brand-mark" href="#home"><span className="brand-icon">☕</span><span className="brand-name"><span>TAPRI TALES</span><small className="brand-script" lang="hi">चाय · नाश्ता · गपशप</small></span></a><nav className="home-nav"><a href="#stories">The story</a><a href="#how-to-play">Your day</a><a href="#campaigns">Stories</a></nav><div className="start-tools"><button className="text-action" onClick={() => void exportSaves()}><Download size={14}/> Export saves</button><button className="text-action" onClick={() => saveFileRef.current?.click()}><Upload size={14}/> Import saves</button><input ref={saveFileRef} type="file" accept="application/json" hidden onChange={importSaves}/><span className="era-tag">GULABGANJ · 2001</span><button className="button button-primary home-nav-play" onClick={() => { startCampaign(selectedCampaign.id); setShowCampaigns(false); setTab('tapri'); }}>Play <ArrowRight size={15}/></button></div></div>
    <section className="start-hero home-hero" id="home" data-story-reveal><div className="hero-copy"><span className="eyebrow">A LITTLE TOWN. A VERY BIG KETTLE.</span><h1>The kettle is on.<br/>The town is <em>waking.</em></h1><p>You’re Aman. Raghu Kaka has handed you the keys to Lakshmi Tea Stall. Five days to keep the chai flowing, earn the mohalla’s trust and help your corner face a changing town.</p><div className="hero-actions"><button className="button button-primary button-large" onClick={() => { startCampaign(selectedCampaign.id); setShowCampaigns(false); setTab('tapri'); }}>Play <ArrowRight size={18}/></button><a className="button button-quiet" href="#how-to-play">Show me the day <ChevronRight size={16}/></a>{game && <button className="button button-quiet" onClick={() => setShowCampaigns(false)}>Return to saved story</button>}</div><div className="hero-meta"><span><CalendarDays size={15}/> 5 in-game days</span><span><Coffee size={15}/> A few cups at a time</span><span><Users size={15}/> Six lanes to wander</span></div></div><div className="hero-art home-scene"><div className="hero-sun"/><img className="home-cast" src="/assets/lakshmi-stall-v2.jpg" alt="Aman and Raghu Kaka share a quiet morning over a copper kettle at Lakshmi Tea Stall"/><span className="painted-shop-sign" lang="hi">लक्ष्मी टी स्टॉल</span><span className="steam steam-one"/><span className="steam steam-two"/><div className="hero-caption">Gulabganj · 2001</div><span className="scene-sound">♨ &nbsp; the kettle sings</span></div></section>
    <div className="scroll-cue"><span/> THE SHUTTERS ARE OPEN. COME ON IN.</div>
    <section className="story-intro story-beat" id="stories" data-story-reveal><div className="story-copy-home"><span className="eyebrow">ONE STALL · A WHOLE MOHALLA</span><h2>Morning finds its way<br/>to Lakshmi Tea Stall.</h2><p>The shutters roll up. Milk warms in the pot. A spoon taps the glass. Outside, Gulabganj is carrying a hundred stories past your counter.</p><p>Raghu Kaka trusts you with the tapri. Meet the neighbours, learn what matters to them and decide what sort of place this will be.</p></div><div className="story-vignettes"><article><span className="vignette-icon">♨</span><small>BEHIND THE COUNTER</small><h3>Keep the kettle singing.</h3><p>Set a price. Mind the milk. Find your rhythm.</p></article><article><span className="vignette-icon">✦</span><small>OUT IN THE LANE</small><h3>People remember.</h3><p>Old friends, new rivals, familiar faces.</p></article><article><span className="vignette-icon">〰</span><small>WHEN TROUBLE BREWS</small><h3>Pick your side.</h3><p>A bazaar at risk. A cricket team. A monsoon.</p></article></div></section>
    <section className="map-chapter" data-story-reveal><div className="map-chapter-copy"><span className="eyebrow">THE WHOLE TOWN IS YOUR BOARD</span><h2>Step out.<br/>See who needs you.</h2><p>Choose a place on Gulabganj’s painted map. Walk Aman along the lane. Every stop brings a face, a small moment, and a choice that can change the day.</p><a className="chapter-link" href="#campaigns">Pick a story to follow <ArrowRight size={16}/></a></div><figure className="map-chapter-art"><img src="/assets/gulabganj-board-map-v3.jpg" alt="Hand-painted board map of Gulabganj, its tea stall, bazaar, chowk and winding roads"/><figcaption><span>AMANKA SAFAR</span><span>01—06 · GULABGANJ</span></figcaption></figure></section>
    <section className="how-section" id="how-to-play" data-story-reveal><div><span className="eyebrow">A DAY AT A GLANCE</span><h2>Plan. Pour.<br/>Wander. Remember.</h2><p>Four quick turns make one day. Make a little money, meet the mohalla, then see what stayed with you.</p><button className="button button-primary" onClick={() => { startCampaign(selectedCampaign.id); setShowCampaigns(false); setTab('tapri'); }}>Try your first day <ArrowRight size={17}/></button></div><div className="day-path">{[{label:'SUBAH',name:'Stock the stall',icon:'☀'}, {label:'DUKAAN KHULI',name:'Serve the chai',icon:'♨'}, {label:'GULABGANJ',name:'Choose your move',icon:'⌖'}, {label:'SHAAM',name:'See what changed',icon:'☾'}].map((step,i)=><article className="day-step" key={step.label}><span className="day-step-icon">{step.icon}</span><span className="day-step-number">0{i+1}</span><div><small>{step.label}</small><strong>{step.name}</strong></div></article>)}</div></section>
    <section className="campaign-section" id="campaigns" data-story-reveal><div className="section-heading"><div><span className="eyebrow">SIX LANES LEAVE THE CHOWK</span><h2>Which story is calling?</h2></div><span className="section-note">Five days. Your kind of ending.</span></div><div className="campaign-grid">{campaigns.map((item, i) => <button key={item.id} className={`campaign-card ${selectedCampaign.id === item.id ? 'selected' : ''}`} onClick={() => setSelectedCampaign(item)} aria-pressed={selectedCampaign.id === item.id}><div className={`campaign-art art-${i+1}`}><span>{['🏘️','🏏','💐','🫖','✏️','🌧️'][i]}</span><small>{`STORY 0${i+1}`}</small></div><div className="campaign-card-copy"><span className="campaign-theme">{item.theme}</span><h3>{item.title}</h3><p>{item.tagline}</p><span className="campaign-select">{savedGames[item.id] ? <><Save size={13}/> {savedGames[item.id].phase === 'complete' ? 'Play again' : `Back to day ${savedGames[item.id].day}`} <ChevronRight size={14}/></> : selectedCampaign.id === item.id ? <><Check size={14}/> This one</> : <>Follow this lane <ChevronRight size={14}/></>}</span></div></button>)}</div><div className="selection-bar"><div><span className="eyebrow">YOUR FIRST STORY</span><strong>{selectedCampaign.title}</strong><span className="selection-ambition">{savedGames[selectedCampaign.id] && savedGames[selectedCampaign.id].phase !== 'complete' ? `Saved · Day ${savedGames[selectedCampaign.id].day} of 5` : selectedCampaign.ambition.title}</span></div><button className="button button-primary" onClick={() => { startCampaign(selectedCampaign.id); setShowCampaigns(false); }}>Begin this story <ArrowRight size={17}/></button></div></section>
    <footer className="start-footer"><span>ONE TAPRI. FIVE DAYS. A HUNDRED STORIES.</span><span>Come in. The chai is ready.</span></footer>
  </main>;

  if (!content || !health || !ending) return null;
  const phaseIndex = ['morning', 'operate', 'explore', 'closing', 'complete'].indexOf(game.phase);
  const advance = () => {
    if (game.phase === 'explore' && !game.decisions.some((decision) => decision.day === game.day)) {
      setToast('Make today’s story choice before closing the day.');
      return;
    }
    dispatch({ type: 'ADVANCE_PHASE' });
  };
  const localVisit = (character: string) => {
    dispatch({ type: 'LOCAL_VISIT', character, relationship: { warmth: 1, trust: 1 }, note: `You made time to visit ${character}. They seem glad you came by.` });
    setToast(`A little goodwill with ${character}.`);
  };
  const minorInteraction = (character: string) => {
    dispatch({ type: 'MINOR_INTERACTION', character, relationship: { warmth: 1 }, note: `A quick word with ${character} before the day moves on.` });
    setToast(`A quick moment with ${character}.`);
  };

  const selectedLocation = locations.find((location) => location.id === selectedLocationId) ?? locations[1];
  const pawnLocationId = typeof game.flags.lastVisitedLocation === 'string' ? game.flags.lastVisitedLocation : 'tapri';
  const pawnLocation = locations.find((location) => location.id === pawnLocationId) ?? locations[0];
  const activeLane = laneRouteBetween(pawnLocation.id, selectedLocation.id);
  const currentDecisionMade = game.decisions.some((decision) => decision.day === game.day);
  const canTravel = game.phase === 'explore' && game.actionsRemaining > 1 && game.day >= selectedLocation.unlockDay && !game.flags[`visited:${selectedLocation.id}:day${game.day}`] && pawnLocation.id !== selectedLocation.id;
  const travelToSelected = () => {
    if (!canTravel) return;
    const note = `You walked from ${pawnLocation.name} to ${selectedLocation.name}. ${selectedLocation.scene}`;
    dispatch({ type: 'LOCAL_VISIT', character: selectedLocation.character, relationship: { warmth: 1, trust: 1 }, note, locationId: selectedLocation.id });
    setToast(`Aman reached ${selectedLocation.name}.`);
  };
  const toggleStoryPane = () => { setStoryPaneOpen((open) => !open); if (window.matchMedia('(max-width: 760px)').matches) setActionPaneOpen(false); };
  const toggleActionPane = () => { setActionPaneOpen((open) => !open); if (window.matchMedia('(max-width: 760px)').matches) setStoryPaneOpen(false); };

  return <main className="game-shell">
    <header className="game-header"><div className="brand-mark compact"><span className="brand-icon">☕</span><span className="brand-name"><span>TAPRI TALES</span><small className="brand-script" lang="hi">गुलाबगंज · २००१</small></span></div><div className="header-centre"><span className="era-tag">GULABGANJ · 2001</span><span className="header-divider"/><span className="day-label">DAY {game.day} <span>OF 5</span></span></div><div className="header-actions"><button className="icon-button" title="Choose another campaign" onClick={() => setShowCampaigns(true)}><Map size={17}/></button><button className="icon-button" title="Save game" onClick={() => { void useGameStore.getState().persist(); setToast('Your story is saved.'); }}><Save size={17}/></button><button className="icon-button" title="Export all campaign saves" onClick={() => void exportSaves()}><Download size={17}/></button><button className="icon-button" title="Import campaign saves" onClick={() => saveFileRef.current?.click()}><Upload size={17}/></button><button className="icon-button" title="Help" onClick={() => setToast('Three actions each day. Serving chai is a separate activity. Every choice has a trade-off.')}><CircleHelp size={17}/></button></div></header>
    <div className={`game-layout ${tab === 'town' ? 'board-play-layout' : ''}`}><aside className="left-rail" style={{display: tab === 'town' && !storyPaneOpen ? 'none' : undefined}}><div className="campaign-chip"><span className="eyebrow">AAJ KA KISSA</span><strong>{campaign.title}</strong><span>{campaign.ambition.title}</span></div><nav className="main-nav"><button className={tab === 'tapri' ? 'active' : ''} onClick={() => setTab('tapri')}><Store size={17}/> Dukaan</button><button className={tab === 'town' ? 'active' : ''} onClick={() => setTab('town')}><MapPin size={17}/> Gali</button><button className={tab === 'diary' ? 'active' : ''} onClick={() => setTab('diary')}><NotebookPen size={17}/> Roznamcha</button></nav>{tab === 'town' && storyPaneOpen && <section className="board-story-panel"><span className="eyebrow">KISSA {String(game.day).padStart(2,'0')} · GULABGANJ</span><h2>{content.exploreTitle}</h2><p className="board-campaign-line">{campaign.title} <span>·</span> {campaign.ambition.title}</p><p className="board-story-prose">{content.exploreBody}</p><div className="board-cast"><span className="eyebrow">GALI KE LOG</span><div>{campaign.featured.slice(0,3).map((name,index)=><span key={name} className={game.relationships[name] ? 'known' : ''}><i>{index===0?'●':'○'}</i>{name}</span>)}</div></div><div className="story-location"><span className="eyebrow">AMAN YAHAN HAI</span><strong>{pawnLocation.name}</strong></div>{game.lastResult && <div className="board-result"><span className="eyebrow">AB TAK</span><p>{game.lastResult}</p></div>}<div className="board-day-track"><span className="eyebrow">PAANCH DIN</span><div className="day-dots">{[1,2,3,4,5].map((d) => <span key={d} className={d < game.day ? 'past' : d === game.day ? 'current' : ''}/>)}</div><small>Din {game.day} · Gulabganj, 2001</small></div></section>}<div className="rail-bottom"><div className="rail-day"><span className="eyebrow">SAFAR</span><div className="day-dots">{[1,2,3,4,5].map((d) => <span key={d} className={d < game.day ? 'past' : d === game.day ? 'current' : ''}/>)}</div><small>{5-game.day} din baaki</small></div><button className="back-link" onClick={() => setShowCampaigns(true)}><ArrowLeft size={14}/> Kissa badlo</button></div></aside>
      <section className="main-stage"><div className="stage-topline"><div><span className="eyebrow">{phaseLabel(game.phase).toUpperCase()}</span><h1>{tab === 'tapri' ? content.title : tab === 'town' ? 'Around the neighbourhood' : 'The little things that stay'}</h1><p>{tab === 'tapri' ? content.subtitle : tab === 'town' ? 'A town full of familiar faces and unfinished conversations.' : 'A record of the choices, promises and people that shape your days.'}</p></div><div className="action-points"><span className="eyebrow">TODAY’S ACTIONS</span><div className="action-pips">{[1,2,3].map((n) => <span key={n} className={n <= game.actionsRemaining ? 'available' : ''}/>)}</div><small>{game.actionsRemaining} remaining</small></div></div>
        {tab === 'tapri' && <>
          <GameCanvas campaignId={game.campaignId} phase={game.phase}/>
          <div className="phase-progress">{['Subah','Dukaan Khuli','Gulabganj','Dukaan Band'].map((label, i) => <div key={label} className={`phase-step ${i <= phaseIndex ? 'reached' : ''} ${i === phaseIndex ? 'now' : ''}`}><span>{i+1}</span><small>{label}</small></div>)}</div>
          {game.phase === 'morning' && <div className="phase-panel"><div className="panel-heading"><div><span className="eyebrow">PHASE 01 · PLAN YOUR DAY</span><h2>Before the first cup.</h2><p>{content.morning}</p></div><div className="phase-icon"><Coffee size={22}/></div></div><div className="stock-grid">{stockOffers.map((offer) => <StockButton key={offer.item} label={offer.label} qty={offer.quantity} cost={offer.cost} stock={game.inventory[offer.item] ?? 0} disabled={game.actionsRemaining <= 1 || game.cash < offer.cost} onBuy={() => dispatch({type:'BUY_STOCK',item:offer.item,quantity:offer.quantity,cost:offer.cost})}/>)}</div><MenuPriceDesk prices={game.prices} campaignId={game.campaignId} reputation={game.reputation} operations={game.operations} actionsRemaining={game.actionsRemaining} onSetPrice={(itemId, price) => { dispatch({type:'SET_PRICE', itemId, price}); setToast('The new menu price is set.'); }}/><div className="panel-bottom"><span className="quiet-note">Restock any ingredient or adjust one menu price. Unused actions do not carry over.</span><button className="button button-primary" onClick={advance}>Open the stall <ArrowRight size={16}/></button></div></div>}
          {game.phase === 'operate' && <div className="phase-panel"><div className="panel-heading"><div><span className="eyebrow">PHASE 02 · SERVE THE NEIGHBOURHOOD</span><h2>The kettle is on.</h2><p>The morning crowd is gathering. Get the chai right, and the day starts well.</p></div><div className="phase-icon"><Coffee size={22}/></div></div>{game.flags[`chaiPlayedDay${game.day}`] ? <div className="played-banner"><Check size={18}/><span>{game.lastResult ?? 'The morning service is complete.'}</span></div> : game.inventory.milk < 3 || game.inventory.tea < 3 || game.inventory.sugar < 3 ? <div className="played-banner"><Package size={18}/><span>Not enough milk, tea leaves, or sugar for a full service. You can still move on and recover tomorrow.</span></div> : <ChaiMaster onComplete={(quality, served, wasted) => { dispatch({type:'CHAI_RESULT',quality,served,wasted}); setToast('Morning service settled.'); }}/>}<div className="panel-bottom"><span className="quiet-note">A short skill challenge · Assisted play is always available.</span><button className="button button-primary" onClick={advance}>Head into the bazaar <ArrowRight size={16}/></button></div></div>}
          {game.phase === 'explore' && <div className="phase-panel"><div className="panel-heading"><div><span className="eyebrow">PHASE 03 · {content.exploreTitle.toUpperCase()}</span><h2>{content.decision.title}</h2><p>{content.decision.body}</p></div><div className="phase-icon"><Users size={22}/></div></div><div className="story-copy">{content.exploreBody}</div><div className="decision-list">{content.decision.options.map((option) => <button key={option.id} className="decision-card" disabled={game.actionsRemaining < 1 || game.decisions.some((d) => d.day === game.day)} onClick={() => { choose(option); setToast(option.response); }}><div className="decision-main"><strong>{option.title}</strong><p>{option.description}</p><ChevronRight size={18}/></div><div className="tradeoffs"><div className="tradeoff-hit"><span>HITS</span>{option.hits.map((hit) => <small key={hit}>+ {hit}</small>)}</div><div className="tradeoff-miss"><span>MISSES</span>{option.misses.map((miss) => <small key={miss}>− {miss}</small>)}</div></div></button>)}</div>{game.decisions.some((d) => d.day === game.day) && <div className="played-banner"><Check size={17}/><span>You have made today’s decision. Its consequences will unfold.</span></div>}<div className="local-visit-row"><span className="eyebrow">A MOMENT TO CONNECT</span><div><button className="text-action" disabled={game.minorInteractionUsed} onClick={() => minorInteraction(campaign.featured[0])}><MessageCircle size={14}/> Quick word with {campaign.featured[0]} · Free</button><button className="text-action" disabled={game.actionsRemaining <= 1} onClick={() => localVisit(campaign.featured[1] ?? campaign.featured[0])}><MapPin size={14}/> Visit {campaign.featured[1] ?? campaign.featured[0]} · 1 action</button></div></div><div className="panel-bottom"><span className="quiet-note">Choices are permanent. The diary keeps track.</span><button className="button button-primary" onClick={advance}>Close for the day <ArrowRight size={16}/></button></div></div>}
          {game.phase === 'closing' && <div className="phase-panel closing-panel"><div className="panel-heading"><div><span className="eyebrow">PHASE 04 · REFLECT</span><h2>And that’s today.</h2><p>{content.closing}</p></div><div className="phase-icon"><NotebookPen size={22}/></div></div><div className="closing-summary"><div><span>Cash in hand</span><strong>₹{game.cash}</strong></div><div><span>Reputation</span><strong>{game.reputation}<small>/100</small></strong></div><div><span>Regulars’ loyalty</span><strong>{game.loyalty}<small>/100</small></strong></div></div>{game.lastResult && <div className="played-banner"><Sparkles size={17}/><span>{game.lastResult}</span></div>}<div className="journal-line">“{game.journal[game.journal.length-1]}”</div><div className="panel-bottom"><span className="quiet-note">Daily running costs: ₹8</span><button className="button button-primary" onClick={() => dispatch({type:'END_DAY'})}>{game.day === 5 ? 'See how it ends' : 'Wake up to tomorrow'} <ArrowRight size={16}/></button></div></div>}
          {game.phase === 'complete' && <div className="phase-panel ending-panel"><div className="ending-stamp">{ending.label}</div><span className="eyebrow">DAY FIVE · ANJAAM</span><h2>{ending.title}</h2><p>{ending.body}</p><div className="ending-metrics">{Object.entries(health).map(([key,value]) => <div key={key}><span>{key}</span><strong>{value}</strong><div className="metric-track"><i style={{width:`${value}%`}}/></div></div>)}</div><div className="ending-ambition"><Sparkles size={18}/><div><span className="eyebrow">{ambitionOutcome?.title.toUpperCase()}</span><strong>{game.ambitionTitle}</strong><small>{ambitionOutcome?.body}</small></div></div><button className="button button-primary" onClick={() => { setShowCampaigns(true); setSelectedCampaign(campaigns.find(c=>c.id!==campaign.id) ?? campaigns[0]); }}>Play another story <ArrowRight size={16}/></button></div>}
        </>}
        {tab === 'town' && <div className="town-view board-view board-play-view">
          <div className="board-heading"><div><span className="eyebrow">GULABGANJ · DAY {game.day}</span><h2>{game.phase === 'explore' ? 'Chalo, agla mod.' : 'Gali abhi jaag rahi hai.'}</h2><p>Kissa dekho. Aman ko chalao.</p></div><div className="board-pane-controls"><button className="shop-tab" aria-expanded={storyPaneOpen} onClick={toggleStoryPane}>{storyPaneOpen ? 'Kissa · band' : 'Kissa · kholo'}</button><button className="shop-tab" aria-expanded={actionPaneOpen} onClick={toggleActionPane}>{actionPaneOpen ? 'Faisla · band' : 'Faisla · kholo'}</button><span className="board-turn">{game.actionsRemaining} CHAAL</span></div></div>
          <div className="board-phase-track" aria-label={`Day ${game.day} phase: ${phaseLabel(game.phase)}`}>{[{name:'Subah',phase:'morning'},{name:'Dukaan',phase:'operate'},{name:'Bazaar',phase:'explore'},{name:'Shaam',phase:'closing'}].map((step,index)=><div key={step.phase} className={`${phaseIndex===index?'current':''} ${phaseIndex>index?'past':''}`}><i>{phaseIndex>index?'✓':`0${index+1}`}</i><span>{step.name}</span></div>)}</div>
          <div className="town-map board-map board-map-play" aria-label="Top-down illustrated board map of Gulabganj">
            <svg className="board-routes" viewBox="0 0 1000 500" preserveAspectRatio="none" aria-hidden="true"><path className="route-underlay" d="M150 400 C190 365 255 320 235 265 C215 210 175 185 190 140 C260 165 350 270 440 285 C500 245 590 170 710 85 M440 285 C525 345 640 420 750 415 C810 390 835 320 860 265 M710 85 C790 130 840 205 860 265"/><path className="route-dashes" d="M150 400 C190 365 255 320 235 265 C215 210 175 185 190 140 C260 165 350 270 440 285 C500 245 590 170 710 85 M440 285 C525 345 640 420 750 415 C810 390 835 320 860 265 M710 85 C790 130 840 205 860 265"/>{activeLane && <><path className="route-highlight-halo" d={activeLane}/><path className="route-highlight" d={activeLane}/></>}</svg>
            {locations.map((loc,i)=>{const open=game.day>=loc.unlockDay;const visited=Boolean(game.flags[`visited:${loc.id}:day${game.day}`]);const isPawn=pawnLocation.id===loc.id;return <button key={loc.id} style={{left:`${loc.x}%`,top:`${loc.y}%`}} aria-label={`${loc.name}${isPawn?' · Aman is here':''}${open?'':' · opens day '+loc.unlockDay}`} aria-pressed={selectedLocation.id===loc.id} className={`map-pin board-pin ${selectedLocation.id===loc.id?'selected':''} ${open?'':'locked'} ${visited?'visited':''} ${isPawn?'has-pawn':''}`} onClick={()=>setSelectedLocationId(loc.id)}><span>{loc.icon}</span><small>{loc.name}</small><i>{visited?'✓':String(i+1).padStart(2,'0')}</i></button>})}<img className="pawn-token" src="/assets/aman-pawn-v1.png" alt={`Aman’s piece; currently at ${pawnLocation.name}`} style={{left:`${pawnLocation.x}%`,top:`${pawnLocation.y}%`}}/>
            <div className="board-compass">N <span>↑</span></div><div className="board-map-key"><i className="pawn-key">अ</i> {selectedLocation.id === pawnLocation.id ? 'Aman yahan hai' : `Aman → ${selectedLocation.name}`} <span>·</span> Mod chuno</div>
            <div className="shop-door-reveal" key={`shutter-${game.day}`} aria-hidden="true"><span className="shop-door shop-door-left"/><span className="shop-door shop-door-right"/><span className="door-greeting">लक्ष्मी टी स्टॉल <i>·</i> पधारो सा</span></div>
          </div>
          <div className="board-map-footer"><span><i className="legend-open"/> Khula</span><span><i className="legend-visited"/> Dekha</span><span><i className="legend-locked"/> Baad mein</span><span className="map-coordinate">GULABGANJ KI GALI · 2001</span></div>
        </div>}
        {tab === 'diary' && <div className="diary-view"><div className="diary-card"><div className="diary-card-head"><span className="eyebrow">AMAN’S NOTEBOOK · DAY {game.day}</span><NotebookPen size={20}/></div><h2>Things worth remembering.</h2><div className="diary-entries">{game.journal.slice().reverse().map((entry,i)=><div className="diary-entry" key={`${entry}-${i}`}><span className="diary-bullet"/><p>{entry}</p></div>)}</div></div><div className="diary-side"><div className="ambition-card"><span className="eyebrow">YOUR AMBITION</span><Sparkles size={21}/><h3>{game.ambitionTitle}</h3><p>{campaign.ambition.description}</p></div><div className="people-card"><span className="eyebrow">PEOPLE YOU’VE MET</span>{Object.entries(game.relationships).length===0?<p className="empty-note">Your conversations will find a place here.</p>:Object.entries(game.relationships).map(([name,rel])=><div className="person-row" key={name}><span>{name}</span><small>Trust {rel.trust>0?'↑':rel.trust<0?'↓':'—'} · Warmth {rel.warmth>0?'↑':rel.warmth<0?'↓':'—'} · Respect {rel.respect>0?'↑':rel.respect<0?'↓':'—'}</small>{game.memories[name]?.slice(-1).map((memory)=><small className="memory-note" key={memory}>“{memory}”</small>)}</div>)}</div></div></div>}
      </section>
      <aside className={`right-rail ${tab === 'town' ? 'board-action-rail' : ''}`} style={{display: tab === 'town' && !actionPaneOpen ? 'none' : undefined}}>
        {tab === 'town' ? <>
          <div className="board-action-card"><span className="eyebrow">GALI KA MOD · {selectedLocation.id === pawnLocation.id ? 'AMAN YAHAN' : `AMAN · ${pawnLocation.name.toUpperCase()}`}</span><div className="move-card-icon">{selectedLocation.icon}</div><h2>{selectedLocation.name}</h2><p className="move-note">{selectedLocation.note}</p><div className="move-rule"/><span className="eyebrow">YAHAN KA KISSA</span><p className="board-action-scene">{selectedLocation.scene}</p><div className="contact-portrait"><img src={`/assets/portrait-${characterPortraits[selectedLocation.character] ?? 'gudiya'}.jpg`} alt={selectedLocation.character}/><span><small>IS GALI KA CHEHRA</small><strong>{selectedLocation.character}</strong><i>Yahin milenge</i></span></div>{game.day < selectedLocation.unlockDay ? <p className="unlock-note">Din {selectedLocation.unlockDay} par khulega.</p> : <button className="button button-primary move-button" disabled={!canTravel} onClick={travelToSelected}>{pawnLocation.id === selectedLocation.id ? 'Aman yahin hai' : game.flags[`visited:${selectedLocation.id}:day${game.day}`] ? 'Aaj aa chuke' : game.phase !== 'explore' ? 'Bazaar mein khulega' : game.actionsRemaining <= 1 ? 'Ek chaal kisse ke liye' : 'Chalo yahan · 1 chaal'}<ArrowRight size={15}/></button>}{game.phase !== 'explore' && <small className="move-hint">Subah ke baad bazaar khulega.</small>}</div>
          <div className="board-action-card board-choice-card"><span className="eyebrow">AAJ KA FAISLA</span>{currentDecisionMade ? <div className="played-banner"><Check size={16}/><span>Faisla ho gaya. Asar diary mein darj hai.</span></div> : <div className="board-choice-list">{content.decision.options.map((option,index)=><button key={option.id} className="board-choice" disabled={game.phase!=='explore'||game.actionsRemaining<1} onClick={()=>{choose(option);setToast(option.response);}}><span className="choice-number">0{index+1}</span><span><strong>{option.title}</strong><small>{option.description}</small><em>{option.hits.slice(0,1).join(' · ')}{option.misses[0] ? `  /  ${option.misses[0]}` : ''}</em></span><ChevronRight size={16}/></button>)}</div>}{game.phase!=='explore'&&<small className="move-hint">Bazaar ke waqt faisla khulega.</small>}</div>
          <div className="board-resources"><span className="eyebrow">TAPRI KA HAAL</span><div><Wallet size={14}/> ₹{game.cash}<span>·</span><Heart size={14}/> {game.reputation}<span>·</span><Users size={14}/> {game.loyalty}</div></div>
        </> : <><div className="resource-card"><span className="eyebrow">THE DAY’S POSITION</span><div className="resource-row"><span><Wallet size={15}/> Cash</span><strong>₹{game.cash}</strong></div><div className="resource-row"><span><Package size={15}/> Milk</span><strong>{game.inventory.milk}</strong></div><div className="resource-row"><span><Coffee size={15}/> Tea leaves</span><strong>{game.inventory.tea}</strong></div><div className="resource-row"><span>Sugar</span><strong>{game.inventory.sugar ?? 0}</strong></div><div className="resource-row"><span>🥟 Samosas</span><strong>{game.inventory.samosa}</strong></div><div className="resource-divider"/><div className="resource-row"><span><Heart size={15}/> Reputation</span><strong>{game.reputation}</strong></div><div className="resource-row"><span><Users size={15}/> Loyalty</span><strong>{game.loyalty}</strong></div></div><div className="right-note"><span className="eyebrow">A LITTLE REMINDER</span><p>There is no perfect choice. Just the one you can stand behind.</p><span className="note-sign">— Raghu Kaka</span></div><div className="autosave"><Check size={13}/> Progress saves automatically</div></>}
      </aside>
    </div>
    {toast && <div className="toast"><Check size={15}/>{toast}</div>}
    <footer className="game-footer"><span>CHAI. NASHTA. GUPSHUP.</span><span>LAKSHMI TEA STALL · EST. 1979</span></footer>
  </main>;
}

function StockButton({ label, qty, cost, stock, disabled, onBuy }: { label: string; qty: number; cost: number; stock: number; disabled: boolean; onBuy: () => void }) {
  return <button className="stock-button" disabled={disabled} onClick={onBuy}><div><strong>{label}</strong><small>+{qty} · ₹{cost}</small></div><span className="stock-current">{stock} <small>in stock</small></span><span className="stock-add">+</span></button>;
}
