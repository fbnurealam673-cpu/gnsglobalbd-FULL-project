import { guard } from '@/lib/auth';
import { NextResponse } from 'next/server';
import { q } from '@/lib/db'; import { getContent } from '@/lib/content';
import { gaId, gtmId, metaCode } from '@/lib/seo';
export const dynamic = 'force-dynamic';
export async function GET() { const g = await guard(); if (g) return g; return NextResponse.json(await getContent()); }
export async function PUT(req) { const g = await guard(); if (g) return g;
  const b = await req.json().catch(() => null);
  if (!b || typeof b !== 'object' || Array.isArray(b) || JSON.stringify(b).length > 500000) return NextResponse.json({ error: 'invalid' }, { status: 400 });
  delete b.nav;
  if (b.seo && typeof b.seo === 'object') {
    const s = b.seo, bad = (m) => NextResponse.json({ error: m }, { status: 400 });
    const ga = String(s.ga4 || '').trim(), gtm = String(s.gtm || '').trim();
    if (ga && !gaId(ga)) return bad('Google Analytics ID looks wrong. It should look like G-XXXXXXXXXX.');
    if (gtm && !gtmId(gtm)) return bad('Tag Manager ID looks wrong. It should look like GTM-XXXXXXX.');
    s.ga4 = gaId(ga); s.gtm = gtmId(gtm); s.gsc = metaCode(s.gsc); s.bing = metaCode(s.bing);
    const u = String(s.siteUrl || '').trim(); if (u && !/^https?:\/\/[^\s/]+[^\s]*$/i.test(u)) return bad('Website address must start with https://');
    s.siteUrl = u.replace(/\/+$/, '');
  }
  await q("INSERT INTO settings(k,v) VALUES('content',?) ON DUPLICATE KEY UPDATE v=VALUES(v)", [JSON.stringify(b)]);
  return NextResponse.json({ ok: true });
}
