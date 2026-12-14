'use client';
import { useEffect, useState } from 'react';
import { Toaster, MediaLibrary } from './ui';
import { PAGES } from './schema';
import Overview from './Overview'; import PageEditor from './PageEditor'; import { PostList, PostEdit } from './Posts';
import { Apps, Messages } from './Lists'; import { Settings, Account } from './Settings';

// Small line icons (24x24)
const I = {
  dashboard: <><rect x="3" y="3" width="7" height="9" rx="1.5" /><rect x="14" y="3" width="7" height="5" rx="1.5" /><rect x="14" y="12" width="7" height="9" rx="1.5" /><rect x="3" y="16" width="7" height="5" rx="1.5" /></>,
  posts: <><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5M9 13h6M9 17h6" /></>,
  media: <><rect x="3" y="3" width="18" height="18" rx="2.5" /><circle cx="9" cy="9" r="1.8" /><path d="m21 15-4.5-4.5L6 21" /></>,
  pages: <><rect x="3" y="3" width="18" height="18" rx="2.5" /><path d="M3 9h18M9 21V9" /></>,
  footer: <><rect x="3" y="3" width="18" height="18" rx="2.5" /><path d="M3 15h18" /></>,
  seo: <><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></>,
  apps: <><path d="M22 10 12 5 2 10l10 5z" /><path d="M6 12v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5" /></>,
  msgs: <><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m3 7 9 6 9-6" /></>,
  settings: <><path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0" /><circle cx="16" cy="6" r="2" /><circle cx="10" cy="12" r="2" /><circle cx="18" cy="18" r="2" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" /></>,
  home: <><path d="m3 11 9-8 9 8" /><path d="M5 10v10h14V10" /></>,
  plus: <path d="M12 5v14M5 12h14" />,
};
const Ico = ({ n }) => <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{I[n]}</svg>;

export default function AdminApp({ username, mustChange }) {
  const route = () => (mustChange ? '/profile' : location.hash.replace(/^#/, '') || '/');
  const [r, setR] = useState('/'); const [menu, setMenu] = useState(false);
  useEffect(() => { setR(route()); const h = () => { setR(route()); setMenu(false); window.scrollTo(0, 0); }; window.addEventListener('hashchange', h); return () => window.removeEventListener('hashchange', h); }, []);
  const go = (p) => { location.hash = p; };
  const seg = r.split('/').filter(Boolean); const top = seg[0] || 'dashboard';
  const lock = mustChange;
  const Item = ({ to, icon, label, on, badge }) => <button disabled={lock && to !== '/profile'} className={on ? 'on' : ''} onClick={() => go(to)}><span className="ico"><Ico n={icon} /></span>{label}{badge ? <span className="badge">{badge}</span> : null}</button>;
  let view;
  if (top === 'dashboard') view = <Overview username={username} go={go} />;
  else if (top === 'posts') view = seg[1] ? <PostEdit key={seg[1]} id={seg[1]} go={go} /> : <PostList go={go} />;
  else if (top === 'media') view = <div><div className="wp-head"><h1>Media Library</h1></div><MediaLibrary /></div>;
  else if (top === 'pages' && PAGES[seg[1]] && !PAGES[seg[1]].hidden) view = <PageEditor key={seg[1]} pageKey={seg[1]} />;
  else if (top === 'footer') view = <PageEditor key="footer" pageKey="footer" />;
  else if (top === 'seo') view = <PageEditor key="seo" pageKey="seo" />;
  else if (top === 'applications') view = <Apps />; else if (top === 'messages') view = <Messages />;
  else if (top === 'settings') view = <Settings />; else if (top === 'profile') view = <Account username={username} forced={mustChange} />;
  else view = <Overview username={username} go={go} />;
  return (<div>
    <div className="wp-bar"><button className="wp-burger" onClick={() => setMenu(!menu)} aria-label="Menu">☰</button>
      <a href="/" target="_blank" rel="noopener noreferrer"><Ico n="home" /> Visit site</a><a href="#/posts/new" style={lock ? { pointerEvents: 'none', opacity: .4 } : {}}><Ico n="plus" /> New post</a><span className="grow" />
      <a href="#/profile" className="who"><span className="av">{(username || 'A')[0].toUpperCase()}</span><span className="hm">{username}</span></a><button className="out" onClick={async () => { await fetch('/api/logout', { method: 'POST' }); location.href = '/admin/login'; }}>Log Out</button></div>
    <aside className={'wp-side' + (menu ? ' open' : '')}>
      <div className="brand"><span className="lg">🎓</span><span><b>Admin Panel</b><small>Content manager</small></span></div>
      <div className="sec">Main</div>
      <Item to="/" icon="dashboard" label="Dashboard" on={top === 'dashboard'} />
      <Item to="/posts" icon="posts" label="Posts" on={top === 'posts'} />
      {top === 'posts' && <div className="sub"><button className={!seg[1] ? 'on' : ''} onClick={() => go('/posts')}>All Posts</button><button className={seg[1] === 'new' ? 'on' : ''} onClick={() => go('/posts/new')}>Add New</button></div>}
      <Item to="/media" icon="media" label="Media" on={top === 'media'} />
      <div className="sec">Website</div>
      <Item to="/pages/home" icon="pages" label="Pages" on={top === 'pages'} />
      {top === 'pages' && <div className="sub">{Object.entries(PAGES).filter(([, p]) => !p.hidden).map(([k, p]) => <button key={k} className={seg[1] === k ? 'on' : ''} onClick={() => go('/pages/' + k)}>{p.label}</button>)}</div>}
      <Item to="/footer" icon="footer" label="Footer" on={top === 'footer'} />
      <Item to="/seo" icon="seo" label="SEO" on={top === 'seo'} />
      <div className="sec">Students</div>
      <Item to="/applications" icon="apps" label="Applications" on={top === 'applications'} /><Item to="/messages" icon="msgs" label="Messages" on={top === 'messages'} />
      <div className="sec">System</div>
      <Item to="/settings" icon="settings" label="Settings" on={top === 'settings'} /><Item to="/profile" icon="user" label="Profile" on={top === 'profile'} /></aside>
    {menu && <div className="wp-scrim" onClick={() => setMenu(false)} />}
    <main className="wp-main"><div className="wp-wrap">{view}</div></main><Toaster /></div>);
}
