// Self-check: node src/lib/tripParams.check.mjs
import assert from 'node:assert/strict'
import { readTrip, tripQuery } from './tripParams.js'
const r = readTrip(new URLSearchParams('trip=oneway&from=Cairo (CAI)&start=2027-01-05&end=2026-01-01&adult=99&child=-3&cabin=Hacker&purpose=Honeymoon'))
assert.equal(r.trip, 'oneway'); assert.equal(r.from, 'Cairo (CAI)'); assert.equal(r.start, '2027-01-05')
assert.equal(r.end, ''); assert.deepEqual(r.pax, { adult: 9, child: 0, infant: 0 }); assert.equal(r.cabin, 'Economy'); assert.equal(r.purpose, 'Honeymoon')
assert.equal(readTrip(new URLSearchParams('')).prefilled, false)
assert.equal(readTrip(new URLSearchParams('trip=multicity')).prefilled, false)
assert.equal(readTrip(new URLSearchParams('to=Canada')).prefilled, true)
assert.equal(readTrip(new URLSearchParams('start=<script>')).start, '')
assert.equal(tripQuery({ a: 'x y', b: '', c: 0 }), 'a=x+y&c=0')
console.log('tripParams ok')
