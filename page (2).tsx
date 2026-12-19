import { notFound } from 'next/navigation';
import Image from 'next/image';
import { properties, money } from '@/lib/data';
import Mortgage from '@/components/Mortgage';
import ViewTracker from '@/components/ViewTracker';
export function generateStaticParams() { return properties.map(p => ({ slug: p.slug })); }
export function generateMetadata({ params }: { params: { slug: string } }) { const p = properties.find(x => x.slug === params.slug); return { title: p ? `${p.name} en ${p.location} | RAYNET` : 'Propiedad', description: p?.desc }; }
export default function Page({ params }: { params: { slug: string } }) {
  const p = properties.find(x => x.slug === params.slug); if (!p) notFound();
  const sim = properties.filter(x => x.id !== p.id && x.type === p.type).slice(0, 3);
  const wa = `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP}?text=${encodeURIComponent('Me interesa ' + p.name)}`;
  return (<main className="pt-24"><ViewTracker slug={p.slug} /><div className="grid gap-1 md:grid-cols-3">{p.photos.map((s, i) => <div key={i} className="relative aspect-[4/3]"><Image src={s} alt={`${p.name} ${i + 1}`} fill className="object-cover" priority={i === 0} /></div>)}</div>
    <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-3"><div className="lg:col-span-2"><p className="text-sm text-gold">{p.tag} · {p.location}</p><h1 className="font-serif text-5xl">{p.name}</h1><p className="mt-3 font-serif text-3xl">{money(p.priceUSD, 'USD')} · {money(p.priceUSD, 'CRC')}</p>
      <p className="mt-6 max-w-2xl">{p.desc}</p><p className="mt-4 text-sm">{p.m2} m² · {p.beds} hab · {p.baths} baños · {p.parking} parqueos</p>
      <h2 className="mt-12 font-serif text-2xl">Calculadora hipotecaria</h2><Mortgage price={p.priceUSD} /></div>
      <aside className="h-fit bg-sand p-6"><h2 className="font-serif text-2xl">Agente: Valeria Soto</h2><p className="text-sm">Agente ficticia de demostración.</p><a href={wa} className="mt-4 block bg-carbon py-3 text-center text-warm">WhatsApp</a><a href="/#contacto" className="mt-2 block border border-carbon py-3 text-center">Agendar visita</a></aside></div>
    <section className="mx-auto max-w-7xl px-6 pb-20"><h2 className="font-serif text-3xl">Propiedades similares</h2><ul className="mt-4 list-disc pl-5">{sim.map(s => <li key={s.id}><a className="underline" href={`/propiedades/${s.slug}`}>{s.name}</a></li>)}</ul></section></main>);
}
