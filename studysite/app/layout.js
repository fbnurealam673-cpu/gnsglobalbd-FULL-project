import './globals.css';
import { getContent, safeUrl } from '@/lib/content';
import { siteUrl, clip, metaCode, heroSlides } from '@/lib/seo';
export const dynamic = 'force-dynamic';
export async function generateMetadata() {
  const c = await getContent(); const s = c.seo; const name = c.site.name || 'Malaysia Study Abroad';
  let base; try { base = new URL(siteUrl(c)); } catch { base = new URL('http://localhost:3000'); }
  const title = clip(s.homeTitle, 70) || name; const description = clip(s.description, 320) || undefined;
  const img = safeUrl(s.ogImage) || heroSlides(c.home, safeUrl)[0]?.image || safeUrl(c.site.logo); const icon = safeUrl(s.favicon);
  const bing = metaCode(s.bing);
  return {
    metadataBase: base, applicationName: name, title: { default: title, template: `%s | ${name}` }, description,
    openGraph: { siteName: name, type: 'website', locale: 'en_US', title, description, ...(img ? { images: [{ url: img }] } : {}) },
    twitter: { card: 'summary_large_image', title, description, ...(img ? { images: [img] } : {}) },
    robots: s.indexing === false ? { index: false, follow: false } : { index: true, follow: true },
    verification: { google: metaCode(s.gsc) || undefined, ...(bing ? { other: { 'msvalidate.01': bing } } : {}) },
    ...(icon ? { icons: { icon } } : {}),
  };
}
export default async function Root({ children }) {
  const c = await getContent(); const t = c.theme;
  const f = encodeURIComponent(t.font).replace(/%20/g, '+');
  return (<html lang="en"><head>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link href={`https://fonts.googleapis.com/css2?family=${f}:wght@400;500;600;700;800&display=swap`} rel="stylesheet" />
    <style dangerouslySetInnerHTML={{ __html: `:root{--brand:${/^#[0-9a-f]{6}$/i.test(t.brand) ? t.brand : '#0b3a9e'};--accent:${/^#[0-9a-f]{6}$/i.test(t.accent) ? t.accent : '#fbbf24'};--font:'${t.font.replace(/[^\w ]/g, '')}'}` }} />
  <noscript><style>{`.rv{opacity:1!important;transform:none!important}`}</style></noscript>
  </head><body>{children}</body></html>);
}
