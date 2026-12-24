import { useEffect, useState } from 'react'
import Reveal from '../ui/Reveal.jsx'
import { IconStar, IconArrowLeft, IconArrowRight } from '../ui/Icons.jsx'

// The site's existing customer reviews, shortened to fit at a glance.
const testimonials = [
  { author: 'Ahmed R.', quote: 'The support team responded fast and resolved my booking issue within hours. I’ve never had such a smooth experience with a travel agency.' },
  { author: 'Jessica M.', quote: 'They took care of all my travel details. From the best flight options to quick confirmations, everything was handled professionally.' },
  { author: 'Sarah L.', quote: 'I needed an affordable last-minute flight and their team quickly found me the best deal. I highly recommend them.' },
]

export default function Testimonials() {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const go = (d) => setI((n) => (n + d + testimonials.length) % testimonials.length)

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => go(1), 7000)
    return () => clearInterval(t)
  }, [paused])

  const { author, quote } = testimonials[i]
  return (
    <section className="sk-section sk-testi-section" aria-labelledby="testi-title">
      <div className="sk-wrap">
        <Reveal
          className="sk-testi"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <h2 id="testi-title" className="sk-h2">What our travelers say</h2>
          <div className="sk-stars" role="img" aria-label="5 out of 5 stars">
            {[0, 1, 2, 3, 4].map((s) => <IconStar key={s} />)}
          </div>
          <figure key={author} className="sk-testi-quote" aria-live="polite">
            <blockquote>“{quote}”</blockquote>
            <figcaption>{author}</figcaption>
          </figure>
          <div className="sk-testi-nav">
            <button type="button" className="sk-icon-btn" onClick={() => go(-1)} aria-label="Previous review"><IconArrowLeft /></button>
            <span className="sk-testi-count">{i + 1} / {testimonials.length}</span>
            <button type="button" className="sk-icon-btn" onClick={() => go(1)} aria-label="Next review"><IconArrowRight /></button>
          </div>
          {/* Shows time until the next review; restarts on change or resume. */}
          <span key={`${i}-${paused}`} className={`sk-testi-timer${paused ? ' is-paused' : ''}`} aria-hidden="true"><i /></span>
        </Reveal>
      </div>
    </section>
  )
}
