'use client';
import { useEffect, useState } from 'react';
export function useFavorites() {
  const [fav, setFav] = useState<string[]>([]);
  useEffect(() => { try { setFav(JSON.parse(localStorage.getItem('raynet-fav') || '[]')); } catch {} }, []);
  const toggle = (id: string) => setFav(f => { const n = f.includes(id) ? f.filter(x => x !== id) : [...f, id]; try { localStorage.setItem('raynet-fav', JSON.stringify(n)); } catch {} return n; });
  return { fav, toggle };
}
