'use client';
import { useEffect, useState } from 'react';
import { api, toast, Box, ImageField } from './ui';
import { FONTS } from './schema';

export function Settings() {
  const [c, setC] = useState(null); const [dirty, setDirty] = useState(false); const [busy, setBusy] = useState(false);
  useEffect(() => { api('/api/admin/content').then(setC).catch(e => toast(e.message, 1)); }, []);
  if (!c) return <p>Loading…</p>;
  const S = (k, v) => { setC({ ...c, site: { ...c.site, [k]: v } }); setDirty(true); }; const Th = (k, v) => { setC({ ...c, theme: { ...c.theme, [k]: v } }); setDirty(true); };
  const T = (k, label, hint) => <div className="f" key={k}><label>{label}</label><input value={c.site[k] ?? ''} onChange={e => S(k, e.target.value)} />{hint && <div className="hint">{hint}</div>}</div>;
  async function save() { setBusy(true); try { await api('/api/admin/content', 'PUT', c); setDirty(false); toast('Settings saved ✔'); } catch (e) { toast(e.message, 1); } setBusy(false); }
  return (<div><div className="wp-head"><h1>Settings</h1></div>
    <Box title="General"><div className="grid2">{T('name', 'Site title')}<div className="f"><div className="lb">Logo</div><ImageField value={c.site.logo} onChange={v => S('logo', v)} label="Select logo" /><div className="hint">Leave empty to show the site title as text.</div></div></div>{T('footerText', 'Footer text', 'Use {year} to show the current year automatically.')}</Box>
    <Box title="Contact details"><div className="grid2">{T('phone', 'Phone')}{T('email', 'Email')}{T('address', 'Address')}{T('whatsapp', 'WhatsApp number', 'Digits only with country code, e.g. 8801234567890')}</div></Box>
    <Box title="Social links" defaultOpen={false}><div className="grid2">{T('facebook', 'Facebook URL')}{T('instagram', 'Instagram URL')}{T('x', 'X (Twitter) URL')}{T('youtube', 'YouTube URL')}{T('linkedin', 'LinkedIn URL')}{T('tiktok', 'TikTok URL')}{T('messenger', 'Messenger URL')}</div></Box>
    <Box title="Header menu (4 pages)" defaultOpen={false}><p style={{ marginTop: 0, color: 'var(--mut)' }}>The header always has these four pages. You can rename the labels.</p><div className="grid2">{T('navHome', 'Home label')}{T('navBlog', 'Blog label')}{T('navVisa', 'Visa label')}{T('navContact', 'Contact label')}</div>{T('loginText', 'Login button text')}</Box>
    <Box title="Appearance"><div className="grid2"><div className="f"><label>Font</label><select value={c.theme.font} onChange={e => Th('font', e.target.value)}>{FONTS.map(f => <option key={f}>{f}</option>)}</select></div><div />
      <div className="f"><label>Main colour</label><div className="row"><input type="color" value={c.theme.brand} onChange={e => Th('brand', e.target.value)} /><code>{c.theme.brand}</code></div></div>
      <div className="f"><label>Accent colour (buttons)</label><div className="row"><input type="color" value={c.theme.accent} onChange={e => Th('accent', e.target.value)} /><code>{c.theme.accent}</code></div></div></div></Box>
    <GoogleReviews />
    <div className="savebar"><button className="btn pri lg" disabled={busy || !dirty} onClick={save}>{busy ? 'Saving…' : 'Save Changes'}</button></div></div>);
}

