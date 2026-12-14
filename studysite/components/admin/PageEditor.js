'use client';
import { useEffect, useState } from 'react';
import { api, toast, Box, ImageField } from './ui';
import { PAGES } from './schema';

const getIn = (o, p) => p.reduce((a, k) => a?.[k], o);
const setIn = (o, p, v) => { if (!p.length) return v; const c = Array.isArray(o) ? [...o] : { ...o }; c[p[0]] = setIn(o?.[p[0]], p.slice(1), v); return c; };
const blank = (fields) => Object.fromEntries(fields.map(f => [f.k, f.type === 'list' || f.type === 'strings' ? [] : '']));

function Field({ f, val, set }) {
  if (f.type === 'image') return <div className="f"><div className="lb">{f.label}</div><ImageField value={val} onChange={set} />{f.hint && <div className="hint">{f.hint}</div>}</div>;
  if (f.type === 'check') return <div className="f"><label style={{ display: 'flex', gap: 8, alignItems: 'center', cursor: 'pointer' }}><input type="checkbox" style={{ width: 18, height: 18 }} checked={!!val} onChange={e => set(e.target.checked)} />{f.label}</label></div>;
  if (f.type === 'color') return <div className="f"><div className="lb">{f.label}</div><div className="row"><input type="color" value={/^#[0-9a-f]{6}$/i.test(val || '') ? val : '#021557'} onChange={e => set(e.target.value)} /><code>{val || '#021557'}</code></div></div>;
  if (f.type === 'strings') return <Strings f={f} val={val || []} set={set} />;
  if (f.type === 'list') return <List f={f} val={val || []} set={set} />;
  return (<div className="f"><label>{f.label}</label>
    {f.type === 'area' ? <textarea rows={3} value={val ?? ''} onChange={e => set(e.target.value)} /> : <input value={val ?? ''} onChange={e => set(e.target.value)} />}
    {(f.hint || f.max) && <div className="hint">{f.hint}{f.max ? <span className={'cnt' + ((val || '').length > f.max ? ' over' : '')}>{(val || '').length} / {f.max}</span> : null}</div>}</div>);
}
function Strings({ f, val, set }) {
  return (<div className="f"><div className="lb">{f.label}</div>
    {val.map((s, i) => <div key={i} className="strrow"><input value={s} onChange={e => set(val.map((x, j) => j === i ? e.target.value : x))} />
      <button type="button" className="mini" title="Move up" disabled={!i} onClick={() => { const a = [...val]; [a[i - 1], a[i]] = [a[i], a[i - 1]]; set(a); }}>↑</button>
      <button type="button" className="mini x" title="Remove" onClick={() => set(val.filter((_, j) => j !== i))}>✕</button></div>)}
    <button type="button" className="btn sm" onClick={() => set([...val, ''])}>+ Add</button>{f.hint && <div className="hint">{f.hint}</div>}</div>);
}
function List({ f, val, set }) {
  const [open, setOpen] = useState(-1);
  const move = (i, d) => { const a = [...val]; const j = i + d; if (j < 0 || j >= a.length) return; [a[i], a[j]] = [a[j], a[i]]; set(a); setOpen(j); };
  return (<div className="f"><div className="lb">{f.label}</div>
    {val.map((it, i) => (<div key={i} className={'item' + (open === i ? ' open' : '')}>
      <div className="ih" onClick={() => setOpen(open === i ? -1 : i)}><span className="num">{i + 1}</span><span className="nm">{it[f.name] || '(untitled)'}</span>
        <button type="button" className="mini" onClick={e => { e.stopPropagation(); move(i, -1); }}>↑</button><button type="button" className="mini" onClick={e => { e.stopPropagation(); move(i, 1); }}>↓</button>
        <button type="button" className="mini x" onClick={e => { e.stopPropagation(); if (confirm('Remove this item?')) { set(val.filter((_, j) => j !== i)); setOpen(-1); } }}>✕</button></div>
      {open === i && <div className="ib">{f.of.map(sf => <Field key={sf.k} f={sf} val={it[sf.k]} set={v => set(val.map((x, j) => j === i ? { ...x, [sf.k]: v } : x))} />)}</div>}</div>))}
    <button type="button" className="btn sm" onClick={() => { set([...val, blank(f.of)]); setOpen(val.length); }}>+ Add new</button>{f.hint && <div className="hint">{f.hint}</div>}</div>);
}

export default function PageEditor({ pageKey }) {
  const P = PAGES[pageKey]; const [c, setC] = useState(null); const [dirty, setDirty] = useState(false); const [busy, setBusy] = useState(false);
  useEffect(() => { setC(null); setDirty(false); api('/api/admin/content').then(setC).catch(e => toast(e.message, 1)); }, [pageKey]);
  useEffect(() => { const h = e => { if (dirty) { e.preventDefault(); e.returnValue = ''; } }; window.addEventListener('beforeunload', h); return () => window.removeEventListener('beforeunload', h); }, [dirty]);
  if (!c) return <p>Loading…</p>;
  const edit = (path, v) => { setC(setIn(c, path, v)); setDirty(true); };
  async function save() { setBusy(true); try { await api('/api/admin/content', 'PUT', c); setDirty(false); toast('Page updated ✔'); } catch (e) { toast(e.message, 1); } setBusy(false); }
  const groups = [...P.sections.map(s => ({ ...s, path: P.path })), ...(P.extra || [])];
  return (<div>
    <div className="wp-head"><h1>Edit {P.label}</h1><a className="btn" href={P.url} target="_blank" rel="noopener noreferrer">{P.viewLabel || 'View page ↗'}</a></div>
    {P.note && <div className="notice">{P.note}</div>}
    {groups.map((g, gi) => (<Box key={g.title} title={g.title} defaultOpen={gi === 0}>
      {g.fields.map(f => <Field key={f.k} f={f} val={getIn(c, [g.path, f.k])} set={v => edit([g.path, f.k], v)} />)}</Box>))}
    <div className="savebar"><button className="btn pri lg" disabled={busy || !dirty} onClick={save}>{busy ? 'Saving…' : 'Update page'}</button><span style={{ color: dirty ? 'var(--warn)' : 'var(--mut)' }}>{dirty ? 'You have unsaved changes' : 'All changes saved'}</span></div></div>);
}
