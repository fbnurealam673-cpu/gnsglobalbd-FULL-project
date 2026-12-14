'use client';
import { useEffect, useState } from 'react';
import { api, toast, fmtDate } from './ui';
import { STATUSES } from '@/lib/status';

export function Apps() {
  const [a, setA] = useState(null); const [f, setF] = useState('all'); const [open, setOpen] = useState(null);
  const load = () => api('/api/admin/applications').then(setA).catch(e => toast(e.message, 1)); useEffect(() => { load(); }, []);
  const upd = (id, k, v) => setA(a.map(x => x.id === id ? { ...x, [k]: v } : x));
  async function save(x) { try { await api('/api/admin/applications', 'PUT', { id: x.id, status: x.status, admin_note: x.admin_note }); toast('Application updated ✔'); } catch (e) { toast(e.message, 1); } }
  if (!a) return <p>Loading…</p>; const rows = a.filter(x => f === 'all' || x.status === f);
  return (<div><div className="wp-head"><h1>Applications</h1></div>
    <div className="tabs"><button className={f === 'all' ? 'on' : ''} onClick={() => setF('all')}>All <span className="c">({a.length})</span></button>{STATUSES.map(s => <span key={s}><span className="c">| </span><button className={f === s ? 'on' : ''} onClick={() => setF(s)}>{s} <span className="c">({a.filter(x => x.status === s).length})</span></button></span>)}</div>
    {!rows.length ? <div className="empty">No applications here yet.</div> : <table className="tbl"><thead><tr><th>Tracking ID</th><th>Student</th><th className="hm">Destination</th><th>Status</th><th className="hm">Date</th></tr></thead><tbody>
      {rows.map(x => [<tr key={x.id} style={{ cursor: 'pointer' }} onClick={() => setOpen(open === x.id ? null : x.id)}><td><b>{x.tracking_id}</b></td><td>{x.name}<br /><small style={{ color: 'var(--mut)' }}>{x.email}</small></td><td className="hm">{x.country} · {x.visa_type}</td><td><span className={'pill ' + x.status}>{x.status}</span></td><td className="hm">{fmtDate(x.created_at)}</td></tr>,
        open === x.id && <tr key={x.id + 'o'}><td colSpan={5} style={{ background: '#fff' }}>
          <p style={{ marginTop: 0 }}>📞 {x.phone || '—'} · 🎓 {x.university || '—'} / {x.course || '—'} · Intake: {x.intake || '—'} · Passport: {x.passport_no || '—'} · DOB: {x.dob || '—'}</p>{x.notes && <p><i>“{x.notes}”</i></p>}
          <div className="row"><select style={{ maxWidth: 200 }} value={x.status} onChange={e => upd(x.id, 'status', e.target.value)}>{STATUSES.map(s => <option key={s}>{s}</option>)}</select>
            <input style={{ flex: 1, minWidth: 220 }} placeholder="Note shown to the student" value={x.admin_note || ''} onChange={e => upd(x.id, 'admin_note', e.target.value)} /><button className="btn pri" onClick={() => save(x)}>Save</button></div></td></tr>])}</tbody></table>}</div>);
}

export function Messages() {
  const [m, setM] = useState(null); const load = () => api('/api/admin/messages').then(setM).catch(e => toast(e.message, 1)); useEffect(() => { load(); }, []);
  if (!m) return <p>Loading…</p>;
  return (<div><div className="wp-head"><h1>Messages</h1></div>
    {!m.length ? <div className="empty">No messages yet.</div> : <table className="tbl"><thead><tr><th style={{ width: 220 }}>From</th><th>Message</th><th className="hm" style={{ width: 120 }}>Date</th></tr></thead><tbody>
      {m.map(x => <tr key={x.id}><td><b>{x.name}</b><br /><a href={'mailto:' + x.email}>{x.email}</a><br /><small>{x.phone}</small></td><td style={{ whiteSpace: 'pre-wrap' }}>{x.message}<div className="ra"><button className="link-del" onClick={async () => { if (confirm('Delete this message?')) { await api('/api/admin/messages', 'DELETE', { id: x.id }); load(); } }}>Delete</button></div></td><td className="hm">{fmtDate(x.created_at)}</td></tr>)}</tbody></table>}</div>);
}