function GoogleReviews() {
  const [g, setG] = useState(null); const [key, setKey] = useState(''); const [busy, setBusy] = useState(false); const [msg, setMsg] = useState(null);
  useEffect(() => { api('/api/admin/google').then(setG).catch(e => toast(e.message, 1)); }, []);
  if (!g) return null; const set = (k, v) => setG({ ...g, [k]: v });
  async function save() { setBusy(true); setMsg(null); try { setG(await api('/api/admin/google', 'PUT', { ...g, apiKey: key })); setKey(''); toast('Google settings saved ✔'); } catch (e) { toast(e.message, 1); } setBusy(false); }
  async function test() { setBusy(true); setMsg(null); try { await api('/api/admin/google', 'PUT', { ...g, apiKey: key }); setKey(''); const r = await api('/api/admin/google', 'POST'); setG(r); setMsg({ ok: 1, t: `Connected ✔  ${r.cache.name || ''} · rating ${r.cache.rating} · ${r.cache.total} total reviews · ${r.cache.count} loaded` }); } catch (e) { setMsg({ t: e.message }); } setBusy(false); }
  return (<Box title="Google Reviews (live)" defaultOpen={false}>
    <p style={{ marginTop: 0, color: 'var(--mut)' }}>Shows your real Google reviews in the Home page slider. New reviews appear automatically (refreshed every 6 hours). Google gives up to 5 reviews per refresh.</p>
    <label style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 14, cursor: 'pointer' }}><input type="checkbox" style={{ width: 18, height: 18 }} checked={g.enabled} onChange={e => set('enabled', e.target.checked)} /><b>Show Google reviews on the site</b></label>
    <div className="grid2"><div className="f"><label>Google Place ID</label><input value={g.placeId} onChange={e => set('placeId', e.target.value)} placeholder="ChIJ..." /><div className="hint">Find it: developers.google.com/maps/documentation/places/web-service/place-id → search your business.</div></div>
      <div className="f"><label>Google API key {g.hasKey && <span className="pill pub">saved</span>}</label><input type="password" value={key} onChange={e => setKey(e.target.value)} placeholder={g.hasKey ? 'Leave empty to keep the saved key' : 'AIza...'} autoComplete="off" /><div className="hint">Google Cloud Console → enable “Places API (New)” → create an API key.</div></div></div>
    <div className="f" style={{ maxWidth: 240 }}><label>Show reviews with at least</label><select value={g.minRating} onChange={e => set('minRating', Number(e.target.value))}>{[1, 2, 3, 4, 5].map(n => <option key={n} value={n}>{n} ★ and above</option>)}</select></div>
    <div className="row"><button className="btn pri" disabled={busy} onClick={save}>Save Google settings</button><button className="btn" disabled={busy} onClick={test}>{busy ? 'Working…' : 'Save & test connection'}</button></div>
    {msg && <p style={{ color: msg.ok ? 'var(--ok)' : 'var(--bad)', marginBottom: 0 }}>{msg.t}</p>}
    {g.cache && !msg && <p style={{ color: 'var(--mut)', marginBottom: 0 }}>Last loaded: {new Date(g.cache.at).toLocaleString()} · {g.cache.count} reviews</p>}</Box>);
}

export function Account({ username, forced, onDone }) {
  const [msg, setMsg] = useState(''); const [busy, setBusy] = useState(false);
  async function go(e) {
    e.preventDefault(); const d = Object.fromEntries(new FormData(e.target));
    if (d.next !== d.again) return setMsg('New passwords do not match.'); setBusy(true);
    try { await api('/api/admin/password', 'POST', d); setMsg('Updated. Logging you out…'); setTimeout(async () => { await fetch('/api/logout', { method: 'POST' }); location.href = '/admin/login'; }, 1000); } catch (er) { setMsg(er.message); } setBusy(false);
  }
  return (<div><div className="wp-head"><h1>Your Profile</h1></div>
    {forced && <div className="notice"><b>Set your own login.</b> You are using the temporary password — choose a new username and password to continue.</div>}
    <form onSubmit={go} className="box" style={{ maxWidth: 520 }}><div className="bh"><h2>Account & password</h2></div><div className="bb">
      <div className="f"><label>Username</label><input name="username" defaultValue={username} /></div><div className="f"><label>Current password</label><input name="current" type="password" required /></div>
      <div className="f"><label>New password</label><input name="next" type="password" required minLength={10} /><div className="hint">At least 10 characters.</div></div><div className="f"><label>Repeat new password</label><input name="again" type="password" required /></div>
      {msg && <p style={{ color: msg.startsWith('Updated') ? 'var(--ok)' : 'var(--bad)' }}>{msg}</p>}<button className="btn pri lg" disabled={busy}>Update Profile</button></div></form></div>);
}
