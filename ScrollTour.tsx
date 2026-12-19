'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
// Coloca frames en /public/tour/frame-001.jpg ... frame-NNN.jpg y ajusta FRAMES. Sin frames se usan las fotos de respaldo.
const FRAMES = 120;
const STEPS = ['Vista aérea de la propiedad','Acercamiento a la fachada','Entrada principal','Sala de estar','Cocina moderna','Habitación principal','Terraza y piscina'];
const FALLBACK = ['photo-1613490493576-7fde63acd811','photo-1600596542815-ffad4c1539a9','photo-1600585154340-be6161a56a0c','photo-1600607687939-ce8a6c25118c','photo-1600566753190-17f0baa2a6c3','photo-1512917774080-9991f1c4c750','photo-1582268611958-ebfd161ef9cf'].map(i => `https://images.unsplash.com/${i}?auto=format&fit=crop&w=1800&q=75`);
export default function ScrollTour() {
  const root = useRef<HTMLDivElement>(null); const cv = useRef<HTMLCanvasElement>(null); const [step, setStep] = useState(0); const [seq, setSeq] = useState<boolean | null>(null);
  useEffect(() => { fetch('/tour/frame-001.jpg', { method: 'HEAD' }).then(r => setSeq(r.ok)).catch(() => setSeq(false)); }, []);
  useEffect(() => { if (seq === null || !root.current) return; gsap.registerPlugin(ScrollTrigger);
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches; const urls = seq ? Array.from({ length: FRAMES }, (_, i) => `/tour/frame-${String(i + 1).padStart(3, '0')}.jpg`) : FALLBACK;
    const imgs = urls.map(u => { const im = new Image(); im.src = u; return im; }); const ctx = cv.current!.getContext('2d')!;
    const draw = (i: number) => { const im = imgs[i], c = cv.current!; if (!im?.complete) return; c.width = innerWidth; c.height = innerHeight; const r = Math.max(c.width / im.width, c.height / im.height); ctx.drawImage(im, (c.width - im.width * r) / 2, (c.height - im.height * r) / 2, im.width * r, im.height * r); };
    imgs[0].onload = () => draw(0);
    const st = ScrollTrigger.create({ trigger: root.current, start: 'top top', end: reduce ? '+=100%' : '+=500%', pin: true, scrub: 0.5, onUpdate: s => { draw(Math.min(urls.length - 1, Math.floor(s.progress * urls.length))); setStep(Math.min(STEPS.length - 1, Math.floor(s.progress * STEPS.length))); } });
    return () => st.kill(); }, [seq]);
  return (<div ref={root} className="relative h-screen bg-carbon text-warm"><canvas ref={cv} className="h-full w-full" aria-label="Recorrido por una residencia de lujo" />
    <div className="absolute inset-0 bg-carbon/30" /><p key={step} className="absolute bottom-20 left-8 max-w-md font-serif text-4xl transition-opacity duration-700 md:left-16 md:text-6xl">{STEPS[step]}</p></div>);
}
