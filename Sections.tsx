'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import CountUp from './CountUp';
const cats = [['Casas de lujo',0],['Apartamentos',1],['Terrenos',2],['Frente al mar',3],['Locales comerciales',4],['Fincas',5],['Alquileres vacacionales',6]] as const;
const ids = ['photo-1613490493576-7fde63acd811','photo-1512917774080-9991f1c4c750','photo-1500382017468-9049fed747ef','photo-1507525428034-b723cf961d3e','photo-1497366216548-37526070297c','photo-1500076656116-558758c991c1','photo-1582268611958-ebfd161ef9cf'];
export function Categories() {
  return (<section className="flex h-[70vh] flex-col md:flex-row">{cats.map(([n, i]) => (
    <a key={n} href="#propiedades" className="group relative flex-1 overflow-hidden transition-all duration-700 md:hover:flex-[3] focus:flex-[3]" style={{ background: `url(https://images.unsplash.com/${ids[i]}?auto=format&fit=crop&w=900&q=70) center/cover` }}>
      <span className="absolute inset-0 bg-carbon/50 transition-colors group-hover:bg-carbon/20" /><span className="absolute bottom-6 left-6 font-serif text-2xl text-warm">{n}</span></a>))}</section>);
}
function useForm(table: string) {
  const [state, setState] = useState<'idle'|'ok'|'err'>('idle'); const [err, setErr] = useState('');
  const submit = async (e: React.FormEvent<HTMLFormElement>) => { e.preventDefault(); const d = Object.fromEntries(new FormData(e.currentTarget)) as any; delete d.photos;
    if (!/^\S+@\S+\.\S+$/.test(d.email)) { setErr('Escribe un correo válido.'); setState('err'); return; }
    if (!/^[+\d\s-]{8,}$/.test(d.phone)) { setErr('Escribe un teléfono de al menos 8 dígitos.'); setState('err'); return; }
    const { supabase } = await import('@/lib/supabase');
    if (supabase) { const { error } = await supabase.from(table).insert(d); if (error) { setErr('No se pudo enviar. Inténtalo de nuevo.'); setState('err'); return; } }
    else { const k = `raynet-demo-${table}`; localStorage.setItem(k, JSON.stringify([...(JSON.parse(localStorage.getItem(k) || '[]')), d])); }
    setState('ok'); (e.target as HTMLFormElement).reset(); };
  return { state, err, submit };
}
const inp = 'w-full border-b border-carbon/40 bg-transparent py-3 text-sm';
export function Owners() {
  const { state, err, submit } = useForm('valuation_requests');
  return (<section id="vender" className="bg-sand px-6 py-24"><div className="mx-auto max-w-3xl"><h2 className="font-serif text-4xl">Tu propiedad merece una presentación extraordinaria.</h2>
    <form onSubmit={submit} className="mt-10 grid gap-5 md:grid-cols-2">
      {[['name','Nombre'],['phone','Teléfono'],['email','Correo electrónico'],['location','Ubicación'],['lot','Tamaño del terreno (m²)'],['price','Precio estimado (USD)']].map(([n, l]) => <input key={n} name={n} placeholder={l} aria-label={l} required className={inp} />)}
      <select name="type" aria-label="Tipo de propiedad" className={inp}>{['Casa','Apartamento','Terreno','Finca','Local comercial'].map(t => <option key={t}>{t}</option>)}</select>
      <input type="file" name="photos" multiple accept="image/*" aria-label="Fotografías" className={inp} />
      <textarea name="description" placeholder="Descripción" aria-label="Descripción" className={inp + ' md:col-span-2'} />
      <button className="bg-carbon px-6 py-3 text-warm md:col-span-2">Solicitar valoración</button>
      {state === 'ok' && <p role="status" className="md:col-span-2">Solicitud enviada. Un agente te contactará en menos de 24 horas.</p>}{state === 'err' && <p role="alert" className="md:col-span-2 text-red-700">{err}</p>}</form></div></section>);
}
export function About() {
  const T = [['Propiedades vendidas',412],['Clientes satisfechos',380],['Años de experiencia',15],['Propiedades disponibles',64]] as const;
  const test = [['Camila R.','Nos acompañaron en cada paso de la compra.'],['Daniel M.','Vendimos en seis semanas, por encima del precio esperado.'],['Sofía L.','Atención impecable y mucha transparencia.']];
  const [t, setT] = useState(0);
  return (<section id="nosotros" className="mx-auto max-w-7xl px-6 py-24"><h2 className="font-serif text-4xl">Nosotros</h2>
    <p className="mt-4 max-w-2xl">RAYNET REAL ESTATE nació para acercar a compradores, propietarios e inversionistas a las mejores propiedades de Costa Rica. Misión: asesorar con honestidad. Visión: ser la referencia de lujo en el país. (Contenido ficticio de demostración.)</p>
    <div className="mt-12 grid grid-cols-2 gap-8 md:grid-cols-4">{T.map(([l, n]) => <div key={l}><p className="font-serif text-5xl text-gold"><CountUp to={n} /></p><p className="text-sm">{l}</p></div>)}</div>
    <div className="mt-20 text-center"><motion.blockquote key={t} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="font-serif text-3xl">“{test[t][1]}”</motion.blockquote><p className="mt-3 text-sm">{test[t][0]} · Testimonio de demostración · ★★★★★</p>
      <div className="mt-4 flex justify-center gap-2">{test.map((_, i) => <button key={i} aria-label={`Testimonio ${i + 1}`} onClick={() => setT(i)} className={`h-2 w-8 ${i === t ? 'bg-gold' : 'bg-sand'}`} />)}</div></div></section>);
}
export function Contact() {
  const { state, err, submit } = useForm('inquiries');
  const faq = [['¿Cómo agendo una visita?','Completa el formulario o escríbenos por WhatsApp.'],['¿Aceptan colones y dólares?','Sí, los precios pueden verse en ambas monedas.'],['¿Cobran por la valoración?','No, la valoración inicial es gratuita.']];
  return (<section id="contacto" className="bg-carbon px-6 py-24 text-warm"><div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2"><div><h2 className="font-serif text-4xl">Contacto</h2>
    <p className="mt-4 text-sm">hola@raynet-demo.cr · Lun–Vie 8:00–18:00, Sáb 9:00–13:00<br />Oficina: Escazú, San José (dirección ficticia)</p>
    <div className="mt-8">{faq.map(([q, a]) => <details key={q} className="border-b border-warm/20 py-3"><summary className="cursor-pointer">{q}</summary><p className="mt-2 text-sm text-warm/70">{a}</p></details>)}</div></div>
    <form onSubmit={submit} className="grid gap-4"><input name="name" required placeholder="Nombre" aria-label="Nombre" className={inp} /><input name="email" placeholder="Correo" aria-label="Correo" className={inp} /><input name="phone" placeholder="Teléfono" aria-label="Teléfono" className={inp} /><textarea name="message" required placeholder="Mensaje" aria-label="Mensaje" className={inp} />
      <button className="bg-gold py-3 text-carbon">Agendar visita</button>{state === 'ok' && <p role="status">Mensaje enviado. Te responderemos pronto.</p>}{state === 'err' && <p role="alert" className="text-red-300">{err}</p>}</form></div></section>);
}
