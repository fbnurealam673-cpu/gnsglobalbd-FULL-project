import Link from 'next/link';
import { getContent, safeUrl } from '@/lib/content'; import { q } from '@/lib/db'; import { getGoogle } from '@/lib/reviews';
import { pageMeta, heroSlides, siteUrl, absUrl, ld } from '@/lib/seo'; import { listCols } from '@/lib/posts'; import HeroSlider from '@/components/HeroSlider';
import { studentSession } from '@/lib/auth'; import AuthButton from '@/components/AuthButton';
import Finder from '@/components/Finder'; import BlogSlider from '@/components/BlogSlider';
import Reveal from '@/components/Reveal'; import Counter from '@/components/Counter'; import ReviewsSlider from '@/components/ReviewsSlider';
export const dynamic = 'force-dynamic';
export async function generateMetadata() { const c = await getContent(); const m = pageMeta(c, 'home', c.site.name, '/', safeUrl); m.title = { absolute: c.seo.homeTitle || c.site.name }; return m; }
export default async function Home() {
  const c = await getContent(); const { home: h, site, finder, blog } = c;
  const slides = heroSlides(h, safeUrl); const base = siteUrl(c);
  const org = { '@context': 'https://schema.org', '@type': 'EducationalOrganization', name: site.name, url: base, logo: absUrl(base, safeUrl(site.logo)), image: absUrl(base, slides[0]?.image), telephone: site.phone || undefined, email: site.email || undefined, address: site.address || undefined, sameAs: [site.facebook, site.youtube, site.linkedin, site.x, site.instagram, site.tiktok].map(safeUrl).filter(u => /^https?:/.test(u)) };
  const loggedIn = !!(await studentSession());
  let posts = [];
  try { posts = await q(`SELECT ${await listCols()},GREATEST(1,CEIL(CHAR_LENGTH(body)/1400)) read_min FROM posts WHERE status='published' ORDER BY created_at DESC LIMIT 8`); } catch {}
  const google = await getGoogle();
  const reviews = [...(google?.reviews || []), ...h.stories.filter(s => s.text).map(s => ({ src: 'site', rating: 5, ...s }))];
  const tick = [...h.ticker, ...h.ticker, ...h.ticker, ...h.ticker];
  const d = (n) => ({ animationDelay: `${n}ms` });
  const chips = [['🎓', h.features[0]?.title, 'top-6 -left-4 sm:-left-8', '0s'], ['🛡️', h.features[2]?.title, 'bottom-10 -right-2 sm:-right-6', '1.2s'], ['🎧', h.features[3]?.title, '-bottom-5 left-6', '2.4s']];
  return (<div className="overflow-x-clip">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld(org) }} />
    <section className="relative overflow-hidden bg-gradient-to-br from-sky-100 via-white to-white">
      <div className="absolute inset-0 dots opacity-60 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]" />
      <div className="blob absolute -top-24 -right-24 w-[26rem] h-[26rem] rounded-full bg-accent/30 blur-3xl" /><div className="blob2 absolute top-40 -left-32 w-96 h-96 rounded-full bg-sky-300/30 blur-3xl" />
      <div className="relative max-w-6xl mx-auto px-4 pt-12 pb-32 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="anim-rise inline-block text-xs sm:text-sm font-semibold text-brand tracking-wide bg-white/80 border rounded-full px-4 py-1.5 shadow-sm" style={d(0)}>{h.eyebrow}</p>
          <h1 className="anim-rise text-4xl sm:text-5xl md:text-6xl font-extrabold leading-[1.05] mt-4" style={d(120)}>{h.title1}<br /><span className="shimmer">{h.title2}</span></h1>
          <h2 className="anim-rise text-xl sm:text-2xl font-bold mt-5 text-slate-800" style={d(240)}>{h.subtitle}</h2>
          <ul className="mt-5 space-y-2.5">{h.bullets.map((b, i) => <li key={i} className="anim-rise flex gap-3 items-center" style={d(360 + i * 110)}><span className="bg-accent rounded-full w-6 h-6 grid place-items-center text-sm shadow">✓</span>{b}</li>)}</ul>
          <div className="anim-rise mt-8 flex flex-wrap gap-3" style={d(720)}>
            <AuthButton mode="register" loggedIn={loggedIn} className="cta-pulse bg-accent font-semibold rounded-full px-7 py-3.5 shadow-lg hover:-translate-y-0.5 transition">{h.btn1}</AuthButton>
            <Link href="/student-visa" className="border-2 border-brand text-brand rounded-full px-7 py-3 font-semibold hover:bg-brand hover:text-white transition">{h.btn2}</Link></div></div>
        <div className="anim-rise relative" style={d(300)}>
          <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-brand/30 to-accent/40 blur-xl" />
          {slides.length ? <HeroSlider slides={slides} interval={h.heroInterval} auto={h.heroAuto !== false} /> : <div className="anim-float relative aspect-[4/3] rounded-3xl bg-gradient-to-br from-brand to-sky-400 grid place-items-center text-7xl shadow-2xl">✈️</div>}
          {chips.map(([i, t, pos, delay], k) => t && <div key={k} className={`chip absolute ${pos} bg-white rounded-2xl shadow-xl px-4 py-2.5 text-xs sm:text-sm font-semibold flex items-center gap-2`} style={{ animationDelay: delay }}><span className="text-lg">{i}</span>{t}</div>)}
        </div></div>
      <svg className="absolute bottom-0 left-0 w-full text-white" viewBox="0 0 1440 60" preserveAspectRatio="none" height="40"><path fill="currentColor" d="M0 60V30C240 0 480 0 720 25s480 30 720 5v30z" /></svg>
    </section>
    <div className="max-w-6xl mx-auto px-4 -mt-20 relative z-10"><Reveal variant="zoom"><Finder f={finder} /></Reveal></div>
    <div className="bg-brand text-white mt-10 overflow-hidden"><div className="marquee py-3 text-sm font-medium">{tick.map((t, i) => <span key={i} className="mx-8 whitespace-nowrap"><span className="text-accent mr-3">◆</span>{t}</span>)}</div></div>

    {h.stats?.length > 0 && <section className="max-w-6xl mx-auto px-4 mt-12"><div className="grid grid-cols-2 md:grid-cols-4 gap-4">{h.stats.map((s, i) => <Reveal key={i} delay={i * 100} className="lift text-center bg-white border rounded-2xl py-6 px-3">
      <div className="text-3xl sm:text-4xl font-extrabold text-brand"><Counter value={s.value} suffix={s.suffix} /></div><div className="text-sm text-slate-600 mt-1">{s.label}</div></Reveal>)}</div></section>}

    <section className="max-w-6xl mx-auto px-4 mt-12"><div className="bg-white rounded-2xl shadow-lg grid grid-cols-2 md:grid-cols-5 gap-4 p-5 text-center text-sm">
      {h.features.map((f, i) => <Reveal key={i} delay={i * 90} className="group rounded-xl p-2 hover:bg-sky-50 transition"><div className="text-3xl transition group-hover:scale-125 group-hover:-rotate-6">{f.icon}</div>{f.title}</Reveal>)}</div></section>

    <section className="max-w-6xl mx-auto px-4 mt-16"><Reveal><h2 className="text-3xl font-bold text-brand">{h.uniTitle}</h2><p>{h.uniSub}</p></Reveal>
      <div className="grid grid-cols-2 md:grid-cols-6 gap-3 mt-6">{h.universities.map((u, i) => <Reveal key={i} variant="zoom" delay={i * 70} className="lift border rounded-xl p-3 h-24 flex items-center justify-center text-center font-semibold text-sm bg-white">{u.logo ? <img src={safeUrl(u.logo)} alt={u.name} loading="lazy" className="max-h-full" /> : u.name}</Reveal>)}</div></section>

    <section id="why" className="scroll-mt-24 max-w-6xl mx-auto px-4 mt-16 grid md:grid-cols-5 gap-6">
      <Reveal variant="left" className="md:col-span-2 gradbg text-white rounded-2xl p-7 shadow-xl"><h2 className="text-2xl font-bold">{h.whyTitle}</h2>
        <ul className="mt-4 space-y-2.5">{h.why.map((w, i) => <li key={i} className="flex gap-2"><span className="text-accent">✔</span>{w}</li>)}</ul>
        <Link href="/contact" className="inline-block mt-6 bg-accent text-black font-semibold rounded-full px-6 py-2.5 hover:scale-105 transition">{h.whyBtn}</Link>{h.whyImage && <img src={safeUrl(h.whyImage)} alt={h.whyImageAlt || h.whyTitle} loading="lazy" className="mt-5 rounded-xl w-full" />}</Reveal>
      <Reveal variant="right" className="md:col-span-3 rounded-2xl border p-7 bg-white"><h2 className="text-2xl font-bold text-brand">{h.stepsTitle}</h2><p>{h.stepsSub}</p>
        <div className="relative mt-8"><div className="stepline hidden md:block absolute top-7 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-brand to-accent" />
          <div className="relative grid grid-cols-2 md:grid-cols-5 gap-4 text-center text-sm">{h.steps.map((s, i) => <Reveal key={i} delay={i * 130} className="group"><div className="w-14 h-14 mx-auto rounded-full bg-brand text-2xl flex items-center justify-center ring-4 ring-white shadow-lg transition group-hover:scale-110 group-hover:bg-accent">{s.icon}</div><b className="block mt-2 text-brand">{i + 1}</b><div>{s.title}</div></Reveal>)}</div></div></Reveal></section>

    {posts.length > 0 && <Reveal as="section" className="max-w-6xl mx-auto px-4 mt-16"><div className="flex justify-between items-end mb-5"><div><h2 className="text-3xl font-bold text-brand">{blog.title}</h2><p>{blog.sub}</p></div><Link href="/blog" className="text-brand font-semibold text-sm hover:underline">View all →</Link></div><BlogSlider posts={posts} /></Reveal>}

    {reviews.length > 0 && <section id="stories" className="scroll-mt-24 mt-16 bg-gradient-to-b from-slate-50 to-white py-14"><div className="max-w-6xl mx-auto px-4">
      <Reveal className="flex flex-wrap gap-6 justify-between items-end mb-6"><div><h2 className="text-3xl font-bold text-brand">{h.storiesTitle}</h2><p>{h.storiesSub}</p></div>
        {google && <div className="flex items-center gap-4 bg-white border rounded-2xl px-5 py-3 shadow-sm"><div className="text-4xl font-extrabold">{google.rating.toFixed(1)}</div><div><div className="text-amber-400 text-lg leading-none">{'★'.repeat(Math.round(google.rating))}</div><div className="text-xs text-slate-500 mt-1">{google.total} Google reviews</div></div>
          <a href={`https://search.google.com/local/writereview?placeid=${encodeURIComponent(google.placeId)}`} target="_blank" rel="noopener noreferrer" className="ml-2 bg-brand text-white text-xs font-semibold rounded-full px-4 py-2 hover:opacity-90">{h.writeReview}</a></div>}</Reveal>
      <Reveal delay={150}><ReviewsSlider items={reviews} /></Reveal></div></section>}

    <section className="max-w-6xl mx-auto px-4 mt-16"><Reveal variant="zoom" className="gradbg text-white rounded-3xl p-8 sm:p-10 flex flex-wrap gap-6 justify-between items-center shadow-2xl">
      <div><h2 className="text-3xl font-bold">{h.ctaTitle}</h2><p className="mt-1 opacity-90">{h.ctaText}</p><Link href="/contact" className="inline-block mt-5 bg-accent text-black font-semibold rounded-full px-7 py-3 hover:scale-105 transition">{h.ctaBtn}</Link></div>
      <div className="flex gap-4 text-sm"><a href={`https://wa.me/${site.whatsapp}`} className="bg-white/15 hover:bg-white/25 rounded-xl px-4 py-3 transition">WhatsApp<br />{site.phone}</a><a href={site.messenger} className="bg-white/15 hover:bg-white/25 rounded-xl px-4 py-3 transition">Messenger</a></div></Reveal></section>
  </div>);
}
