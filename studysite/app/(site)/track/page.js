import { q } from '@/lib/db'; import { STATUSES } from '@/lib/status';
export const dynamic = 'force-dynamic';
export const metadata = { title: 'Track application', robots: { index: false, follow: false } };
export default async function Track({ searchParams }) {
  const id = String(searchParams?.id || '').trim().toUpperCase().slice(0, 20); let a = null;
  if (id) a = (await q('SELECT status,admin_note,country,visa_type,created_at FROM applications WHERE tracking_id=?', [id]))[0];
  const steps = STATUSES.slice(0, 5); const idx = a ? steps.indexOf(a.status) : -1;
  return (<div className="max-w-2xl mx-auto px-4 py-12"><h1 className="text-3xl font-extrabold text-brand">Track your application</h1>
    <form className="flex gap-2 mt-5"><input name="id" defaultValue={id} placeholder="Tracking ID, e.g. MSA-1A2B3C4D" className="border rounded-lg px-3 py-2 flex-1" /><button className="bg-brand text-white rounded-lg px-5 font-semibold">Track</button></form>
    {id && !a && <p className="mt-6 text-red-600">No application found for this tracking ID.</p>}
    {a && <div className="mt-6 border rounded-2xl p-6"><p className="text-sm text-slate-500">{a.country} · {a.visa_type}</p>
      <p className={`text-2xl font-bold mt-1 ${a.status === 'Rejected' ? 'text-red-600' : 'text-brand'}`}>{a.status}</p>
      <div className="grid grid-cols-5 gap-2 mt-5 text-center text-xs">{steps.map((s, i) => <div key={s}><div className={`h-2 rounded-full ${i <= idx ? 'bg-brand' : 'bg-slate-200'}`} /><p className="mt-1">{s}</p></div>)}</div>
      {a.admin_note && <p className="mt-5 bg-amber-50 rounded-lg p-3 text-sm">Note from our team: {a.admin_note}</p>}</div>}</div>);
}
