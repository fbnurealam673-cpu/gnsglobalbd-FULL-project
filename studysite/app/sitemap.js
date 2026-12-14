import { q } from '@/lib/db'; import { getContent } from '@/lib/content'; import { siteUrl } from '@/lib/seo';
export const dynamic = 'force-dynamic';
export default async function sitemap() {
  const c = await getContent(); const b = siteUrl(c); const now = new Date();
  const pages = [['/', 1, 'weekly'], ['/student-visa', 0.9, 'monthly'], ['/blog', 0.8, 'daily'], ['/contact', 0.6, 'yearly']].map(([p, priority, changeFrequency]) => ({ url: b + p, lastModified: now, changeFrequency, priority }));
  let posts = []; try { posts = await q("SELECT slug,created_at FROM posts WHERE status='published' ORDER BY created_at DESC LIMIT 5000"); } catch {}
  return [...pages, ...posts.map(p => ({ url: `${b}/blog/${encodeURIComponent(p.slug)}`, lastModified: new Date(p.created_at), changeFrequency: 'monthly', priority: 0.7 }))];
}
