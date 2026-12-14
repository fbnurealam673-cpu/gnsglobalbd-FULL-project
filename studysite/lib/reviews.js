import { q } from './db';
const TTL = 6 * 3600 * 1000;
const BASE = () => process.env.GOOGLE_PLACES_URL || 'https://places.googleapis.com/v1/places';
export const readGoogle = async () => { try { const r = await q("SELECT v FROM settings WHERE k='google'"); return r[0] ? JSON.parse(r[0].v) : {}; } catch { return {}; } };
export const saveGoogle = (g) => q("INSERT INTO settings(k,v) VALUES('google',?) ON DUPLICATE KEY UPDATE v=VALUES(v)", [JSON.stringify(g)]);

// Calls Google Places API (New) and keeps the result in the database for 6 hours.
export async function refreshGoogle(g) {
  const res = await fetch(`${BASE()}/${encodeURIComponent(g.placeId)}`, {
    headers: { 'X-Goog-Api-Key': g.apiKey, 'X-Goog-FieldMask': 'displayName,rating,userRatingCount,reviews' }, signal: AbortSignal.timeout(7000), cache: 'no-store' });
  const d = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(d?.error?.message || `Google returned ${res.status}`);
  g.cache = { at: Date.now(), name: d.displayName?.text || '', rating: d.rating || 0, total: d.userRatingCount || 0,
    reviews: (d.reviews || []).map(r => ({ src: 'google', name: r.authorAttribution?.displayName || 'Google user', photo: r.authorAttribution?.photoUri || '', url: r.authorAttribution?.uri || '',
      rating: r.rating || 5, text: r.text?.text || r.originalText?.text || '', time: r.relativePublishTimeDescription || '' })) };
  await saveGoogle(g); return g.cache;
}

export async function getGoogle() {
  const g = await readGoogle(); if (!g.enabled || !g.placeId || !g.apiKey) return null;
  let c = g.cache;
  if (!c || Date.now() - c.at > TTL) { try { c = await refreshGoogle(g); } catch { c = g.cache; if (c) { g.cache.at = Date.now() - TTL + 600000; saveGoogle(g).catch(() => {}); } } }
  if (!c) return null;
  const min = Number(g.minRating) || 1;
  return { rating: c.rating, total: c.total, placeId: g.placeId, reviews: c.reviews.filter(r => r.rating >= min && r.text) };
}
