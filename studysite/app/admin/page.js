import { redirect } from 'next/navigation';
import { session } from '@/lib/auth'; import { q } from '@/lib/db';
import AdminApp from '@/components/admin/AdminApp';
export const dynamic = 'force-dynamic';
export default async function Admin() {
  const s = await session(); if (!s) redirect('/admin/login');
  const [u] = await q('SELECT username,must_change FROM users WHERE id=?', [s.uid]);
  return <AdminApp username={u?.username || 'admin'} mustChange={!!u?.must_change} />;
}
