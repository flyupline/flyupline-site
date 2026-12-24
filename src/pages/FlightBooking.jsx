import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'
import RouteFields from '../components/booking/RouteFields.jsx'
import PassengerDropdown from '../components/booking/PassengerDropdown.jsx'
import { DateRangeField, SingleDateField } from '../components/booking/DateField.jsx'
import { SuccessPanel, ErrorNotice } from '../components/booking/FormFeedback.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import { submitRequest } from '../lib/submitRequest.js'
import { EMAIL_PATTERN, PHONE_PATTERN } from '../lib/validation.js'
import usePageMeta from '../lib/usePageMeta.js'
import { readTrip } from '../lib/tripParams.js'
import { IconShield, IconClock, IconTag, IconHeadset, IconPhone, IconMail, IconCheck, IconPlus, IconX } from '../components/ui/Icons.jsx'

function CabinClassField({ value = 'Economy' }) {
  return (
    <div className="field">
      <label htmlFor="quote-cabin">Cabin class</label>
      <select id="quote-cabin" name="cabin_class" defaultValue={value}>
        <option>Economy</option>
        <option>Business</option>
        <option>First Class</option>
      </select>
    </div>
  )
}

function PersonalFields({ trip }) {
  return (
    <>
      <h3 className="h3 sk-form-step" id="contact-details">Your contact details</h3>
      <div className="form-grid">
        <div className="field full">
          <label htmlFor="quote-name">Full name*</label>
          <input
            id="quote-name"
            data-autofocus={trip.prefilled || undefined}
            name="fullname"
            type="text"
            placeholder="Full name"
            required
            minLength={2}
            autoComplete="name"
            title="Please enter your full name."
          />
        </div>
        <div className="field">
          <label htmlFor="quote-email">Email*</label>
          <input
            id="quote-email"
            name="email"
            type="email"
            placeholder="you@email.com"
            required
            pattern={EMAIL_PATTERN}
            autoComplete="email"
            title="Enter a valid email address, e.g. you@email.com. This is where we'll send your options."
          />
        </div>
        <div className="field">
          <label htmlFor="quote-phone">Phone (optional)</label>
          <input
            id="quote-phone"
            name="phone"
            type="tel"
            placeholder="e.g. +20 120 529 5295"
            pattern={PHONE_PATTERN}
            autoComplete="tel"
            title="Enter a valid phone number (7–20 digits), or leave blank."
          />
        </div>
        <div className="field full">
          <label htmlFor="quote-notes">Notes (optional)</label>
          <textarea id="quote-notes" name="message" placeholder="Seat preferences, baggage, special requests..." defaultValue={trip.purpose ? `Trip type: ${trip.purpose}` : undefined}></textarea>
        </div>
      </div>
    </>
  )
}

function FormFoot({ sending }) {
  return (
    <div className="form-foot">
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: 'none' }} />
      <button type="submit" className="btn btn-primary btn-lg" disabled={sending}>
        {sending ? 'Sending...' : 'Send my request'}
      </button>
      <ul className="reassure">
        <li><IconCheck /> Free, no-obligation quote</li>
        <li><IconCheck /> Response within 24 hours</li>
        <li><IconCheck /> No payment needed now</li>
      </ul>
    </div>
  )
}

