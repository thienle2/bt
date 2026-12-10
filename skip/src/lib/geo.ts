import { byId, HOME, type Place } from '../data/places';

const R_MILES = 3958.8;
const rad = (d: number) => (d * Math.PI) / 180;

export function milesBetween(a: { lat: number; lon: number }, b: { lat: number; lon: number }) {
  const dLat = rad(b.lat - a.lat);
  const dLon = rad(b.lon - a.lon);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLon / 2) ** 2;
  return 2 * R_MILES * Math.asin(Math.sqrt(h));
}

export type Origin = { name: string; lat: number; lon: number };

/** Where the user is now: the place they skipped to, or home. */
export const originFor = (awayId: string | null): Origin => {
  const p = awayId ? byId(awayId) : undefined;
  return p ? { name: p.location.split(',')[0], lat: p.lat, lon: p.lon } : HOME;
};

export const milesFromHome = (p: Place) => milesBetween(HOME, p);

/** 1 credit per 190 miles, minimum 5. Boston → Prague (~3,860 mi) comes out at the designed 20. */
export const costOf = (p: Place, from: Origin = HOME) => Math.max(5, Math.round(milesBetween(from, p) / 190));

export const fmtMiles = (n: number) => Math.round(n).toLocaleString('en-US');

export function localTime(tz: string, now = new Date(), style: 'short' | 'upper' = 'short') {
  const s = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone: tz }).format(now);
  return style === 'upper' ? s : s.replace(' AM', 'am').replace(' PM', 'pm');
}

export const toC = (f: number) => Math.round(((f - 32) * 5) / 9);

/** "Christ the Redeemer · 83°F · 3:00pm" — the meta line used across rows and cards. */
export function metaLine(p: Place, now?: Date) {
  return [p.landmark, p.sky, `${p.tempF}°F`, localTime(p.tz, now)].filter(Boolean).join(' ‧ ');
}
