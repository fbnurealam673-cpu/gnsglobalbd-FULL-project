'use client';
import { useState } from 'react';
export default function Login() {
  const [err, setErr] = useState(''); const [busy, setBusy] = useState(false);
  async function go(e) {
    e.preventDefault(); setErr(''); setBusy(true);
    try {
      const r = await fetch('/api/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(e.target))) });
      const d = await r.json().catch(() => ({}));
      if (r.ok) location.href = '/admin'; else setErr(d.error || 'Login failed.');
    } catch { setErr('Cannot reach the server.'); }
    setBusy(false);
  }
  return (<div className="lg-wrap"><div className="lg-card"><div className="lg-logo">🎓</div><div className="lg-t">Admin Dashboard</div>
    <form onSubmit={go} className="lg-box">
      <div className="f"><label>Username</label><input name="username" autoComplete="username" required autoFocus /></div>
      <div className="f"><label>Password</label><input name="password" type="password" autoComplete="current-password" required /></div>
      {err && <p style={{ color: 'var(--bad)', marginTop: 0 }}>{err}</p>}
      <button disabled={busy} className="btn pri lg" style={{ width: '100%', justifyContent: 'center' }}>{busy ? 'Logging in…' : 'Log In'}</button></form>
    <p style={{ textAlign: 'center', marginTop: 16 }}><a href="/">← Back to site</a></p></div></div>);
}
