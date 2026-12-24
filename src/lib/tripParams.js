// Trip details carried from the hero console (or a destination card) to the quote form via the URL.
// Everything read back is validated: the URL is user-editable.
export const CABINS = ['Economy', 'Business', 'First Class']
export const PURPOSES = ['Holiday', 'Family', 'Honeymoon', 'Business', 'Group']
const ISO = /^\d{4}-\d{2}-\d{2}$/

const text = (v) => (typeof v === 'string' ? v.trim().slice(0, 80) : '')
const count = (v, min, max) => {
  const n = Number.parseInt(v, 10)
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : min
}

export function tripQuery(t) {
  const q = new URLSearchParams()
  for (const [k, v] of Object.entries(t)) if (v !== '' && v != null) q.set(k, String(v))
  return q.toString()
}

export function readTrip(sp) {
  const trip = ['roundtrip', 'oneway', 'multicity'].includes(sp.get('trip')) ? sp.get('trip') : 'roundtrip'
  const start = ISO.test(sp.get('start') || '') ? sp.get('start') : ''
  const end = ISO.test(sp.get('end') || '') && start && sp.get('end') >= start ? sp.get('end') : ''
  return {
    trip,
    from: text(sp.get('from')),
    to: text(sp.get('to')),
    start,
    end,
    pax: { adult: count(sp.get('adult'), 1, 9), child: count(sp.get('child'), 0, 9), infant: count(sp.get('infant'), 0, 9) },
    cabin: CABINS.includes(sp.get('cabin')) ? sp.get('cabin') : 'Economy',
    purpose: PURPOSES.includes(sp.get('purpose')) ? sp.get('purpose') : '',
    prefilled: [...sp.keys()].some((k) => k !== 'trip'), // a bare ?trip= (Multi-city link) fills nothing in
  }
}
