'use client';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Heart, BedDouble, Bath, Car, Ruler } from 'lucide-react';
import { Property, money } from '@/lib/data';
export default function PropertyCard({ p, cur, fav, onFav, cmp, onCmp, active, onSelect }: { p: Property; cur: 'USD'|'CRC'; fav: boolean; onFav: () => void; cmp: boolean; onCmp: () => void; active?: boolean; onSelect?: () => void }) {
  const [i, setI] = useState(0);
  return (<article id={`card-${p.id}`} onMouseEnter={onSelect} className={`group bg-white ${active ? 'ring-2 ring-gold' : ''}`}>
    <div className="relative aspect-[4/3] overflow-hidden">
      <Image src={p.photos[i]} alt={p.name} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
      <span className="absolute left-3 top-3 bg-carbon px-2 py-1 text-xs text-gold">{p.tag}</span>
      <button onClick={onFav} aria-pressed={fav} aria-label="Favorito" className="absolute right-3 top-3 rounded-full bg-warm p-2"><Heart size={16} fill={fav ? '#B8975A' : 'none'} /></button>
      <div className="absolute bottom-3 left-3 flex gap-1">{p.photos.map((_, k) => <button key={k} aria-label={`Foto ${k + 1}`} onClick={() => setI(k)} className={`h-2 w-2 rounded-full ${k === i ? 'bg-gold' : 'bg-warm/70'}`} />)}</div>
      <Link href={`/propiedades/${p.slug}`} className="absolute bottom-3 right-3 bg-warm px-3 py-2 text-sm opacity-0 transition-opacity group-hover:opacity-100 focus:opacity-100">Ver propiedad</Link></div>
    <div className="space-y-2 p-5"><p className="font-serif text-2xl">{money(p.priceUSD, cur)}{p.op === 'alquiler' && <span className="text-sm"> /mes</span>}</p>
      <h3 className="font-medium">{p.name}</h3><p className="text-sm text-carbon/60">{p.location}, Costa Rica</p>
      <p className="flex gap-4 text-sm text-carbon/70"><span className="flex items-center gap-1"><Ruler size={14} />{p.m2.toLocaleString()} m²</span><span className="flex items-center gap-1"><BedDouble size={14} />{p.beds}</span><span className="flex items-center gap-1"><Bath size={14} />{p.baths}</span><span className="flex items-center gap-1"><Car size={14} />{p.parking}</span></p>
      <label className="flex items-center gap-2 text-xs"><input type="checkbox" checked={cmp} onChange={onCmp} /> Comparar</label></div></article>);
}
