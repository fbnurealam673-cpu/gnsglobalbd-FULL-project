'use client';
import Link from 'next/link';
import { useState } from 'react';
export default function Finder({ f }) {
  const [cit, setCit] = useState(f.citizens[0] || ''); const [ci, setCi] = useState(''); const [vi, setVi] = useState(''); const [res, setRes] = useState(null);
  const country = f.countries[ci];
  const sel = 'w-full border rounded-xl px-3 py-3 text-sm bg-white disabled:bg-slate-100 disabled:text-slate-400 mt-1';
  return (<div id="finder" className="scroll-mt-24 rounded-3xl p-[3px] bg-gradient-to-r from-brand to-sky-300 shadow-xl"><div className="bg-white rounded-[21px] p-5 md:p-6">
    <h2 className="font-bold text-lg mb-3">{f.title} <span className="font-normal text-sm text-slate-500 block md:inline md:ml-2">{f.sub}</span></h2>
    <div className="grid md:grid-cols-4 gap-4 items-end">
      <label className="text-sm font-medium"><span className="text-red-500">*</span> I’m a citizen of<select value={cit} onChange={e => setCit(e.target.value)} className={sel}>{f.citizens.map(c => <option key={c}>{c}</option>)}</select></label>
      <label className="text-sm font-medium"><span className="text-red-500">*</span> Traveling to<select value={ci} onChange={e => { setCi(e.target.value); setVi(''); setRes(null); }} className={sel}><option value="">Travelling country</option>{f.countries.map((c, i) => <option key={i} value={i}>{c.flag} {c.name}</option>)}</select></label>
      <label className="text-sm font-medium">Visa category<select disabled={!country} value={vi} onChange={e => { setVi(e.target.value); setRes(null); }} className={sel}><option value="">Visa category</option>{country?.visas.map((v, i) => <option key={i} value={i}>{v.type}</option>)}</select></label>
      <button disabled={!country || vi === ''} onClick={() => setRes(country.visas[vi])} className="rounded-xl py-3 font-semibold bg-brand text-white disabled:bg-slate-200 disabled:text-slate-400">Check details</button></div>
    {res && <div className="mt-5 pt-5 border-t grid md:grid-cols-3 gap-5 text-sm">
      <div><p className="text-xs text-slate-500">{cit} → {country.name}</p><h3 className="text-xl font-bold">{res.type}</h3><p className="mt-2"><b>Fee:</b> {res.fee}</p><p><b>Processing:</b> {res.time}</p>{res.note && <p className="mt-2 text-slate-600">{res.note}</p>}</div>
      <div><b>Documents</b><ul className="list-disc pl-5 mt-1 space-y-1">{res.documents.map((d, i) => <li key={i}>{d}</li>)}</ul></div>
      <div className="flex items-end"><Link href={`/student/dashboard?country=${encodeURIComponent(country.name)}&visa=${encodeURIComponent(res.type)}`} className="bg-accent font-semibold rounded-full px-6 py-3">Start application</Link></div></div>}
  </div></div>);
}
