import { Link } from 'react-router-dom'
import Reveal from '../ui/Reveal.jsx'
import { PlaneGlyph } from '../ui/Logo.jsx'
import { IconPhone, IconMail, IconArrowRight } from '../ui/Icons.jsx'

export default function CtaBand() {
  return (
    <section className="sk-section sk-cta-section" aria-labelledby="cta-title">
      <div className="sk-wrap">
        <Reveal className="sk-cta">
          <div className="sk-cta-route" aria-hidden="true">
            <svg viewBox="0 0 520 300" width="520" height="300"><path pathLength="1" d="M20 270 C 140 250, 200 120, 300 130 S 440 90, 500 20" /></svg>
            <PlaneGlyph className="sk-cta-plane" />
          </div>
          <h2 id="cta-title">Let&apos;s find your next flight</h2>
          <p>Share your plans and get hand-picked options with prices in your inbox within 24 hours. Free, with no obligation.</p>
          <div className="sk-cta-actions">
            <Link to="/flight-booking" className="sk-btn sk-btn-ink sk-btn-lg">Request a free quote <IconArrowRight /></Link>
            <a href="tel:+201205295295" className="sk-btn sk-btn-line sk-btn-lg"><IconPhone /> Call an expert</a>
          </div>
          <a href="mailto:flyupline.booking@gmail.com" className="sk-cta-mail"><IconMail /> flyupline.booking@gmail.com</a>
        </Reveal>
      </div>
    </section>
  )
}
