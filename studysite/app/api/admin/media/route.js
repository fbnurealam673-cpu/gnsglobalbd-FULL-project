import { guard } from '@/lib/auth';
import { NextResponse } from 'next/server';
import { q } from '@/lib/db';
export const dynamic = 'force-dynamic';
export async function GET() { const g = await guard(); if (g) return g;
  return NextResponse.json(await q('SELECT id,name,mime,size,created_at FROM media ORDER BY id DESC LIMIT 300')); }
export async function DELETE(req) { const g = await guard(); if (g) return g;
  const { id } = await req.json().catch(() => ({})); await q('DELETE FROM media WHERE id=?', [Number(id)]); return NextResponse.json({ ok: true }); }
