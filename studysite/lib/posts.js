import sanitizeHtml from 'sanitize-html';
import { q } from './db';
export const clean = (h) => sanitizeHtml(String(h || ''), { allowedTags: ['h2', 'h3', 'p', 'br', 'b', 'strong', 'i', 'em', 'u', 'ul', 'ol', 'li', 'a', 'img', 'blockquote'], allowedAttributes: { a: ['href'], img: ['src', 'alt'] }, allowedSchemes: ['http', 'https', 'mailto'] });
export const slugify = (t) => String(t).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 80) || 'post-' + Date.now();

// Extra SEO columns. They are created automatically the first time they are needed,
// so no manual database change is required. If the database refuses, the site keeps working without them.
const EXTRA = { image_alt: 200, meta_title: 160, meta_description: 320 };
let have = null;
export async function postCols() {
  if (have) return have;
  try {
    let s = new Set((await q('SHOW COLUMNS FROM posts')).map(x => x.Field));
    for (const [c, n] of Object.entries(EXTRA)) if (!s.has(c)) { try { await q(`ALTER TABLE posts ADD COLUMN ${c} VARCHAR(${n}) NULL`); } catch {} }
    s = new Set((await q('SHOW COLUMNS FROM posts')).map(x => x.Field));
    have = Object.keys(EXTRA).filter(c => s.has(c)); return have;
  } catch { return []; }
}
export const listCols = async () => ['title', 'slug', 'excerpt', 'image', 'category', ...((await postCols()).includes('image_alt') ? ['image_alt'] : [])].join(',');

// The values that are written to the database for a post (only known, trimmed fields).
export async function postData(b) {
  const d = { title: String(b.title || '').slice(0, 255), excerpt: String(b.excerpt || '').slice(0, 500), image: String(b.image || '').slice(0, 250), body: clean(b.body), status: b.status === 'published' ? 'published' : 'draft', category: String(b.category || 'Visa Related').slice(0, 80) };
  for (const c of await postCols()) d[c] = String(b[c] || '').replace(/\s+/g, ' ').trim().slice(0, EXTRA[c]);
  return d;
}
