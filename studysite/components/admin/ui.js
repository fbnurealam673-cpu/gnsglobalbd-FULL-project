'use client';
import { useEffect, useRef, useState } from 'react';

export const api = async (url, method = 'GET', body) => {
  const r = await fetch(url, { method, headers: body ? { 'Content-Type': 'application/json' } : undefined, body: body ? JSON.stringify(body) : undefined });
  const d = await r.json().catch(() => ({})); if (!r.ok) throw new Error(d.error || 'Request failed'); return d;
};
export const fmtDate = (d) => new Date(d).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });

let toastSet; export const toast = (m, err) => toastSet && toastSet({ m, err, k: Date.now() });
export function Toaster() {
  const [t, set] = useState(null); toastSet = set;
  useEffect(() => { if (!t) return; const x = setTimeout(() => set(null), 2600); return () => clearTimeout(x); }, [t]);
  return t ? <div key={t.k} className={'toast' + (t.err ? ' err' : '')}>{t.m}</div> : null;
}

// Shrinks big photos in the browser first so they fit comfortably in the database.
async function shrink(file) {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type) || file.size < 400 * 1024) return file;
  try {
    const bmp = await createImageBitmap(file); const s = Math.min(1, 1920 / Math.max(bmp.width, bmp.height));
    const c = document.createElement('canvas'); c.width = Math.round(bmp.width * s); c.height = Math.round(bmp.height * s);
    c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
    const png = file.type === 'image/png'; const b = await new Promise(r => c.toBlob(r, png ? 'image/webp' : 'image/jpeg', 0.86));
    return b && b.size < file.size ? new File([b], file.name.replace(/\.\w+$/, '') + (png ? '.webp' : '.jpg'), { type: b.type }) : file;
  } catch { return file; }
}
export async function uploadFile(file) {
  const f = await shrink(file); const fd = new FormData(); fd.append('file', f);
  const r = await fetch('/api/admin/upload', { method: 'POST', body: fd }); const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(d.error || 'Upload failed'); return d;
}

export function Modal({ title, onClose, children, footer }) {
  useEffect(() => { const k = e => e.key === 'Escape' && onClose(); window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, []);
  return (<div className="modal" onMouseDown={e => e.target === e.currentTarget && onClose()}><div><div className="mh"><h2>{title}</h2><button className="mini" onClick={onClose}>✕</button></div><div className="mb">{children}</div>{footer && <div className="mf">{footer}</div>}</div></div>);
}

export function MediaLibrary({ onPick, picking }) {
  const [list, setList] = useState(null); const [over, setOver] = useState(false); const [busy, setBusy] = useState(false); const [sel, setSel] = useState(null);
  const load = () => api('/api/admin/media').then(setList).catch(e => toast(e.message, 1)); useEffect(() => { load(); }, []);
  async function up(files) {
    setBusy(true);
    for (const f of files) { try { const d = await uploadFile(f); if (picking && files.length === 1) { onPick(d.url); setBusy(false); return; } } catch (e) { toast(e.message, 1); } }
    setBusy(false); toast('Upload complete'); load();
  }
  async function del(m) { if (!confirm('Delete this image permanently? Pages using it will show a blank image.')) return; await api('/api/admin/media', 'DELETE', { id: m.id }); setSel(null); load(); }
  return (<div>
    <div className={'drop' + (over ? ' over' : '')} onDragOver={e => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)} onDrop={e => { e.preventDefault(); setOver(false); up([...e.dataTransfer.files]); }}>
      <p style={{ margin: '0 0 10px', fontSize: 16 }}>{busy ? 'Uploading…' : 'Drop images here'}</p>
      <label className="btn pri lg" style={{ cursor: 'pointer' }}>Select files<input type="file" accept="image/*" multiple hidden onChange={e => { up([...e.target.files]); e.target.value = ''; }} /></label>
      <p className="hint" style={{ color: 'var(--mut)', marginBottom: 0 }}>JPG, PNG, WEBP, GIF · saved in your database</p></div>
    {!list ? <p>Loading…</p> : !list.length ? <div className="empty">No images yet. Upload your first image above.</div> :
      <div className="mgrid">{list.map(m => <div key={m.id} className={'mi' + (sel?.id === m.id ? ' sel' : '')} style={{ backgroundImage: `url(/api/uploads/${m.id})` }} onClick={() => picking ? onPick('/api/uploads/' + m.id) : setSel(m)}><div className="nm">{m.name}</div></div>)}</div>}
    {sel && !picking && <div className="box" style={{ marginTop: 18 }}><div className="bb row" style={{ alignItems: 'flex-start' }}>
      <img src={`/api/uploads/${sel.id}`} alt="" style={{ width: 150, maxHeight: 130, objectFit: 'contain', background: '#f0f0f1' }} />
      <div style={{ flex: 1, minWidth: 200 }}><b>{sel.name}</b><br /><small style={{ color: 'var(--mut)' }}>{fmtDate(sel.created_at)} · {(sel.size / 1024).toFixed(0)} KB · {sel.mime}</small>
        <div className="f" style={{ marginTop: 8 }}><label>File URL</label><input readOnly value={'/api/uploads/' + sel.id} onFocus={e => e.target.select()} /></div>
        <button className="btn del sm" onClick={() => del(sel)}>Delete permanently</button></div></div></div>}
  </div>);
}

