'use client';
import { useEffect, useMemo, useState } from 'react';
import { api, toast, fmtDate, Box, ImageField, RichEditor } from './ui';

export function PostList({ go }) {
  const [list, setList] = useState(null); const [tab, setTab] = useState('all'); const [s, setS] = useState('');
  const load = () => api('/api/admin/posts').then(setList).catch(e => toast(e.message, 1)); useEffect(() => { load(); }, []);
  const shown = useMemo(() => (list || []).filter(p => (tab === 'all' || p.status === tab) && (!s || (p.title + p.category).toLowerCase().includes(s.toLowerCase()))), [list, tab, s]);
  const n = (st) => (list || []).filter(p => st === 'all' || p.status === st).length;
  async function del(p) { if (confirm(`Delete “${p.title}” permanently?`)) { await api('/api/admin/posts/' + p.id, 'DELETE'); toast('Post deleted'); load(); } }
  async function toggle(p) { const f = await api('/api/admin/posts/' + p.id); await api('/api/admin/posts/' + p.id, 'PUT', { ...f, status: p.status === 'published' ? 'draft' : 'published' }); load(); }
  return (<div>
    <div className="wp-head"><h1>Posts</h1><button className="btn" onClick={() => go('/posts/new')}>Add New Post</button></div>
    <div className="tabs">{[['all', 'All'], ['published', 'Published'], ['draft', 'Drafts']].map(([k, l], i) => <span key={k}>{i > 0 && <span className="c">| </span>}<button className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>{l} <span className="c">({n(k)})</span></button></span>)}
      <div className="search"><input type="search" placeholder="Search posts…" value={s} onChange={e => setS(e.target.value)} /></div></div>
    {!list ? <p>Loading…</p> : !shown.length ? <div className="empty">No posts found.</div> :
      <table className="tbl"><thead><tr><th style={{ width: 70 }} className="hm">Image</th><th>Title</th><th className="hm">Category</th><th>Status</th><th className="hm">Date</th></tr></thead><tbody>
        {shown.map(p => <tr key={p.id}><td className="hm">{p.image ? <img src={p.image} alt="" style={{ width: 56, height: 42, objectFit: 'cover' }} /> : <div style={{ width: 56, height: 42, background: '#e5e5e5' }} />}</td>
          <td><a href={'#/posts/' + p.id} style={{ fontWeight: 600, fontSize: 14 }}>{p.title}</a>
            <div className="ra"><a href={'#/posts/' + p.id}>Edit</a><button className="link-del" onClick={() => del(p)}>Delete</button>{p.status === 'published' && <a href={'/blog/' + p.slug} target="_blank">View</a>}<button className="link-del" style={{ color: 'var(--blue)' }} onClick={() => toggle(p)}>{p.status === 'published' ? 'Unpublish' : 'Publish'}</button></div></td>
          <td className="hm">{p.category}</td><td><span className={'pill ' + (p.status === 'published' ? 'pub' : 'draft')}>{p.status === 'published' ? 'Published' : 'Draft'}</span></td><td className="hm">{fmtDate(p.created_at)}</td></tr>)}</tbody></table>}</div>);
}

export function PostEdit({ id, go }) {
  const [p, setP] = useState(id === 'new' ? { title: '', body: '', excerpt: '', image: '', status: 'published', category: 'Visa Related', image_alt: '', meta_title: '', meta_description: '' } : null);
  const [cats, setCats] = useState([]); const [busy, setBusy] = useState(false);
  useEffect(() => { if (id !== 'new') api('/api/admin/posts/' + id).then(setP).catch(e => toast(e.message, 1)); api('/api/admin/posts').then(l => setCats([...new Set(l.map(x => x.category).filter(Boolean))])).catch(() => {}); }, [id]);
  if (!p) return <p>Loading…</p>;
  const set = (k, v) => setP(x => ({ ...x, [k]: v }));
  async function save(status) {
    if (!p.title.trim()) return toast('Add a title first', 1);
    setBusy(true);
    try {
      const body = { ...p, status: status || p.status };
      if (id === 'new') { const r = await api('/api/admin/posts', 'POST', body); toast('Post saved ✔'); go('/posts/' + r.id); }
      else { await api('/api/admin/posts/' + id, 'PUT', body); setP(body); toast('Post updated ✔'); }
    } catch (e) { toast(e.message, 1); } setBusy(false);
  }
  return (<div>
    <div className="wp-head"><h1>{id === 'new' ? 'Add New Post' : 'Edit Post'}</h1><a className="btn" href="#/posts">← All posts</a></div>
    <div className="edit"><div>
      <input className="titlein" placeholder="Add title" value={p.title} onChange={e => set('title', e.target.value)} />
      <RichEditor key={id} html={p.body} onChange={b => set('body', b)} /></div>
      <div>
        <Box title="Publish" flat><div className="f"><label>Status</label><select value={p.status} onChange={e => set('status', e.target.value)}><option value="published">Published</option><option value="draft">Draft</option></select></div>
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <button className="btn" disabled={busy} onClick={() => save('draft')}>Save draft</button>
            <button className="btn pri" disabled={busy} onClick={() => save(p.status === 'draft' && id === 'new' ? 'published' : null)}>{busy ? 'Saving…' : id === 'new' ? 'Publish' : 'Update'}</button></div>
          {id !== 'new' && p.status === 'published' && <p style={{ marginBottom: 0 }}><a href={'/blog/' + p.slug} target="_blank">View post ↗</a></p>}</Box>
        <Box title="Category" flat><input list="cats" value={p.category || ''} onChange={e => set('category', e.target.value)} /><datalist id="cats">{cats.map(c => <option key={c} value={c} />)}</datalist><div className="hint">Pick one or type a new category.</div></Box>
        <Box title="Featured image" flat><ImageField value={p.image} onChange={v => set('image', v)} label="Set featured image" /></Box>
        <Box title="SEO" flat><div className="f"><label>Featured image alt text</label><input value={p.image_alt || ''} maxLength={200} onChange={e => set('image_alt', e.target.value)} /><div className="hint">Describe the image for Google and screen readers.</div></div>
          <div className="f"><label>Meta title</label><input value={p.meta_title || ''} maxLength={160} onChange={e => set('meta_title', e.target.value)} placeholder={p.title} /><div className="hint">Best 50-60 characters. <span className={'cnt' + ((p.meta_title || '').length > 60 ? ' over' : '')}>{(p.meta_title || '').length} / 60</span></div></div>
          <div className="f"><label>Meta description</label><textarea rows={4} value={p.meta_description || ''} maxLength={320} onChange={e => set('meta_description', e.target.value)} placeholder={p.excerpt} /><div className="hint">Best 140-160 characters. <span className={'cnt' + ((p.meta_description || '').length > 160 ? ' over' : '')}>{(p.meta_description || '').length} / 160</span></div></div>
          {p.slug && <div className="hint">Address: /blog/{p.slug}</div>}</Box>
        <Box title="Excerpt" flat><textarea rows={4} value={p.excerpt || ''} onChange={e => set('excerpt', e.target.value)} /><div className="hint">Short summary shown on blog cards.</div></Box></div></div></div>);
}
