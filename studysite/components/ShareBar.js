'use client';
import { useState } from 'react';
export default function ShareBar({ title }) {
  const [ok, setOk] = useState(false); const url = () => location.href;
  const open = (b) => window.open(b + encodeURIComponent(url()), '_blank', 'noopener,noreferrer,width=640,height=560');
  const c = 'rounded-full border px-4 py-2 text-sm font-medium hover:bg-brand hover:text-white hover:border-brand transition';
  return (<div className="flex flex-wrap items-center gap-2"><span className="text-sm text-slate-500 mr-1">Share:</span>
    <button className={c} onClick={() => open('https://www.facebook.com/sharer/sharer.php?u=')}>Facebook</button>
    <button className={c} onClick={() => window.open('https://wa.me/?text=' + encodeURIComponent(title + ' ' + url()), '_blank', 'noopener,noreferrer')}>WhatsApp</button>
    <button className={c} onClick={async () => { try { await navigator.clipboard.writeText(url()); setOk(true); setTimeout(() => setOk(false), 2000); } catch {} }}>{ok ? 'Copied ✓' : 'Copy link'}</button></div>);
}
