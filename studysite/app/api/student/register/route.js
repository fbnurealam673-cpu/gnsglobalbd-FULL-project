import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { q } from '@/lib/db'; import { sign, ipOf, cookieOpts, throttled } from '@/lib/auth';
const bad = (error, status = 400) => NextResponse.json({ error }, { status });
export async function POST(req) {
  try {
    const ip = ipOf(req); if (await throttled(ip)) return bad('Too many attempts. Try again later.', 429);
    const b = await req.json().catch(() => ({}));
    const name = String(b.name || '').trim().slice(0, 120), email = String(b.email || '').trim().toLowerCase().slice(0, 160), phone = String(b.phone || '').trim().slice(0, 40), pw = String(b.password || '');
    if (!name || !/^\S+@\S+\.\S+$/.test(email)) return bad('Enter your name and a valid email.');
    if (pw.length < 8) return bad('Password must be at least 8 characters.');
    if ((await q('SELECT id FROM students WHERE email=?', [email])).length) return bad('This email is already registered. Please log in.', 409);
    await q('INSERT INTO login_attempts(ip) VALUES(?)', [ip]);
    const r = await q('INSERT INTO students(name,email,phone,pass_hash) VALUES(?,?,?,?)', [name, email, phone, await bcrypt.hash(pw, 12)]);
    const res = NextResponse.json({ ok: true });
    res.cookies.set('stu', await sign({ uid: r.insertId, role: 'student' }, '7d'), cookieOpts(604800));
    return res;
  } catch (e) { return bad(process.env.NODE_ENV === 'production' ? 'Server error' : e.message, 500); }
}
