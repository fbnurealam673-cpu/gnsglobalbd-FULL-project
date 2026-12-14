import { NextResponse } from 'next/server';
import { q } from '@/lib/db'; import { ipOf } from '@/lib/auth';
const hits = globalThis._hits || (globalThis._hits = new Map());
export async function POST(req) {
  const ip = ipOf(req), now = Date.now(); const a = (hits.get(ip) || []).filter(t => now - t < 3600e3);
  if (a.length >= 5) return NextResponse.json({ error: 'rate' }, { status: 429 });
  hits.set(ip, [...a, now]);
  const b = await req.json().catch(() => ({}));
  if (b.website) return NextResponse.json({ ok: true });
  const s = (v, n) => String(v || '').slice(0, n).trim();
  if (!s(b.name, 120) || !/^\S+@\S+\.\S+$/.test(s(b.email, 160)) || !s(b.message, 3000)) return NextResponse.json({ error: 'invalid' }, { status: 400 });
  await q('INSERT INTO messages(name,email,phone,message) VALUES(?,?,?,?)', [s(b.name, 120), s(b.email, 160), s(b.phone, 40), s(b.message, 3000)]);
  return NextResponse.json({ ok: true });
}
