import { useState } from 'react'
import { Link } from 'react-router-dom'
import Reveal from '../ui/Reveal.jsx'
import { IconChevronDown, IconPhone, IconArrowRight } from '../ui/Icons.jsx'

const faqs = [
  { q: 'How do I book a flight with FlyUp Line?', a: 'Submit a quote request with your route, dates and travelers. Our experts search the best available fares and email you personalized options within 24 hours. Once you choose one, we complete the booking for you.' },
  { q: 'Do I pay anything when I request a quote?', a: 'No. Quotes are completely free and come with no obligation. You only pay once you’ve chosen a flight option and confirmed your booking with our team.' },
  { q: 'How fast will I receive my flight options?', a: 'Our team processes requests around the clock and sends personalized options with a clear price breakdown within 24 hours.' },
  { q: 'Which payment methods do you accept?', a: 'We accept Visa, Mastercard, PayPal, Interac e-Transfer and Skrill. All payments are processed securely once your booking is confirmed.' },
  { q: 'Can I change my booking after it’s confirmed?', a: 'Yes. We offer flexible options including refundable tickets and date changes. Change fees and policies depend on the airline, and our team walks you through them before you commit.' },
]

export default function FaqSection() {
  const [open, setOpen] = useState(0)

  return (
    <section className="sk-section" aria-labelledby="faq-title">
      <div className="sk-wrap sk-faq">
        <Reveal className="sk-faq-side">
          <p className="sk-eyebrow">Good to know</p>
          <h2 id="faq-title" className="sk-h2">Questions, answered</h2>
          <div className="sk-card sk-faq-help">
            <h3>Still deciding?</h3>
            <p>Talk it through with a travel expert, any time of day.</p>
            <a href="tel:+201205295295" className="sk-btn sk-btn-ghost"><IconPhone /> Call an expert</a>
          </div>
        </Reveal>
        <div className="sk-faq-list">
          {faqs.map(({ q, a }, i) => (
            <Reveal key={q} delay={i * 60}>
              <div className={`sk-faq-item${open === i ? ' open' : ''}`}>
                <h3>
                  <button className="sk-faq-q" aria-expanded={open === i} aria-controls={`faq-a-${i}`} id={`faq-q-${i}`} onClick={() => setOpen(open === i ? -1 : i)}>
                    {q}
                    <IconChevronDown />
                  </button>
                </h3>
                <div className="sk-faq-a" id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`}>
                  <div><p>{a}</p></div>
                </div>
              </div>
            </Reveal>
          ))}
          <Link to="/flight-booking" className="sk-link">Ready? Request a free quote <IconArrowRight /></Link>
        </div>
      </div>
    </section>
  )
}
