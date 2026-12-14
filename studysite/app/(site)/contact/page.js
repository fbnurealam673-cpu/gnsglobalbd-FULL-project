import { getContent, safeUrl } from '@/lib/content'; import { pageMeta } from '@/lib/seo';
import ContactForm from '@/components/ContactForm'; import Reveal from '@/components/Reveal';
export const dynamic = 'force-dynamic';
export async function generateMetadata() { return pageMeta(await getContent(), 'contact', 'Contact', '/contact', safeUrl); }
// Accepts a pasted Google Maps <iframe> or embed link; otherwise builds a map from the address.
function mapSrc(c, site) {
  const raw = String(c.mapEmbed || '').trim();
  if (raw) { const m = raw.match(/src=["']([^"']+)["']/i); const u = (m ? m[1] : raw).replace(/&amp;/g, '&'); if (/^https:\/\/(www\.)?google\.com\/maps\//i.test(u)) return u; }
  const a = String(c.mapAddress || site.address || '').trim(); return a ? `https://www.google.com/maps?q=${encodeURIComponent(a)}&z=15&output=embed` : '';
}
export default async function Contact() {
  const { contact: c, site } = await getContent(); const src = c.showMap ? mapSrc(c, site) : '';
  const addr = c.mapAddress || site.address;
  return (<div className="max-w-6xl mx-auto px-4 py-12">
    <div className="grid md:grid-cols-2 gap-10">
      <Reveal variant="left"><h1 className="text-4xl font-extrabold text-brand">{c.title}</h1><p className="mt-3">{c.intro}</p>
        <ul className="mt-6 space-y-3">{[['📞', site.phone, `tel:${site.phone}`], ['✉️', site.email, `mailto:${site.email}`], ['📍', site.address]].map(([i, t, h], k) => <li key={k} className="flex gap-3 items-center bg-white border rounded-xl p-3"><span className="w-10 h-10 rounded-full bg-brand/10 grid place-items-center">{i}</span>{h ? <a href={h}>{t}</a> : t}</li>)}</ul></Reveal>
      <Reveal variant="right"><div className="border rounded-2xl p-6 shadow-sm bg-white"><ContactForm ok={c.successMsg} /></div></Reveal></div>
    {src && <Reveal className="mt-12"><div className="flex flex-wrap justify-between items-end gap-3 mb-4"><h2 className="text-2xl font-bold text-brand">{c.mapTitle}</h2>
      <a href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(addr)}`} target="_blank" rel="noopener noreferrer" className="bg-brand text-white rounded-full px-5 py-2 text-sm font-semibold">Get directions ↗</a></div>
      <div className="rounded-2xl overflow-hidden border shadow-lg"><iframe title="Map" src={src} className="w-full h-[380px] md:h-[440px] block" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /></div></Reveal>}
  </div>);
}
