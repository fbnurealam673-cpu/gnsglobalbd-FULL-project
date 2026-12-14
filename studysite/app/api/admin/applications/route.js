import { guard } from '@/lib/auth';
import { NextResponse } from 'next/server';
import { q } from '@/lib/db'; import { STATUSES } from '@/lib/status';
export const dynamic = 'force-dynamic';
export async function GET() { const g = await guard(); if (g) return g; return NextResponse.json(await q('SELECT a.*, s.name, s.email, s.phone FROM applications a JOIN students s ON s.id=a.student_id ORDER BY a.created_at DESC LIMIT 300')); }
export async function PUT(req) { const g = await guard(); if (g) return g;
  const b = await req.json().catch(() => ({}));
  if (!STATUSES.includes(b.status)) return NextResponse.json({ error: 'invalid status' }, { status: 400 });
  await q('UPDATE applications SET status=?, admin_note=? WHERE id=?', [b.status, String(b.admin_note || '').slice(0, 500), Number(b.id)]);
  return NextResponse.json({ ok: true });
}
