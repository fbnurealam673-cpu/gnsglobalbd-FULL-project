import { guard } from '@/lib/auth';
import { NextResponse } from 'next/server';
import { q } from '@/lib/db';
// Images are stored in the MySQL `media` table (LONGBLOB), so they live in the database.
export async function POST(req) { const g = await guard(); if (g) return g;
  const f = (await req.formData()).get('file');
  if (!f || typeof f === 'string' || f.size > 5 * 1024 * 1024) return NextResponse.json({ error: 'File missing or over 5MB' }, { status: 400 });
  const buf = Buffer.from(await f.arrayBuffer()); const m = buf.subarray(0, 4).toString('hex');
  const mime = m.startsWith('ffd8ff') ? 'image/jpeg' : m === '89504e47' ? 'image/png' : m === '47494638' ? 'image/gif' : buf.subarray(8, 12).toString() === 'WEBP' ? 'image/webp' : null;
  if (!mime) return NextResponse.json({ error: 'Only JPG, PNG, WEBP, GIF images allowed' }, { status: 400 });
  try {
    const r = await q('INSERT INTO media(name,mime,size,data) VALUES(?,?,?,?)', [String(f.name || 'image').slice(0, 200), mime, buf.length, buf]);
    return NextResponse.json({ ok: true, id: r.insertId, url: '/api/uploads/' + r.insertId, name: f.name, mime, size: buf.length });
  } catch (e) {
    const big = /max_allowed_packet|packet/i.test(e.message);
    return NextResponse.json({ error: big ? 'Database refused this file size. Raise max_allowed_packet to 16M in my.ini and restart MySQL.' : 'Could not save the image.' }, { status: 500 });
  }
}
