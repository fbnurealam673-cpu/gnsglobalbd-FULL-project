import { guard } from '@/lib/auth';
import { NextResponse } from 'next/server';
import { q } from '@/lib/db';
export const dynamic = 'force-dynamic';
export async function GET() { const g = await guard(); if (g) return g; return NextResponse.json(await q('SELECT * FROM messages ORDER BY created_at DESC LIMIT 200')); }
export async function DELETE(req) { const g = await guard(); if (g) return g; const { id } = await req.json(); await q('DELETE FROM messages WHERE id=?', [Number(id)]); return NextResponse.json({ ok: true }); }
