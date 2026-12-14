import { guard } from '@/lib/auth';
import { NextResponse } from 'next/server';
import { q } from '@/lib/db';
export const dynamic = 'force-dynamic';
const one = async (sql) => (await q(sql))[0].n;
export async function GET() { const g = await guard(); if (g) return g;
  const [posts, published, media, students, apps, newApps, msgs] = await Promise.all([
    one('SELECT COUNT(*) n FROM posts'), one("SELECT COUNT(*) n FROM posts WHERE status='published'"), one('SELECT COUNT(*) n FROM media'),
    one('SELECT COUNT(*) n FROM students'), one('SELECT COUNT(*) n FROM applications'), one("SELECT COUNT(*) n FROM applications WHERE status='Submitted'"), one('SELECT COUNT(*) n FROM messages')]);
  const recentApps = await q('SELECT a.id,a.tracking_id,a.country,a.visa_type,a.status,a.created_at,s.name FROM applications a JOIN students s ON s.id=a.student_id ORDER BY a.created_at DESC LIMIT 5');
  const recentMsgs = await q('SELECT id,name,email,message,created_at FROM messages ORDER BY created_at DESC LIMIT 5');
  const recentPosts = await q('SELECT id,title,status,created_at FROM posts ORDER BY created_at DESC LIMIT 5');
  return NextResponse.json({ posts, published, media, students, apps, newApps, msgs, recentApps, recentMsgs, recentPosts });
}
