import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Reveal from '../ui/Reveal.jsx'
import { PlaneGlyph } from '../ui/Logo.jsx'
import { IconArrowRight, IconCheck, IconClock } from '../ui/Icons.jsx'

const steps = [
  { when: 'Now', title: 'Tell us your travel plans', text: 'Route, dates, travelers and any special requests.' },
  { when: 'Within hours', title: 'Our experts search for you', text: 'We compare consolidator fares across our airline partners.' },
  { when: 'Within 24 hours', title: 'Options land in your inbox', text: 'Hand-picked flights with a clear price breakdown.' },
  { when: 'When you choose', title: 'Confirm and fly', text: 'We book it securely and support you until you land.' },
]

// Illustrative only: no airlines, no prices. The real quote carries both.
const options = [
  { tag: 'Best value', dep: '08:45', arr: '13:30', dur: '5h 45m', stops: '1 stop' },
  { tag: 'Fastest', dep: '12:30', arr: '15:20', dur: '4h 50m', stops: 'Non-stop' },
  { tag: 'Most flexible', dep: '16:15', arr: '21:40', dur: '6h 25m', stops: '1 stop' },
]

function Tracker() {
  const ref = useRef(null)
  const [lit, setLit] = useState(0)

  // Light the steps one by one, once, when the tracker scrolls into view.
  useEffect(() => {
    const el = ref.current
    let timer
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduce) return setLit(steps.length)
      let i = 0
      timer = setInterval(() => {
        i += 1
        setLit(i)
        if (i >= steps.length) clearInterval(timer)
      }, 650)
    }, { threshold: 0.4 })
    io.observe(el)
    return () => {
      io.disconnect()
      clearInterval(timer)
    }
  }, [])

  return (
    <ol className="sk-tracker" ref={ref}>
      {steps.map(({ when, title, text }, i) => (
        <li key={title} className={i < lit ? 'is-lit' : undefined}>
          <span className="sk-tracker-dot" aria-hidden="true"><IconCheck /></span>
          <div>
            <span className="sk-tracker-when">{when}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}

export default function HowItWorks() {
  return (
    <section className="sk-section" id="how-it-works" aria-labelledby="how-title">
      <div className="sk-wrap">
        <Reveal className="sk-head">
          <h2 id="how-title" className="sk-h2">What lands in your inbox</h2>
          <p className="sk-sub">No search engines and no hidden fees. A travel team does the hard work, then sends you a clear choice.</p>
        </Reveal>
        <div className="sk-inbox">
          <Reveal className="sk-card sk-quote-preview">
            <div className="sk-qp-head">
              <div>
                <span className="sk-tag">Example</span>
                <h3>Your flight options</h3>
              </div>
              <span className="sk-qp-route">CAI <PlaneGlyph className="sk-qp-plane" /> CDG</span>
            </div>
            <ul className="sk-qp-list">
              {options.map((o) => (
                <li key={o.tag}>
                  <span className="sk-qp-badge">{o.tag}</span>
                  <div className="sk-qp-times">
                    <strong>{o.dep}</strong>
                    <span className="sk-qp-line"><em>{o.dur}</em><i /><em>{o.stops}</em></span>
                    <strong>{o.arr}</strong>
                  </div>
                  <span className="sk-qp-fare">Fare in your quote</span>
                </li>
              ))}
            </ul>
            <p className="sk-qp-note"><IconClock /> Real quotes name the airlines and fares, within 24 hours.</p>
          </Reveal>
          <Reveal className="sk-card sk-tracker-card" delay={120}>
            <h3 className="sk-card-title">Your request, step by step</h3>
            <Tracker />
            <Link to="/flight-booking" className="sk-btn sk-btn-accent">Request a free quote <IconArrowRight /></Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
