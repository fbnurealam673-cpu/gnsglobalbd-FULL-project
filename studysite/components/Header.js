'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import AuthButton from './AuthButton';
export default function Header({ site, nav, loggedIn }) {
  const [open, setOpen] = useState(false); const path = usePathname();
  const on = (h) => (h === '/' ? path === '/' : path.startsWith(h));
  const link = (h) => `px-4 py-2 rounded-full text-sm font-semibold transition ${on(h) ? 'bg-brand/10 text-brand' : 'text-slate-700 hover:bg-slate-100'}`;
  const cta = 'bg-brand text-white rounded-full px-5 py-2.5 text-sm font-semibold shadow-sm hover:opacity-90 whitespace-nowrap';
  return (<header className="sticky top-0 z-30 bg-white/85 backdrop-blur-md border-b">
    <div className="max-w-6xl mx-auto px-4 h-16 flex items-center gap-3">
      <Link href="/" className="min-w-0 mr-auto">{site.logo ? <img src={site.logo} alt={site.name} className="h-9 sm:h-10 max-w-[170px] object-contain" /> : <span className="block truncate text-lg sm:text-xl font-extrabold text-brand">{site.name}</span>}</Link>
      <nav className="hidden md:flex items-center gap-1">{nav.map(n => <Link key={n.href} href={n.href} className={link(n.href)}>{n.label}</Link>)}</nav>
      <div className="hidden md:flex items-center gap-2 ml-3">
        {loggedIn ? <Link href="/student/dashboard" className={cta}>My dashboard</Link>
          : <><AuthButton mode="login" className="px-4 py-2 text-sm font-semibold text-slate-700 hover:text-brand">{site.loginText}</AuthButton><AuthButton mode="register" className={cta}>Register</AuthButton></>}</div>
      <button className="md:hidden text-2xl w-10 h-10 rounded-lg hover:bg-slate-100" aria-label="Menu" onClick={() => setOpen(!open)}>{open ? '✕' : '☰'}</button></div>
    {open && <div className="md:hidden border-t bg-white px-4 py-3 space-y-1 anim-fade">{nav.map(n => <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className={`block py-2.5 px-3 rounded-lg text-sm font-semibold ${on(n.href) ? 'bg-brand/10 text-brand' : ''}`}>{n.label}</Link>)}
      <div className="pt-2">{loggedIn ? <Link href="/student/dashboard" className={cta + ' block text-center'}>My dashboard</Link>
        : <AuthButton mode="login" onClick={() => setOpen(false)} className={cta + ' block w-full'}>{site.loginText} / Register</AuthButton>}</div></div>}
  </header>);
}
