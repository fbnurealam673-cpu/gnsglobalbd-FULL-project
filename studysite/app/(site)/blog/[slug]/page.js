import Link from 'next/link';
import { notFound } from 'next/navigation';
import { q } from '@/lib/db'; import { getContent, safeUrl } from '@/lib/content'; import { postCols, listCols } from '@/lib/posts'; import { siteUrl, absUrl, clip, ld } from '@/lib/seo';
import PostCard from '@/components/PostCard'; import ShareBar from '@/components/ShareBar';
export const dynamic = 'force-dynamic';
const get = async (slug) => (await postCols(), await q("SELECT *, GREATEST(1,CEIL(CHAR_LENGTH(body)/1400)) read_min FROM posts WHERE slug=? AND status='published'", [slug]))[0];
export async function generateMetadata({ params }) {
  const p = await get(params.slug); if (!p) return {};
  const title = clip(p.meta_title, 70) || p.title; const description = clip(p.meta_description, 320) || clip(p.excerpt, 320) || undefined; const img = safeUrl(p.image); const path = `/blog/${p.slug}`;
  return { title: p.meta_title ? { absolute: title } : p.title, description, alternates: { canonical: path },
    openGraph: { title, description, url: path, type: 'article', publishedTime: new Date(p.created_at).toISOString(), ...(img ? { images: [{ url: img, alt: p.image_alt || p.title }] } : {}) },
    twitter: { card: 'summary_large_image', title, description, ...(img ? { images: [img] } : {}) } };
}
export default async function Post({ params }) {
  const p = await get(params.slug); if (!p) notFound();
  const c = await getContent(); const { site } = c; const base = siteUrl(c);
  const article = { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.title, description: p.meta_description || p.excerpt || undefined, image: absUrl(base, safeUrl(p.image)), datePublished: new Date(p.created_at).toISOString(), mainEntityOfPage: `${base}/blog/${p.slug}`, author: { '@type': 'Organization', name: site.name }, publisher: { '@type': 'Organization', name: site.name } };
  const [prev] = await q("SELECT title,slug FROM posts WHERE status='published' AND created_at < ? ORDER BY created_at DESC LIMIT 1", [p.created_at]);
  const [next] = await q("SELECT title,slug FROM posts WHERE status='published' AND created_at > ? ORDER BY created_at ASC LIMIT 1", [p.created_at]);
  const related = await q(`SELECT ${await listCols()},GREATEST(1,CEIL(CHAR_LENGTH(body)/1400)) read_min FROM posts WHERE status='published' AND id<>? ORDER BY (category=?) DESC, created_at DESC LIMIT 3`, [p.id, p.category]);
  return (<div>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld(article) }} />
    <header className="bg-gradient-to-b from-sky-50 to-white border-b"><div className="max-w-3xl mx-auto px-4 pt-10 pb-8">
      <nav className="text-sm text-slate-500 flex flex-wrap gap-2"><Link href="/" className="hover:text-brand">Home</Link>/<Link href="/blog" className="hover:text-brand">Blog</Link>/<Link href={`/blog?cat=${encodeURIComponent(p.category)}`} className="hover:text-brand">{p.category}</Link></nav>
      <span className="inline-block mt-5 bg-brand/10 text-brand text-xs font-semibold rounded-full px-3 py-1">{p.category}</span>
      <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight mt-3">{p.title}</h1>
      {p.excerpt && <p className="text-lg text-slate-600 mt-4">{p.excerpt}</p>}
      <div className="flex items-center gap-3 mt-6 text-sm text-slate-500"><span className="w-9 h-9 rounded-full bg-brand text-white grid place-items-center font-bold">{(site.name || 'A')[0]}</span><span><b className="text-slate-800">{site.name}</b><br />{new Date(p.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })} · {p.read_min} min read</span></div></div></header>
    <article className="max-w-3xl mx-auto px-4 py-8">
      {p.image && <img src={safeUrl(p.image)} alt={p.image_alt || p.title} className="w-full rounded-2xl shadow-lg -mt-2 mb-8 aspect-[16/9] object-cover" />}
      <div className="article" dangerouslySetInnerHTML={{ __html: p.body }} />
      <div className="mt-10 pt-6 border-t flex flex-wrap gap-4 justify-between items-center"><ShareBar title={p.title} /><Link href="/blog" className="text-brand font-semibold text-sm">← All posts</Link></div>
      {(prev || next) && <div className="grid sm:grid-cols-2 gap-4 mt-8">{prev ? <Link href={`/blog/${prev.slug}`} className="border rounded-xl p-4 hover:border-brand hover:shadow transition"><span className="text-xs text-slate-500">← Previous</span><b className="block mt-1">{prev.title}</b></Link> : <span />}
        {next && <Link href={`/blog/${next.slug}`} className="border rounded-xl p-4 hover:border-brand hover:shadow transition text-right"><span className="text-xs text-slate-500">Next →</span><b className="block mt-1">{next.title}</b></Link>}</div>}
    </article>
    {related.length > 0 && <section className="bg-slate-50 py-12 mt-6"><div className="max-w-6xl mx-auto px-4"><h2 className="text-2xl font-bold text-brand mb-6">More articles</h2><div className="grid md:grid-cols-3 gap-6">{related.map(r => <PostCard key={r.slug} p={r} />)}</div></div></section>}
  </div>);
}
