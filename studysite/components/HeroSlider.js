'use client';
import { useEffect, useRef, useState } from 'react';
// Auto-playing hero image slider with clickable dots. Pauses on hover / touch / hidden tab.
export default function HeroSlider({ slides, interval = 4, auto = true }) {
  const n = slides.length; const [i, setI] = useState(0); const [hold, setHold] = useState(false); const x0 = useRef(null);
  useEffect(() => {
    if (!auto || n < 2 || hold) return;
    if (typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => { if (!document.hidden) setI(v => (v + 1) % n); }, Math.min(30, Math.max(2, Number(interval) || 4)) * 1000);
    return () => clearInterval(t);
  }, [auto, n, hold, interval, i]);
  const go = (d) => setI(v => (v + d + n) % n);
  return (<div className="anim-float relative w-full aspect-[16/10] rounded-3xl shadow-2xl overflow-hidden bg-white" role="region" aria-roledescription="carousel" aria-label="Photo slider"
    onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}
    onTouchStart={e => { x0.current = e.touches[0].clientX; setHold(true); }}
    onTouchEnd={e => { const d = e.changedTouches[0].clientX - (x0.current ?? 0); if (x0.current !== null && Math.abs(d) > 40 && n > 1) go(d < 0 ? 1 : -1); x0.current = null; setHold(false); }}>
    {slides.map((s, k) => <img key={k} src={s.image} alt={s.alt || ''} loading={k === 0 ? 'eager' : 'lazy'} fetchPriority={k === 0 ? 'high' : undefined} decoding="async" aria-hidden={k !== i}
      className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-out ${k === i ? 'opacity-100' : 'opacity-0'}`} />)}
    {n > 1 && <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-0.5 rounded-full bg-slate-900/35 backdrop-blur px-2 py-1" role="tablist" aria-label="Choose slide">
      {slides.map((_, k) => <button key={k} type="button" role="tab" aria-selected={k === i} aria-label={`Slide ${k + 1} of ${n}`} onClick={() => setI(k)} className="p-1.5 group">
        <span className={`block h-2 rounded-full transition-all duration-300 ${k === i ? 'w-6 bg-white' : 'w-2 bg-white/60 group-hover:bg-white/90'}`} /></button>)}</div>}
  </div>);
}
