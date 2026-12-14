import { guard } from '@/lib/auth';
import { NextResponse } from 'next/server';
import { q } from '@/lib/db'; import { postData, postCols } from '@/lib/posts';
export const dynamic = 'force-dynamic';
export async function GET(_, { params }) { const g = await guard(); if (g) return g; await postCols(); const [p] = await q('SELECT * FROM posts WHERE id=?', [Number(params.id)]); return p ? NextResponse.json(p) : NextResponse.json({ error: 'not found' }, { status: 404 }); }
export async function PUT(req, { params }) { const g = await guard(); if (g) return g;
  const d = await postData(await req.json().catch(() => ({}))); const cols = Object.keys(d);
  await q(`UPDATE posts SET ${cols.map(c => c + '=?').join(',')} WHERE id=?`, [...cols.map(c => d[c]), Number(params.id)]);
  return NextResponse.json({ ok: true });
}
export async function DELETE(_, { params }) { const g = await guard(); if (g) return g; await q('DELETE FROM posts WHERE id=?', [Number(params.id)]); return NextResponse.json({ ok: true }); }
