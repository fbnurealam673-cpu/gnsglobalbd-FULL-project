import Link from 'next/link';
export default function PostCard({ p }) {
  return (<Link href={`/blog/${p.slug}`} className="block bg-white border rounded-2xl overflow-hidden h-full hover:shadow-lg transition-shadow">
    {p.image ? <img src={p.image} alt={p.image_alt || p.title} loading="lazy" className="w-full aspect-[16/9] object-cover" /> : <div className="w-full aspect-[16/9] bg-gradient-to-br from-brand to-sky-400" />}
    <div className="p-4"><div className="flex items-center gap-3 text-xs"><span className="bg-sky-50 text-brand rounded px-2 py-1">{p.category}</span><span className="text-slate-500">{p.read_min} min read</span></div>
      <div className="flex justify-between gap-3 mt-3"><h3 className="font-bold text-lg leading-snug">{p.title}</h3><span className="text-slate-500">↗</span></div>
      <p className="text-sm text-slate-600 mt-2 line-clamp-2">{p.excerpt}</p></div></Link>);
}
