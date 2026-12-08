import { useMemo, useState } from 'react';
import { ArrowUpRight, TrendingUp } from 'lucide-react';
import { menu } from '../game/content/menu';
import { calculateUnitMargin, estimateDemand } from '../game/engine/economy';

interface Props {
  prices?: Record<string, number>;
  campaignId: string;
  reputation: number;
  operations: number;
  actionsRemaining: number;
  onSetPrice: (itemId: string, price: number) => void;
}

export default function MenuPriceDesk({ prices, campaignId, reputation, operations, actionsRemaining, onSetPrice }: Props) {
  const [itemId, setItemId] = useState(menu[0].id);
  const product = menu.find((item) => item.id === itemId) ?? menu[0];
  const currentPrice = prices?.[product.id] ?? product.price;
  const [draft, setDraft] = useState(currentPrice);
  const price = Number.isFinite(draft) ? draft : currentPrice;
  const forecast = useMemo(() => estimateDemand(product, {
    dayPart: product.demand === 'afternoon' ? 'afternoon' : product.demand === 'all-day' ? 'morning' : product.demand === 'event' ? 'evening' : product.demand,
    weather: campaignId === 'baarish-bawaal' ? 'rain' : 'clear',
    localEvent: campaignId === 'sunday-final' ? 'cricket' : campaignId === 'shaadi-season' ? 'wedding' : campaignId === 'bazaar-changing' ? 'market' : 'none',
    customerPreference: 1,
    sellingPrice: price,
    referencePrice: product.price,
    quality: Math.max(0, Math.min(100, operations + 30)),
    reputation,
    competitorPressure: campaignId === 'chhotu-challenge' ? 0.55 : 0,
  }), [product, price, campaignId, reputation, operations]);
  const priceIsValid = Number.isInteger(draft) && draft >= Math.max(1, Math.ceil(product.price * 0.5)) && draft <= product.price * 2;
  const changed = draft !== currentPrice;
  const changeProduct = (nextId: string) => {
    setItemId(nextId);
    const nextProduct = menu.find((item) => item.id === nextId);
    setDraft(prices?.[nextId] ?? nextProduct?.price ?? 1);
  };

  return <section className="menu-desk" aria-labelledby="menu-desk-title">
    <div className="menu-desk-heading"><div><span className="eyebrow">A SMALL BUSINESS CHOICE</span><h3 id="menu-desk-title">Menu price & demand</h3></div><TrendingUp size={19}/></div>
    <div className="menu-desk-controls">
      <label htmlFor="menu-product">Menu item</label>
      <select id="menu-product" value={product.id} onChange={(event) => changeProduct(event.target.value)}>
        {menu.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
      </select>
      <label htmlFor="menu-price">Selling price · ₹</label>
      <div className="price-edit-row"><input id="menu-price" type="number" min={Math.max(1, Math.ceil(product.price * 0.5))} max={product.price * 2} step={1} value={draft} onChange={(event) => setDraft(Number(event.target.value))}/><button className="button button-secondary" disabled={!changed || !priceIsValid || actionsRemaining <= 1} onClick={() => onSetPrice(product.id, draft)}>Set price <ArrowUpRight size={14}/></button></div>
      <small>Allowed range ₹{Math.max(1, Math.ceil(product.price * 0.5))}–₹{product.price * 2}. Setting a price uses one action; one action stays available for today’s story choice.</small>
    </div>
    <div className="menu-forecast"><div><span>Forecast orders</span><strong>~{forecast.expectedUnits}</strong><small>{forecast.level} day</small></div><div><span>Gross margin</span><strong>₹{calculateUnitMargin(product, price)}</strong><small>per serving before running costs</small></div></div>
    <p className="forecast-explanation">{forecast.explanation.join(' ')}</p>
  </section>;
}
