'use client';
import { useState } from 'react';
export default function Mortgage({ price }: { price: number }) {
  const [down, setDown] = useState(20), [rate, setRate] = useState(7), [yrs, setYrs] = useState(25);
  const loan = price * (1 - down / 100), r = rate / 1200, n = yrs * 12; const pay = r ? loan * r / (1 - Math.pow(1 + r, -n)) : loan / n;
  const c = 'border p-2 w-full';
  return (<div className="mt-4 grid max-w-xl gap-4"><label>Prima (%)<input type="number" className={c} value={down} onChange={e => setDown(+e.target.value)} /></label><label>Tasa anual (%)<input type="number" step=".1" className={c} value={rate} onChange={e => setRate(+e.target.value)} /></label><label>Plazo (años)<input type="number" className={c} value={yrs} onChange={e => setYrs(+e.target.value)} /></label>
    <p className="font-serif text-3xl" aria-live="polite">${Math.round(pay).toLocaleString('en-US')} / mes</p></div>);
}
