import { NextResponse } from 'next/server';
export async function POST() { const r = NextResponse.json({ ok: true }); r.cookies.set('stu', '', { path: '/', maxAge: 0 }); return r; }
