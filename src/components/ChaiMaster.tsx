import { useMemo, useState, type ChangeEvent } from 'react';
import { Coffee, RotateCcw } from 'lucide-react';

const targets = [72, 64, 80];
interface Props { onComplete: (quality: number, served: number, wasted: number) => void }
export default function ChaiMaster({ onComplete }: Props) {
  const [cup, setCup] = useState(0);
  const [pour, setPour] = useState(60);
  const [scores, setScores] = useState<number[]>([]);
  const score = useMemo(() => Math.max(0, 100 - Math.abs(pour - targets[cup]) * 2), [pour, cup]);
  const finished = cup >= targets.length;
  const lockCup = () => {
    const next = [...scores, score];
    setScores(next);
    if (next.length === targets.length) {
      const average = Math.round(next.reduce((a, b) => a + b, 0) / next.length);
      const wasted = next.filter((s) => s < 55).length;
      onComplete(average, 3 - wasted, wasted);
      setCup(targets.length);
    } else {
      setCup(cup + 1);
      setPour(60);
    }
  };
  const reset = () => { setCup(0); setPour(60); setScores([]); };
  if (finished) return <div className="mini-result"><div className="result-icon"><Coffee size={26}/></div><h3>Chai is on its way.</h3><p>Your three cups have been served. The day’s customers have had their first taste.</p><button className="button button-secondary" onClick={reset}><RotateCcw size={15}/> Play again</button></div>;
  return <div className="chai-game">
    <div className="mini-game-top"><div><span className="eyebrow">ARCADE · CHAI MASTER</span><h3>Get the pour just right.</h3></div><span className="cup-count">CUP {cup + 1} / 3</span></div>
    <div className="cup-stage chai-stage"><div className="chai-kettle" aria-hidden="true">🫖</div><div className="pour-jet" key={`${cup}-${pour}`} aria-hidden="true"/><div className="glass-cup"><i className="cup-steam steam-a"/><i className="cup-steam steam-b"/><div className="chai-fill" style={{ height: `${pour}%` }}/><div className="cup-shine"/><span className="chai-bubble bubble-a"/><span className="chai-bubble bubble-b"/></div><div className="pour-copy"><strong>{pour}%</strong><span>Pour level</span></div></div>
    <div className="pour-control"><div className="range-label"><span>Light</span><span>Strong</span></div><input aria-label="Chai pour level" type="range" min="30" max="100" value={pour} onChange={(e: ChangeEvent<HTMLInputElement>) => setPour(Number(e.target.value))}/><div className="hint">Find the balance. A little too much or too little changes the cup.</div></div>
    <div className="mini-game-footer"><div className="cup-dots">{targets.map((_, i) => <span key={i} className={i < scores.length ? 'done' : i === cup ? 'current' : ''}/>)}</div><button className="button button-primary" onClick={lockCup}>Pour this cup <Coffee size={16}/></button></div>
  </div>;
}
