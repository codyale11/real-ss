'use client';
import { ChevronDown } from 'lucide-react';
export default function Hero() {
  const go = (e: React.FormEvent<HTMLFormElement>) => { e.preventDefault(); const d = Object.fromEntries(new FormData(e.currentTarget)); sessionStorage.setItem('raynet-search', JSON.stringify(d)); dispatchEvent(new Event('raynet-search')); document.getElementById('propiedades')?.scrollIntoView({ behavior: 'smooth' }); };
  const f = 'bg-transparent border-b border-warm/50 py-2 text-warm text-sm [&>option]:text-carbon';
  return (<section className="relative flex min-h-screen items-end overflow-hidden bg-carbon text-warm">
    <video className="absolute inset-0 h-full w-full object-cover opacity-70" autoPlay muted loop playsInline poster="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=2000&q=75"><source src="/hero.mp4" type="video/mp4" /></video>
    <div className="absolute inset-0 bg-gradient-to-t from-carbon via-carbon/30 to-transparent" />
    <div className="relative mx-auto w-full max-w-7xl px-6 pb-24">
      <h1 className="max-w-3xl font-serif text-5xl leading-tight md:text-7xl">Encuentra el lugar donde comienza tu próxima historia.</h1>
      <p className="mt-5 max-w-xl text-lg text-warm/80">Propiedades extraordinarias en los destinos más exclusivos de Costa Rica.</p>
      <form onSubmit={go} className="glass mt-10 grid gap-4 p-5 md:grid-cols-4 lg:grid-cols-7" aria-label="Buscador">
        <select name="op" className={f}><option value="">Comprar o alquilar</option><option value="venta">Comprar</option><option value="alquiler">Alquilar</option></select>
        <input name="loc" placeholder="Ubicación" className={f + ' placeholder:text-warm/60'} />
        <select name="type" className={f}><option value="">Tipo</option>{['Casa de lujo','Apartamento','Terreno','Frente al mar','Local comercial','Finca','Alquiler vacacional'].map(t => <option key={t}>{t}</option>)}</select>
        <input name="min" type="number" placeholder="Mín. USD" className={f + ' placeholder:text-warm/60'} />
        <input name="max" type="number" placeholder="Máx. USD" className={f + ' placeholder:text-warm/60'} />
        <select name="beds" className={f}><option value="0">Habitaciones</option>{[1,2,3,4,5].map(n => <option key={n} value={n}>{n}+</option>)}</select>
        <button className="bg-gold py-3 text-carbon">Buscar</button></form></div>
    <a href="#propiedades" aria-label="Bajar" className="absolute bottom-6 left-1/2 animate-bounce"><ChevronDown /></a></section>);
}
