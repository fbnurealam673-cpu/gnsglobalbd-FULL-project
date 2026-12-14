import { readFile } from 'fs/promises'; import path from 'path';
import { q } from '@/lib/db';
const types = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp', gif: 'image/gif' };
const headers = (t) => ({ 'Content-Type': t, 'Cache-Control': 'public, max-age=31536000, immutable', 'X-Content-Type-Options': 'nosniff' });
export async function GET(_, { params }) {
  const n = params.name;
  if (/^\d{1,10}$/.test(n)) {
    const [m] = await q('SELECT mime,data FROM media WHERE id=?', [Number(n)]);
    return m ? new Response(m.data, { headers: headers(m.mime) }) : new Response('Not found', { status: 404 });
  }
  // legacy files uploaded before images moved into the database
  if (!/^[a-f0-9]{24}\.(jpg|jpeg|png|webp|gif)$/.test(n)) return new Response('Not found', { status: 404 });
  try { return new Response(await readFile(path.join(process.env.UPLOAD_DIR || path.join(process.cwd(), 'uploads'), n)), { headers: headers(types[n.split('.')[1]]) }); }
  catch { return new Response('Not found', { status: 404 }); }
}
