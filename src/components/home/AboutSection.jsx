import Reveal from '../ui/Reveal.jsx'
import { IconCheck } from '../ui/Icons.jsx'

const points = [
  'Consolidator and net-fare airline agreements',
  'Custom holiday and group itineraries',
  'Safety-first, fully supported travel',
  'Strong prices on leisure and business trips',
]

export default function AboutSection() {
  return (
    <section className="sk-section" aria-labelledby="about-title">
      <div className="sk-wrap sk-story">
        <Reveal className="sk-story-media">
          <img src="/assets/img/home2/home2-about-img1.png" alt="The FlyUp Line travel experience" loading="lazy" />
          <div className="sk-story-badge"><strong>02</strong><span>Years of trusted travel expertise</span></div>
        </Reveal>
        <Reveal className="sk-story-body" delay={100}>
          <h2 id="about-title" className="sk-h2">Travel planning, done by people</h2>
          <p className="sk-sub">
            We&apos;re a travel agency built on affordability, convenience and genuinely personal service. Through
            consolidator agreements with most major airlines, we secure competitive rates you won&apos;t find on public
            search engines, then handle every detail of the booking for you.
          </p>
          <ul className="sk-checks">
            {points.map((p) => <li key={p}><IconCheck /> {p}</li>)}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
