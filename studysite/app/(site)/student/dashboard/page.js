import Link from 'next/link';
import { redirect } from 'next/navigation';
import { studentSession } from '@/lib/auth'; import { q } from '@/lib/db'; import { getContent } from '@/lib/content'; import { STATUSES } from '@/lib/status';
import { ApplyForm, LogoutButton } from '@/components/StudentTools';
export const dynamic = 'force-dynamic';
export const metadata = { title: 'My dashboard', robots: { index: false, follow: false } };

const STEPS = STATUSES.slice(0, 5);
const pill = { Approved: 'bg-emerald-50 text-emerald-700 ring-emerald-200', Rejected: 'bg-red-50 text-red-700 ring-red-200' };
const Ico = ({ d }) => <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>;

export default async function Dash({ searchParams }) {
  const back = '/student/dashboard' + (searchParams?.country ? `?country=${encodeURIComponent(searchParams.country)}&visa=${encodeURIComponent(searchParams.visa || '')}` : '');
  const s = await studentSession(); if (!s) redirect('/?auth=login&next=' + encodeURIComponent(back));
  const [st] = await q('SELECT id,name,email,phone FROM students WHERE id=?', [s.uid]); if (!st) redirect('/?auth=login');
  const apps = await q('SELECT * FROM applications WHERE student_id=? ORDER BY created_at DESC', [st.id]);
  const { finder } = await getContent();
  const countries = finder.countries.map(c => ({ name: c.name, visas: c.visas.map(v => v.type) }));
  const approved = apps.filter(a => a.status === 'Approved').length; const active = apps.filter(a => a.status !== 'Approved' && a.status !== 'Rejected').length;
  const stats = [['Applications', apps.length, 'M9 12h6M9 16h6M17 21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7l5 5v11a2 2 0 0 1-2 2z', 'bg-sky-50 text-sky-600'], ['In progress', active, 'M12 6v6l4 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z', 'bg-amber-50 text-amber-600'], ['Approved', approved, 'M5 13l4 4L19 7', 'bg-emerald-50 text-emerald-600']];
  return (<div className="sd bg-slate-50 min-h-[70vh]"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" />
    <div className="max-w-6xl mx-auto px-4 py-8 sm:py-10 space-y-6">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand to-sky-500 text-white p-6 sm:p-8 shadow-lg">
        <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-white/10 blur-2xl" />
        <div className="relative flex flex-wrap items-center gap-5">
          <div className="w-16 h-16 rounded-2xl bg-white/20 ring-1 ring-white/30 grid place-items-center text-2xl font-bold">{(st.name || '?')[0].toUpperCase()}</div>
          <div className="min-w-0 flex-1"><p className="text-sm text-white/80">Welcome back</p><h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight truncate">{st.name}</h1>
            <p className="text-sm text-white/80 mt-1 truncate">{st.email}{st.phone ? ` · ${st.phone}` : ''}</p></div>
          <div className="flex flex-wrap gap-2"><a href="#new" className="rounded-xl bg-white text-brand px-4 py-2.5 text-sm font-semibold hover:bg-slate-100 transition">+ New application</a>
            <LogoutButton className="bg-white/15 text-white ring-1 ring-white/30 hover:bg-white/25" /></div></div></section>

      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">{stats.map(([l, n, d, c]) => <div key={l} className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5 flex items-center gap-4">
        <div className={`w-12 h-12 rounded-xl grid place-items-center ${c}`}><Ico d={d} /></div><div><div className="text-3xl font-extrabold tracking-tight text-slate-900 leading-none">{n}</div><div className="text-sm text-slate-500 mt-1.5">{l}</div></div></div>)}</section>

      <div className="grid lg:grid-cols-5 gap-6 items-start">
        <section className="lg:col-span-3 bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3"><h2 className="text-lg font-bold text-slate-900">My applications</h2><Link href="/track" className="text-sm font-semibold text-brand hover:underline">Track by ID</Link></div>
          {!apps.length && <div className="mt-5 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center"><div className="text-4xl">🎓</div><p className="font-semibold text-slate-800 mt-2">No applications yet</p><p className="text-sm text-slate-500 mt-1">Fill in the form to submit your first application.</p><a href="#new" className="inline-block mt-4 rounded-xl bg-brand text-white px-5 py-2.5 text-sm font-semibold">Start now</a></div>}
          <div className="mt-5 space-y-4">{apps.map(a => { const idx = STEPS.indexOf(a.status); return (<article key={a.id} className="rounded-2xl border border-slate-200 p-4 sm:p-5 hover:border-brand/40 hover:shadow-md transition">
            <div className="flex flex-wrap items-start justify-between gap-3"><div><p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Tracking ID</p><p className="font-bold text-slate-900 tracking-wide">{a.tracking_id}</p></div>
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ring-1 ${pill[a.status] || 'bg-sky-50 text-brand ring-sky-200'}`}>{a.status}</span></div>
            <p className="mt-2 text-sm text-slate-600">{a.country} · {a.visa_type}{a.university ? ` · ${a.university}` : ''}</p>
            {a.status !== 'Rejected' && <div className="mt-4 grid grid-cols-5 gap-1.5">{STEPS.map((x, i) => <div key={x}><div className={`h-1.5 rounded-full ${i <= idx ? 'bg-brand' : 'bg-slate-200'}`} /><p className={`mt-1.5 text-[10px] sm:text-[11px] leading-tight ${i <= idx ? 'text-slate-700 font-medium' : 'text-slate-400'}`}>{x}</p></div>)}</div>}
            {a.admin_note && <p className="mt-4 rounded-xl bg-amber-50 border border-amber-100 px-3.5 py-2.5 text-sm text-amber-900"><b>Note from our team:</b> {a.admin_note}</p>}
            <Link href={`/track?id=${a.tracking_id}`} className="inline-block mt-4 text-sm font-semibold text-brand hover:underline">Track progress →</Link></article>); })}</div></section>

        <section id="new" className="scroll-mt-24 lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5 sm:p-6 lg:sticky lg:top-24">
          <h2 className="text-lg font-bold text-slate-900">New application</h2><p className="text-sm text-slate-500 mt-1">Tell us where you want to study. Our counsellor will review it.</p>
          <ApplyForm countries={countries} preCountry={searchParams?.country} preVisa={searchParams?.visa} /></section>
      </div></div></div>);
}
