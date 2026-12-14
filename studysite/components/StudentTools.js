'use client';
import { useState } from 'react';
export function LogoutButton({ className = '' }) {
  return <button onClick={async () => { await fetch('/api/student/logout', { method: 'POST' }); location.href = '/'; }} className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${className || 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'}`}>
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" /></svg>Log out</button>;
}
const Lb = ({ t, children }) => <label className="block"><span className="block text-xs font-semibold text-slate-600 mb-1.5">{t}</span>{children}</label>;
export function ApplyForm({ countries, preCountry, preVisa }) {
  const [country, setCountry] = useState(preCountry || countries[0]?.name || ''); const [visa, setVisa] = useState(preVisa || '');
  const visas = countries.find(c => c.name === country)?.visas || [];
  const [msg, setMsg] = useState(''); const [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault(); setBusy(true); setMsg('');
    const d = Object.fromEntries(new FormData(e.target)); d.country = country; d.visa_type = visas.includes(visa) ? visa : visas[0];
    const r = await fetch('/api/student/apply', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d) });
    const j = await r.json().catch(() => ({})); setBusy(false);
    if (r.ok) location.href = '/student/dashboard'; else setMsg(j.error || 'Could not submit.');
  }
  const c = 'w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:bg-white focus:border-brand focus:ring-4 focus:ring-brand/10';
  return (<form onSubmit={submit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-4 mt-5">
    <Lb t="Destination country"><select value={country} onChange={e => { setCountry(e.target.value); setVisa(''); }} className={c}>{countries.map(x => <option key={x.name}>{x.name}</option>)}</select></Lb>
    <Lb t="Visa type"><select value={visas.includes(visa) ? visa : visas[0]} onChange={e => setVisa(e.target.value)} className={c}>{visas.map(v => <option key={v}>{v}</option>)}</select></Lb>
    <Lb t="Preferred university"><input name="university" placeholder="e.g. Universiti Malaya" maxLength={160} className={c} /></Lb>
    <Lb t="Course / program"><input name="course" placeholder="e.g. BSc Computer Science" maxLength={160} className={c} /></Lb>
    <Lb t="Intake"><input name="intake" placeholder="e.g. Jan 2027" maxLength={40} className={c} /></Lb>
    <Lb t="Passport number"><input name="passport_no" placeholder="Passport number" maxLength={40} className={c} /></Lb>
    <Lb t="Date of birth"><input name="dob" type="date" className={c} /></Lb>
    <div className="hidden xl:block" />
    <div className="sm:col-span-2 lg:col-span-1 xl:col-span-2"><Lb t="Notes (optional)"><textarea name="notes" placeholder="Anything we should know?" rows={3} maxLength={2000} className={c} /></Lb></div>
    {msg && <p className="sm:col-span-2 lg:col-span-1 xl:col-span-2 text-red-700 text-sm bg-red-50 border border-red-100 rounded-xl px-3.5 py-2.5">{msg}</p>}
    <button disabled={busy} className="sm:col-span-2 lg:col-span-1 xl:col-span-2 bg-brand text-white rounded-xl py-3 text-sm font-semibold shadow-sm hover:opacity-90 disabled:opacity-60 transition">{busy ? 'Submitting…' : 'Submit application'}</button></form>);
}
