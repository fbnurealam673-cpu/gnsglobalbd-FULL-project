import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { q } from '@/lib/db'; import { studentSession } from '@/lib/auth';
export async function POST(req) {
  const s = await studentSession(); if (!s) return NextResponse.json({ error: 'Please log in.' }, { status: 401 });
  const b = await req.json().catch(() => ({})); const t = (v, n) => String(v || '').trim().slice(0, n);
  if (!t(b.country, 80) || !t(b.visa_type, 80)) return NextResponse.json({ error: 'Choose a country and visa type.' }, { status: 400 });
  const tid = 'MSA-' + crypto.randomBytes(4).toString('hex').toUpperCase();
  await q('INSERT INTO applications(student_id,tracking_id,country,visa_type,university,course,intake,passport_no,dob,notes) VALUES(?,?,?,?,?,?,?,?,?,?)',
    [s.uid, tid, t(b.country, 80), t(b.visa_type, 80), t(b.university, 160), t(b.course, 160), t(b.intake, 40), t(b.passport_no, 40), t(b.dob, 20), t(b.notes, 2000)]);
  return NextResponse.json({ ok: true, trackingId: tid });
}
