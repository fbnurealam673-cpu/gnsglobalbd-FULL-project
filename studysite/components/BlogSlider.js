'use client';
import { useRef } from 'react';
import PostCard from './PostCard';
export default function BlogSlider({ posts }) {
  const r = useRef(null); const go = (d) => r.current.scrollBy({ left: d * 340, behavior: 'smooth' });
  const b = 'absolute top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white border shadow';
  return (<div className="relative"><button aria-label="Previous" onClick={() => go(-1)} className={b + ' -left-3'}>←</button>
    <div ref={r} className="flex gap-5 overflow-x-auto snap-x scroll-smooth pb-2 [scrollbar-width:none]">{posts.map(p => <div key={p.slug} className="snap-start shrink-0 w-[290px] md:w-[330px]"><PostCard p={p} /></div>)}</div>
    <button aria-label="Next" onClick={() => go(1)} className={b + ' -right-3'}>→</button></div>);
}
