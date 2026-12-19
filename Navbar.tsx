'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
export default function Navbar() {
  const [solid, setSolid] = useState(false); const [lang, setLang] = useState<'es'|'en'>('es'); const [open, setOpen] = useState(false);
  useEffect(() => { const f = () => setSolid(scrollY > 40); f(); addEventListener('scroll', f); return () => removeEventListener('scroll', f); }, []);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  const L = lang === 'es' ? [['Inicio','/'],['Comprar','/#propiedades'],['Alquilar','/#propiedades'],['Vender','/#vender'],['Nosotros','/#nosotros'],['Contacto','/#contacto'],['Favoritos','/#propiedades']] : [['Home','/'],['Buy','/#propiedades'],['Rent','/#propiedades'],['Sell','/#vender'],['About','/#nosotros'],['Contact','/#contacto'],['Favorites','/#propiedades']];
  return (<header className={`fixed inset-x-0 top-0 z-40 transition-colors duration-500 ${solid ? 'bg-carbon/95 shadow-lg' : 'bg-transparent'} text-warm`}>
    <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4" aria-label="Principal">
      <Link href="/" className="font-serif text-2xl tracking-[.25em]">RAYNET</Link>
      <button className="lg:hidden" aria-expanded={open} onClick={() => setOpen(!open)}>Menú</button>
      <ul className={`${open ? 'flex' : 'hidden'} absolute left-0 top-full w-full flex-col gap-4 bg-carbon p-6 lg:static lg:flex lg:w-auto lg:flex-row lg:items-center lg:bg-transparent lg:p-0 text-sm`}>
        {L.map(([t, h]) => <li key={t}><Link href={h} onClick={() => setOpen(false)} className="hover:text-gold">{t}</Link></li>)}
        <li><button onClick={() => setLang(lang === 'es' ? 'en' : 'es')} className="border border-warm/40 px-2 py-1" aria-label="Cambiar idioma">{lang === 'es' ? 'EN' : 'ES'}</button></li>
        <li><Link href="/#contacto" className="bg-gold px-4 py-2 text-carbon">{lang === 'es' ? 'Agendar visita' : 'Book a visit'}</Link></li>
      </ul></nav></header>);
}
