'use client';
import { useEffect, useState } from 'react';
import AuthForm from './AuthForm';
// Opens from any <AuthButton>, from ?auth=login|register in the URL, or from window event "open-auth".
export default function AuthModal({ site }) {
  const [mode, setMode] = useState(null); const [next, setNext] = useState('');
  useEffect(() => {
    const open = (m, n) => { setMode(m === 'register' ? 'register' : 'login'); if (n !== undefined) setNext(n); };
    const u = new URL(location.href); const a = u.searchParams.get('auth');
    if (a === 'login' || a === 'register') { open(a, u.searchParams.get('next') || ''); history.replaceState(null, '', u.pathname); }
    const h = (e) => open(e.detail?.mode, e.detail?.next || '');
    window.addEventListener('open-auth', h); return () => window.removeEventListener('open-auth', h);
  }, []);
  useEffect(() => {
    if (!mode) return; document.body.style.overflow = 'hidden';
    const k = (e) => e.key === 'Escape' && setMode(null); window.addEventListener('keydown', k);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', k); };
  }, [mode]);
  if (!mode) return null;
  const tab = (m, t) => <button type="button" onClick={() => setMode(m)} className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition ${mode === m ? 'bg-white shadow text-brand' : 'text-slate-500 hover:text-slate-800'}`}>{t}</button>;
  return (<div className="fixed inset-0 z-50 grid place-items-center p-4" role="dialog" aria-modal="true">
    <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm anim-fade" onClick={() => setMode(null)} />
    <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl p-7 sm:p-8 anim-pop max-h-[92vh] overflow-y-auto">
      <button aria-label="Close" onClick={() => setMode(null)} className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 text-lg">✕</button>
      <div className="w-12 h-12 rounded-2xl bg-brand text-white grid place-items-center text-2xl mb-4">🎓</div>
      <h2 className="text-2xl font-extrabold">{mode === 'login' ? 'Welcome back' : 'Create your profile'}</h2>
      <p className="text-sm text-slate-500 mt-1">{mode === 'login' ? `Log in to track your ${site?.name || ''} application.` : 'Register once, then apply and track your visa online.'}</p>
      <div className="flex gap-1 bg-slate-100 rounded-xl p-1 mt-5 mb-5">{tab('login', site?.loginText || 'Log In')}{tab('register', 'Register')}</div>
      <AuthForm key={mode} mode={mode} next={next} />
      <p className="text-sm text-center text-slate-500 mt-5">{mode === 'login' ? 'New here? ' : 'Already registered? '}
        <button type="button" onClick={() => setMode(mode === 'login' ? 'register' : 'login')} className="text-brand font-semibold">{mode === 'login' ? 'Create a profile' : 'Log in'}</button></p>
    </div></div>);
}
