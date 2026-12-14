import { guard } from '@/lib/auth';
import { NextResponse } from 'next/server';
import { readGoogle, saveGoogle, refreshGoogle } from '@/lib/reviews';
export const dynamic = 'force-dynamic';
const view = (g) => ({ placeId: g.placeId || '', enabled: !!g.enabled, minRating: g.minRating || 1, hasKey: !!g.apiKey, cache: g.cache ? { at: g.cache.at, name: g.cache.name, rating: g.cache.rating, total: g.cache.total, count: g.cache.reviews.length } : null });
export async function GET() { const x = await guard(); if (x) return x; return NextResponse.json(view(await readGoogle())); }
export async function PUT(req) { const x = await guard(); if (x) return x;
  const b = await req.json().catch(() => ({})); const g = await readGoogle();
  const id = String(b.placeId || '').trim().slice(0, 200); if (id !== g.placeId) delete g.cache;
  g.placeId = id; g.enabled = !!b.enabled; g.minRating = Math.min(5, Math.max(1, Number(b.minRating) || 1));
  if (String(b.apiKey || '').trim()) { g.apiKey = String(b.apiKey).trim().slice(0, 200); delete g.cache; }
  await saveGoogle(g); return NextResponse.json(view(g)); }
// "Refresh now": fetch from Google immediately and report the real result or Google's error.
export async function POST() { const x = await guard(); if (x) return x;
  const g = await readGoogle(); if (!g.placeId || !g.apiKey) return NextResponse.json({ error: 'Add the Place ID and API key first, then Save.' }, { status: 400 });
  try { await refreshGoogle(g); return NextResponse.json(view(g)); } catch (e) { return NextResponse.json({ error: 'Google said: ' + e.message }, { status: 400 }); } }