function useQuoteForm(endpoint) {
  const [status, setStatus] = useState('idle')

  const onSubmit = async (e) => {
    e.preventDefault()
    if (status === 'sending') return
    setStatus('sending')
    try {
      await submitRequest(endpoint, e.target)
      setStatus('success')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch {
      setStatus('error')
    }
  }

  return { status, setStatus, onSubmit }
}

function RoundtripForm({ trip }) {
  const { status, setStatus, onSubmit } = useQuoteForm('Roundtrip flight quote request')
  if (status === 'success') return <SuccessPanel onReset={() => setStatus('idle')} resetLabel="Request another quote" />

  return (
    <form onSubmit={onSubmit}>
      {status === 'error' && <ErrorNotice />}
      <RouteFields initialFrom={trip.from} initialTo={trip.to} />
      <div className="form-grid trip-grid">
        <DateRangeField name="multiCityDate4" label="Travel dates" initialStart={trip.start} initialEnd={trip.end} />
        <CabinClassField value={trip.cabin} />
        <PassengerDropdown initial={trip.pax} />
      </div>
      <PersonalFields trip={trip} />
      <FormFoot sending={status === 'sending'} />
    </form>
  )
}

function OnewayForm({ trip }) {
  const { status, setStatus, onSubmit } = useQuoteForm('One-way flight quote request')
  if (status === 'success') return <SuccessPanel onReset={() => setStatus('idle')} resetLabel="Request another quote" />

  return (
    <form onSubmit={onSubmit}>
      {status === 'error' && <ErrorNotice />}
      <RouteFields initialFrom={trip.from} initialTo={trip.to} />
      <div className="form-grid trip-grid">
        <SingleDateField name="onewaydate" label="Departure date" initial={trip.start} />
        <CabinClassField value={trip.cabin} />
        <PassengerDropdown initial={trip.pax} />
      </div>
      <PersonalFields trip={trip} />
      <FormFoot sending={status === 'sending'} />
    </form>
  )
}

function MulticityForm({ trip }) {
  const { status, setStatus, onSubmit } = useQuoteForm('Multi-city flight quote request')
  const [extraTrip, setExtraTrip] = useState(false)
  if (status === 'success') return <SuccessPanel onReset={() => setStatus('idle')} resetLabel="Request another quote" />

  return (
    <form onSubmit={onSubmit}>
      {status === 'error' && <ErrorNotice />}

      <div className="trip-row">
        <span className="tag">Trip 1</span>
        <RouteFields initialFrom={trip.from} initialTo={trip.to} />
        <div className="form-grid trip-grid">
          <DateRangeField name="multiCityDate1" label="Dates" />
        </div>
      </div>

      <div className="trip-row">
        <span className="tag">Trip 2</span>
        <RouteFields />
        <div className="form-grid trip-grid">
          <DateRangeField name="multiCityDate2" label="Dates" />
        </div>
      </div>

      {extraTrip && (
        <div className="trip-row">
          <span className="tag">Trip 3</span>
          <RouteFields required={extraTrip} />
          <div className="form-grid trip-grid">
            <DateRangeField name="multiCityDate3" label="Dates" required={extraTrip} defaultToWeek={false} />
          </div>
        </div>
      )}

      <button type="button" className="add-trip" onClick={() => setExtraTrip((v) => !v)}>
        {extraTrip ? <><IconX style={{ width: 16, height: 16 }} /> Remove trip 3</> : <><IconPlus style={{ width: 16, height: 16 }} /> Add another trip</>}
      </button>

      <div className="form-grid trip-grid">
        <CabinClassField value={trip.cabin} />
        <PassengerDropdown initial={trip.pax} />
      </div>
      <PersonalFields trip={trip} />
      <FormFoot sending={status === 'sending'} />
    </form>
  )
}

const tripTabs = [
  { id: 'roundtrip', label: 'Roundtrip', Form: RoundtripForm },
  { id: 'oneway', label: 'One-way', Form: OnewayForm },
  { id: 'multicity', label: 'Multi-city', Form: MulticityForm },
]

export default function FlightBooking() {
  const [searchParams] = useSearchParams()
  const [trip] = useState(() => readTrip(searchParams))
  const [activeTab, setActiveTab] = useState(trip.trip)
  const panelRef = useRef(null)

  // Arriving from the home console or a destination card: the trip is filled in, so go straight to contact details.
  useEffect(() => {
    if (!trip.prefilled) return
    const name = panelRef.current?.querySelector('[data-autofocus]')
    if (!name) return
    name.focus({ preventScroll: true })
    panelRef.current.scrollIntoView({ block: 'start' })
  }, [trip.prefilled])
  usePageMeta(
    'Request a Flight Quote | FlyUp Line',
    'Tell us your travel plans and FlyUp Line’s travel experts will send you personalized flight options and prices within 24 hours. Free, no-obligation quotes.'
  )

  const ActiveForm = tripTabs.find((t) => t.id === activeTab).Form

  return (
    <>
      <PageHero
        title="Request a Flight Quote"
        crumb="Request a Quote"
        lead="Share your trip details and our travel experts will hand-pick the best available fares for you. Free, with no obligation."
        bg="/assets/img/innerpage/inner-banner-flight-booking-bg.jpg"
      />
      <div className="container section-tight">
        <div className="quote-layout">
          <div className="panel" ref={panelRef}>
            {trip.prefilled && (
              <p className="sk-prefill-note" role="status">
                Your trip details are filled in. Check them, then add where we should send your options.
              </p>
            )}
            <div className="segmented" role="tablist" aria-label="Trip type">
              {tripTabs.map(({ id, label }) => (
                <button
                  key={id}
                  role="tab"
                  aria-selected={activeTab === id}
                  className={activeTab === id ? 'active' : undefined}
                  onClick={() => setActiveTab(id)}
                >
                  {label}
                </button>
              ))}
            </div>
            <ActiveForm trip={trip} />
          </div>

          <Reveal className="aside-card" delay={120}>
            <h3>Your personal travel team</h3>
            <ul className="aside-list">
              <li><IconClock /> Hand-picked flight options in your inbox within 24 hours.</li>
              <li><IconTag /> Consolidator fares you won&apos;t find on public search engines.</li>
              <li><IconHeadset /> A real person supports you before, during, and after your trip.</li>
              <li><IconShield /> Secure payment only after you confirm your booking.</li>
            </ul>
            <div className="aside-contact">
              <span>Prefer to talk it through?</span>
              <a href="tel:+201205295295"><IconPhone /> +20 120 529 5295</a>
              <a href="mailto:flyupline.booking@gmail.com"><IconMail /> flyupline.booking@gmail.com</a>
            </div>
          </Reveal>
        </div>
      </div>
    </>
  )
}
