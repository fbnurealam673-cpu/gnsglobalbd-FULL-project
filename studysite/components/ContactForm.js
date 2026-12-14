'use client';
import { useState } from 'react';
export default function ContactForm({ ok }) {
  const [s, setS] = useState(''); const [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault(); setBusy(true); setS('');
    const d = Object.fromEntries(new FormData(e.target));
    const r = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d) });
    setBusy(false); if (r.ok) { setS(ok); e.target.reset(); } else setS('Could not send. Check your details and try again.');
  }
  const cls = 'w-full border rounded-lg px-3 py-2';
  return (<form onSubmit={submit} className="space-y-3">
    <input name="name" required maxLength={120} placeholder="Your name" className={cls} />
    <input name="email" type="email" required maxLength={160} placeholder="Email" className={cls} />
    <input name="phone" maxLength={40} placeholder="Phone / WhatsApp" className={cls} />
    <textarea name="message" required maxLength={3000} rows={5} placeholder="Your message" className={cls} />
    <input name="website" tabIndex={-1} autoComplete="off" className="hidden" />
    <button disabled={busy} className="bg-accent font-semibold rounded-full px-7 py-3">{busy ? 'Sending…' : 'Send message'}</button>
    {s && <p className="text-sm">{s}</p>}</form>);
}
