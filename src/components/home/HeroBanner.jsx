import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import RouteFields from '../booking/RouteFields.jsx'
import PassengerDropdown from '../booking/PassengerDropdown.jsx'
import { DateRangeField, SingleDateField } from '../booking/DateField.jsx'
import FlightScene from './FlightScene.jsx'
import { IconArrowRight } from '../ui/Icons.jsx'
import { CABINS, PURPOSES, tripQuery } from '../../lib/tripParams.js'

const today = new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

function QuoteConsole() {
  const navigate = useNavigate()
  const [trip, setTrip] = useState('roundtrip')
  const [purpose, setPurpose] = useState('')

  const onSubmit = (e) => {
    e.preventDefault()
    const f = e.currentTarget
    const fd = new FormData(f)
    const dates = f.querySelector('[data-start]')
    navigate(
      `/flight-booking?${tripQuery({
        trip,
        from: fd.get('from[]'),
        to: fd.get('to[]'),
        start: dates?.dataset.start,
        end: trip === 'roundtrip' ? dates?.dataset.end : '',
        adult: fd.get('adult_quantity'),
        child: fd.get('child_quantity'),
        infant: fd.get('infant_quantity'),
        cabin: fd.get('cabin_class'),
        purpose,
      })}`
    )
  }

  return (
    <form className="sk-console" onSubmit={onSubmit} aria-label="Start your free flight quote">
      <div className="sk-console-top">
        <div className="sk-seg" role="group" aria-label="Trip type">
          {[['roundtrip', 'Round trip'], ['oneway', 'One-way']].map(([id, label]) => (
            <button key={id} type="button" aria-pressed={trip === id} onClick={() => setTrip(id)}>{label}</button>
          ))}
          <Link to="/flight-booking?trip=multicity" className="sk-seg-link">Multi-city</Link>
        </div>
        <div className="sk-console-meta">
          <PassengerDropdown />
          <div className="field sk-cabin">
            <label htmlFor="hero-cabin">Cabin</label>
            <select id="hero-cabin" name="cabin_class" defaultValue="Economy">
              {CABINS.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
        </div>
      </div>

      <div className={`sk-console-row ${trip}`}>
        <RouteFields required={false} />
        {trip === 'roundtrip'
          ? <DateRangeField name="hero_dates" label="Travel dates" required={false} />
          : <SingleDateField name="hero_date" label="Departure" required={false} />}
        <button type="submit" className="sk-btn sk-btn-accent sk-btn-lg sk-console-go">
          Get my free quote <IconArrowRight />
        </button>
      </div>

      <div className="sk-purpose" role="group" aria-label="Travelling for">
        <span>Travelling for</span>
        {PURPOSES.map((p) => (
          <button key={p} type="button" className="sk-chip" aria-pressed={purpose === p} onClick={() => setPurpose(purpose === p ? '' : p)}>
            {p}
          </button>
        ))}
      </div>
    </form>
  )
}

export default function HeroBanner() {
  return (
    <section className="sk-hero" aria-labelledby="hero-title">
      <div className="sk-wrap sk-hero-grid">
        <div className="sk-hero-copy">
          <p className="sk-date">{today}</p>
          <h1 id="hero-title" className="sk-display">
            <span className="sk-line"><span>The right flight,</span></span>
            <span className="sk-line"><span className="sk-accent">found for you.</span></span>
          </h1>
          <p className="sk-lead">
            Tell us where you&apos;re going. Our experts send hand-picked flight options within 24 hours, free.
          </p>
        </div>
        <FlightScene />
      </div>
      <div className="sk-wrap sk-hero-console">
        <QuoteConsole />
      </div>
    </section>
  )
}
