'use client';
import { useEffect, useRef, useState } from 'react';
export default function Counter({ value, suffix = '' }) {
  const end = parseFloat(String(value).replace(/[^\d.]/g, '')) || 0; const [n, setN] = useState(0); const ref = useRef(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) { setN(end); return; }
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; io.disconnect(); const t0 = performance.now(), dur = 1600;
      const tick = (t) => { const p = Math.min(1, (t - t0) / dur); setN(end * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(tick); }; requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el); return () => io.disconnect();
  }, [end]);
  return <span ref={ref}>{Math.round(n).toLocaleString('en-US')}{suffix}</span>;
}
