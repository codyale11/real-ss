'use client';
import { useEffect, useRef } from 'react';
import L from 'leaflet';
import { Property, money } from '@/lib/data';
export default function MapView({ items, cur, onSelect }: { items: Property[]; cur: 'USD'|'CRC'; onSelect: (id: string) => void }) {
  const el = useRef<HTMLDivElement>(null); const map = useRef<L.Map>(); const layer = useRef<L.LayerGroup>();
  useEffect(() => { if (!el.current || map.current) return; map.current = L.map(el.current).setView([9.75, -84.3], 8);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '© OpenStreetMap' }).addTo(map.current); layer.current = L.layerGroup().addTo(map.current);
    return () => { map.current?.remove(); map.current = undefined; }; }, []);
  useEffect(() => { layer.current?.clearLayers(); items.forEach(p => L.marker([p.lat, p.lng], { icon: L.divIcon({ className: '', html: `<div class="price-pin">${money(p.priceUSD, cur)}</div>` }) })
    .bindPopup(`<strong>${p.name}</strong><br>${p.location} · ${p.beds} hab · ${p.m2} m²<br><a href="/propiedades/${p.slug}">Ver propiedad</a>`).on('click', () => onSelect(p.id)).addTo(layer.current!)); }, [items, cur, onSelect]);
  return <div ref={el} className="h-[560px] w-full" role="region" aria-label="Mapa de propiedades" />;
}
