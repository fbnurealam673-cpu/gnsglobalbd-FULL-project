'use client';
import { useState } from 'react';
export default function AuthForm({ mode, next }) {
  const [err, setErr] = useState(''); const [busy, setBusy] = useState(false); const reg = mode === 'register';
  async function go(e) {
    e.preventDefault(); setErr(''); setBusy(true);
    try {
      const r = await fetch(`/api/student/${mode}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(e.target))) });
      const d = await r.json().catch(() => ({}));
      if (r.ok) location.href = next && /^\/(?!\/)/.test(next) ? next : '/student/dashboard'; else setErr(d.error || 'Something went wrong. Try again.');
    } catch { setErr('Cannot reach the server.'); }
    setBusy(false);
  }
  const c = 'w-full border border-slate-300 rounded-xl px-4 py-3 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20';
  return (<form onSubmit={go} className="space-y-3">
    {reg && <input name="name" required maxLength={120} placeholder="Full name" className={c} />}
    <input name="email" type="email" required placeholder="Email address" autoComplete="email" className={c} />
    {reg && <input name="phone" maxLength={40} placeholder="Phone / WhatsApp" className={c} />}
    <input name="password" type="password" required minLength={reg ? 8 : 1} placeholder={reg ? 'Password (min 8 characters)' : 'Password'} autoComplete={reg ? 'new-password' : 'current-password'} className={c} />
    {err && <p className="text-red-600 text-sm bg-red-50 rounded-lg px-3 py-2">{err}</p>}
    <button disabled={busy} className="w-full bg-brand text-white rounded-xl py-3 font-semibold shadow hover:opacity-90 disabled:opacity-60">{busy ? 'Please wait…' : reg ? 'Create my profile' : 'Log in'}</button></form>);
}
