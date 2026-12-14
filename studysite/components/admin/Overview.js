'use client';
import { useEffect, useState } from 'react';
import { api, fmtDate } from './ui';
export default function Overview({ username, go }) {
  const [s, setS] = useState(null); useEffect(() => { api('/api/admin/stats').then(setS).catch(() => setS({})); }, []);
  if (!s) return <p>Loading…</p>;
  const cards = [['📝', s.posts, 'Posts', '/posts'], ['🖼', s.media, 'Media files', '/media'], ['🎓', s.students, 'Students', '/applications'], ['📄', s.apps, 'Applications', '/applications'], ['✉️', s.msgs, 'Messages', '/messages']];
  return (<div><div className="wp-head"><h1>Dashboard</h1></div>
    <div className="welcome"><h2>Welcome, {username}!</h2><p>Manage your pages, blog posts and student applications from here.</p>
      <div className="row"><button className="btn" onClick={() => go('/posts/new')}>✏️ Write a post</button><button className="btn pri" onClick={() => go('/pages/home')}>Edit Home page</button><a className="btn pri" href="/" target="_blank">View site ↗</a></div></div>
    <div className="stats">{cards.map(([i, n, l, to]) => <div key={l} className="stat" onClick={() => go(to)}><div className="ic">{i}</div><div><b>{n ?? 0}</b><span>{l}</span></div></div>)}</div>
    <div className="cols">
      <div className="box flat"><div className="bh"><h2>New applications {s.newApps ? `(${s.newApps} waiting)` : ''}</h2></div><div className="bb">{!s.recentApps?.length ? <span style={{ color: 'var(--mut)' }}>Nothing yet.</span> : s.recentApps.map(a => <div className="li" key={a.id}><span><b>{a.name}</b><br /><small>{a.country} · {a.visa_type}</small></span><span><span className={'pill ' + a.status}>{a.status}</span></span></div>)}</div></div>
      <div className="box flat"><div className="bh"><h2>Recent messages</h2></div><div className="bb">{!s.recentMsgs?.length ? <span style={{ color: 'var(--mut)' }}>No messages.</span> : s.recentMsgs.map(m => <div className="li" key={m.id}><span><b>{m.name}</b><br /><small>{m.message.slice(0, 70)}{m.message.length > 70 ? '…' : ''}</small></span><small>{fmtDate(m.created_at)}</small></div>)}</div></div>
      <div className="box flat"><div className="bh"><h2>Recent posts</h2></div><div className="bb">{!s.recentPosts?.length ? <span style={{ color: 'var(--mut)' }}>No posts yet.</span> : s.recentPosts.map(p => <div className="li" key={p.id}><a href={'#/posts/' + p.id}>{p.title}</a><span className={'pill ' + (p.status === 'published' ? 'pub' : 'draft')}>{p.status}</span></div>)}</div></div>
      <div className="box flat"><div className="bh"><h2>Quick links</h2></div><div className="bb"><div className="li"><a href="#/pages/home">Edit Home page</a></div><div className="li"><a href="#/pages/visa">Edit Visa page</a></div><div className="li"><a href="#/pages/contact">Edit Contact page</a></div><div className="li"><a href="#/settings">Logo, colours & contact details</a></div></div></div></div></div>);
}
