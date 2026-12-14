import { guard } from '@/lib/auth';
import { NextResponse } from 'next/server';
import { q } from '@/lib/db'; import { postData, slugify } from '@/lib/posts';
export const dynamic = 'force-dynamic';
export async function GET() { const g = await guard(); if (g) return g; return NextResponse.json(await q('SELECT id,title,slug,excerpt,image,status,category,created_at FROM posts ORDER BY created_at DESC')); }
export async function POST(req) { const g = await guard(); if (g) return g;
  const d = await postData(await req.json().catch(() => ({})));
  if (!d.title) return NextResponse.json({ error: 'Title required' }, { status: 400 });
  let slug = slugify(d.title); if ((await q('SELECT id FROM posts WHERE slug=?', [slug])).length) slug += '-' + Date.now();
  const cols = Object.keys(d);
  const r = await q(`INSERT INTO posts(${cols.join(',')},slug) VALUES(${cols.map(() => '?').join(',')},?)`, [...cols.map(c => d[c]), slug]);
  return NextResponse.json({ ok: true, id: r.insertId });
}
