import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { q } from './db';
const key = () => { if (!process.env.JWT_SECRET) throw new Error('JWT_SECRET is missing in .env'); return new TextEncoder().encode(process.env.JWT_SECRET); };
export const sign = (p, exp = '8h') => new SignJWT(p).setProtectedHeader({ alg: 'HS256' }).setExpirationTime(exp).sign(key());
async function read(name, role) {
  const t = cookies().get(name)?.value; if (!t) return null;
  try { const p = (await jwtVerify(t, key())).payload; return p.role === role ? p : null; } catch { return null; }
}
export const session = () => read('sid', 'admin');
export const studentSession = () => read('stu', 'student');
export async function guard() { return (await session()) ? null : NextResponse.json({ error: 'unauthorized' }, { status: 401 }); }
export const ipOf = (req) => (req.headers.get('x-real-ip') || req.headers.get('x-forwarded-for') || 'x').split(',')[0].trim();
export const cookieOpts = (maxAge) => ({ httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge });
export async function throttled(ip) {
  const [{ n }] = await q('SELECT COUNT(*) n FROM login_attempts WHERE ip=? AND created_at > NOW() - INTERVAL 15 MINUTE', [ip]);
  return n >= 8;
}
