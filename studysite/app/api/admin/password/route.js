import { guard } from '@/lib/auth';
import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { q } from '@/lib/db'; import { session } from '@/lib/auth';
export async function POST(req) { const g = await guard(); if (g) return g;
  const s = await session(); const { current, next, username } = await req.json().catch(() => ({}));
  const [u] = await q('SELECT * FROM users WHERE id=?', [s?.uid]);
  if (!u || !(await bcrypt.compare(String(current || ''), u.pass_hash))) return NextResponse.json({ error: 'Current password is wrong.' }, { status: 400 });
  if (String(next || '').length < 10) return NextResponse.json({ error: 'New password must be at least 10 characters.' }, { status: 400 });
  const un = String(username || u.username).trim().slice(0, 60) || u.username;
  await q('UPDATE users SET pass_hash=?, username=?, must_change=0 WHERE id=?', [await bcrypt.hash(String(next), 12), un, u.id]);
  return NextResponse.json({ ok: true });
}
