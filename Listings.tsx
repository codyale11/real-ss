'use client';
import { useEffect, useMemo, useState, useCallback } from 'react';
import dynamic from 'next/dynamic';
import { properties } from '@/lib/data';
import { useFavorites } from '@/lib/useFavorites';
import PropertyCard from './PropertyCard';
const MapView = dynamic(() => import('./MapView'), { ssr: false, loading: () => <div className="h-[560px] animate-pulse bg-sand" /> });
export default function Listings() {
  const [q, setQ] = useState<any>({ op: '', loc: '', type: '', min: '', max: '', beds: '0' }); const [cur, setCur] = useState<'USD'|'CRC'>('USD');
  const [view, setView] = useState<'grid'|'map'>('grid'); const [cmp, setCmp] = useState<string[]>([]); const [sel, setSel] = useState<string>(); const { fav, toggle } = useFavorites(); const [onlyFav, setOnlyFav] = useState(false);
  useEffect(() => { const f = () => { try { setQ((o: any) => ({ ...o, ...JSON.parse(sessionStorage.getItem('raynet-search') || '{}') })); } catch {} }; addEventListener('raynet-search', f); return () => removeEventListener('raynet-search', f); }, []);
  const items = useMemo(() => properties.filter(p => (!q.op || p.op === q.op) && (!q.loc || p.location.toLowerCase().includes(String(q.loc).toLowerCase())) && (!q.type || p.type === q.type) && (!q.min || p.priceUSD >= +q.min) && (!q.max || p.priceUSD <= +q.max) && p.beds >= +(q.beds || 0) && (!onlyFav || fav.includes(p.id))), [q, onlyFav, fav]);
  const select = useCallback((id: string) => { setSel(id); document.getElementById(`card-${id}`)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, []);
  const toggleCmp = (id: string) => setCmp(c => c.includes(id) ? c.filter(x => x !== id) : c.length < 3 ? [...c, id] : c);
  const b = (on: boolean) => `px-4 py-2 text-sm border ${on ? 'bg-carbon text-warm' : 'border-carbon/30'}`;
  return (<section id="propiedades" className="mx-auto max-w-7xl px-6 py-24">
    <h2 className="font-serif text-4xl">Propiedades destacadas</h2><p className="mt-2 text-sm text-carbon/60">Todas las propiedades son ficticias y se muestran con fines de demostración.</p>
    <div className="mt-6 flex flex-wrap items-center gap-3"><button className={b(view === 'grid')} onClick={() => setView('grid')}>Cuadrícula</button><button className={b(view === 'map')} onClick={() => setView('map')}>Mapa</button>
      <button className={b(cur === 'CRC')} onClick={() => setCur(cur === 'USD' ? 'CRC' : 'USD')}>{cur === 'USD' ? 'Ver en colones' : 'Ver en dólares'}</button><button className={b(onlyFav)} onClick={() => setOnlyFav(!onlyFav)}>Favoritos ({fav.length})</button>
      <select aria-label="Operación" value={q.op} onChange={e => setQ({ ...q, op: e.target.value })} className="border p-2 text-sm"><option value="">Todas</option><option value="venta">Venta</option><option value="alquiler">Alquiler</option></select>
      <input aria-label="Ubicación" placeholder="Ubicación" value={q.loc} onChange={e => setQ({ ...q, loc: e.target.value })} className="border p-2 text-sm" /></div>
    {view === 'map' && <div className="mt-6"><MapView items={items} cur={cur} onSelect={select} /></div>}
    <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">{items.map(p => <PropertyCard key={p.id} p={p} cur={cur} fav={fav.includes(p.id)} onFav={() => toggle(p.id)} cmp={cmp.includes(p.id)} onCmp={() => toggleCmp(p.id)} active={sel === p.id} onSelect={() => setSel(p.id)} />)}</div>
    {!items.length && <p className="mt-10">Ninguna propiedad coincide. Amplía el presupuesto o quita algún filtro.</p>}
    {cmp.length > 1 && <div className="mt-12 overflow-x-auto"><table className="w-full text-sm"><caption className="mb-2 text-left font-serif text-2xl">Comparador</caption><tbody>
      {([['Propiedad', (p: any) => p.name], ['Precio', (p: any) => p.priceUSD.toLocaleString('en-US') + ' USD'], ['m²', (p: any) => p.m2], ['Hab.', (p: any) => p.beds], ['Baños', (p: any) => p.baths]] as [string, (p: any) => any][]).map(([l, f]) => <tr key={l} className="border-b"><th className="py-2 text-left">{l}</th>{cmp.map(id => <td key={id}>{f(properties.find(p => p.id === id))}</td>)}</tr>)}</tbody></table></div>}
  </section>);
}