export function MediaPicker({ onPick, onClose }) {
  return (<Modal title="Select image" onClose={onClose}><MediaLibrary picking onPick={u => { onPick(u); onClose(); }} /></Modal>);
}

export function ImageField({ value, onChange, label = 'Select image' }) {
  const [pick, setPick] = useState(false);
  return (<div className="imgf"><div className="th" style={value ? { backgroundImage: `url(${value})` } : {}}>{!value && '🖼'}</div>
    <div className="row"><button type="button" className="btn" onClick={() => setPick(true)}>{value ? 'Change image' : label}</button>
      {value && <button type="button" className="link-del" onClick={() => onChange('')}>Remove</button>}</div>
    {pick && <MediaPicker onPick={onChange} onClose={() => setPick(false)} />}</div>);
}

export function Box({ title, children, defaultOpen = true, flat, right }) {
  const [open, setOpen] = useState(defaultOpen);
  return (<div className={'box' + (flat ? ' flat' : '')}><div className="bh" onClick={() => !flat && setOpen(!open)}><h2>{title}</h2><span className="row">{right}{!flat && <span className={'chev' + (open ? ' open' : '')}>▾</span>}</span></div>{(open || flat) && <div className="bb">{children}</div>}</div>);
}

export function RichEditor({ html, onChange }) {
  const ref = useRef(null); const [pick, setPick] = useState(false); const saved = useRef(null); const img = useRef(null);
  const altText = () => { const el = img.current; if (!el || !ref.current?.contains(el)) return toast('Click an image inside the editor first, then press Alt text.', 1); const v = prompt('Alt text for this image (describe it in a few words):', el.getAttribute('alt') || ''); if (v === null) return; el.setAttribute('alt', v.trim().slice(0, 200)); onChange(ref.current.innerHTML); toast('Alt text saved'); };
  const pickImg = (e) => { img.current?.removeAttribute('data-sel'); if (e.target.tagName === 'IMG') { img.current = e.target; e.target.setAttribute('data-sel', '1'); } else img.current = null; };
  useEffect(() => { if (ref.current) ref.current.innerHTML = html || ''; }, []);
  const cmd = (c, v) => { ref.current.focus(); document.execCommand(c, false, v); onChange(ref.current.innerHTML); };
  const B = ({ c, v, children, t }) => <button type="button" title={t} onMouseDown={e => e.preventDefault()} onClick={() => cmd(c, v)}>{children}</button>;
  return (<div><div className="rte-bar">
    <B c="bold" t="Bold"><b>B</b></B><B c="italic" t="Italic"><i>I</i></B><B c="underline" t="Underline"><u>U</u></B>
    <B c="formatBlock" v="h2" t="Heading">H2</B><B c="formatBlock" v="h3" t="Subheading">H3</B><B c="formatBlock" v="p" t="Paragraph">¶</B>
    <B c="insertUnorderedList" t="Bullets">• List</B><B c="insertOrderedList" t="Numbers">1. List</B><B c="formatBlock" v="blockquote" t="Quote">❝</B>
    <button type="button" onMouseDown={e => e.preventDefault()} onClick={() => { const u = prompt('Link URL (https://…)'); if (u) cmd('createLink', u); }}>🔗 Link</button>
    <button type="button" onMouseDown={e => { e.preventDefault(); const s = getSelection(); saved.current = s.rangeCount ? s.getRangeAt(0) : null; }} onClick={() => setPick(true)}>🖼 Add image</button>
    <button type="button" title="Click an image in the editor first" onMouseDown={e => e.preventDefault()} onClick={altText}>🏷 Alt text</button>
    <B c="removeFormat" t="Clear formatting">✕ Clear</B></div>
    <div ref={ref} contentEditable suppressContentEditableWarning className="rte" onClick={pickImg} onInput={() => onChange(ref.current.innerHTML)} />
    {pick && <MediaPicker onClose={() => setPick(false)} onPick={u => { ref.current.focus(); if (saved.current) { const s = getSelection(); s.removeAllRanges(); s.addRange(saved.current); } document.execCommand('insertImage', false, u); onChange(ref.current.innerHTML); }} />}</div>);
}
