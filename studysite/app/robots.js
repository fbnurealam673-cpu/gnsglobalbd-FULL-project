import { getContent } from '@/lib/content'; import { siteUrl } from '@/lib/seo';
export const dynamic = 'force-dynamic';
export default async function robots() {
  const c = await getContent(); const b = siteUrl(c);
  if (c.seo.indexing === false) return { rules: [{ userAgent: '*', disallow: '/' }] };
  return { rules: [{ userAgent: '*', allow: ['/', '/api/uploads/'], disallow: ['/admin', '/api/', '/student/', '/track'] }], sitemap: `${b}/sitemap.xml`, host: b };
}
