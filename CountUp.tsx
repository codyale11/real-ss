'use client';
import { useEffect, useRef, useState } from 'react';
export default function CountUp({ to }: { to: number }) {
  const r = useRef<HTMLSpanElement>(null); const [n, setN] = useState(0);
  useEffect(() => { const o = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; o.disconnect(); const t0 = performance.now(); const f = (t: number) => { const k = Math.min(1, (t - t0) / 1500); setN(Math.round(to * k)); if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); }); o.observe(r.current!); return () => o.disconnect(); }, [to]);
  return <span ref={r}>{n}</span>;
}
