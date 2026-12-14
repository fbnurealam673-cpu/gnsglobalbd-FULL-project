// Pure SEO helpers (no database access here, so it is safe to import anywhere).
export const clip = (s, n) => String(s ?? '').replace(/\s+/g, ' ').trim().slice(0, n);

export function siteUrl(c) {
  const u = String(c?.seo?.siteUrl || '').trim();
  if (/^https?:\/\/[^\s/]+[^\s]*$/i.test(u)) return u.replace(/\/+$/, '');
  return String(process.env.SITE_URL || process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '');
}
export const absUrl = (base, u) => { const v = String(u || '').trim(); if (!v) return undefined; return /^https?:\/\//i.test(v) ? v : base + (v.startsWith('/') ? v : '/' + v); };

// Accepts a bare code or a pasted <meta ... content="CODE"> tag.
export const metaCode = (v) => { const s = String(v || '').trim(); const m = s.match(/content=["']([^"']+)["']/i); return (m ? m[1] : s).replace(/[^\w\-.:]/g, '').slice(0, 120); };
export const gaId = (v) => { const s = String(v || '').trim().toUpperCase(); return /^G-[A-Z0-9]{4,14}$/.test(s) ? s : ''; };
export const gtmId = (v) => { const s = String(v || '').trim().toUpperCase(); return /^GTM-[A-Z0-9]{4,10}$/.test(s) ? s : ''; };

// Hero slides that are safe to show (used by the home page and the social-share image)
export function heroSlides(h, safe) {
  const list = (h.heroSlides || []).map(s => ({ image: safe(s?.image), alt: clip(s?.alt, 200) })).filter(s => s.image);
  if (!list.length && safe(h.heroImage)) list.push({ image: safe(h.heroImage), alt: clip(h.heroImageAlt, 200) });
  return list;
}

// Builds the Next.js metadata object for one page from the admin SEO settings.
export function pageMeta(c, key, fallbackTitle, path, safe) {
  const s = c.seo || {}; const title = clip(s[key + 'Title'], 70); const description = clip(s[key + 'Desc'], 320) || clip(s.description, 320) || undefined;
  const t = title || fallbackTitle; const img = safe(s.ogImage) || heroSlides(c.home, safe)[0]?.image || safe(c.site.logo);
  return {
    title: title ? { absolute: title } : fallbackTitle, description, alternates: { canonical: path },
    openGraph: { title: t, description, url: path, type: 'website', siteName: c.site.name, ...(img ? { images: [{ url: img }] } : {}) },
    twitter: { card: 'summary_large_image', title: t, description, ...(img ? { images: [img] } : {}) },
  };
}
// Safe JSON for <script type="application/ld+json">
export const ld = (o) => JSON.stringify(o).replace(/</g, '\\u003c');
