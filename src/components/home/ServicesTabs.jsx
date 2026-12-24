import { Link } from 'react-router-dom'
import Reveal from '../ui/Reveal.jsx'
import { IconPlane, IconHeadset, IconTag, IconCalendar, IconArrowRight } from '../ui/Icons.jsx'

const services = [
  { Icon: IconPlane, title: 'Flight booking', text: 'Best available fares for domestic and international trips, through our airline partnerships.' },
  { Icon: IconHeadset, title: 'Support around the clock', text: 'Changes, cancellations and special requests, handled 24/7 by a real person.', featured: true },
  { Icon: IconTag, title: 'Deals and discounts', text: 'Flash sales, limited-time promotions and early-bird fares to popular destinations.' },
  { Icon: IconCalendar, title: 'Flexible options', text: 'Refundable tickets, open dates and multi-city itineraries built around you.' },
]

export default function ServicesTabs() {
  return (
    <section className="sk-section" aria-labelledby="why-title">
      <div className="sk-wrap">
        <Reveal className="sk-head">
          <h2 id="why-title" className="sk-h2">Why travelers book with FlyUp Line</h2>
          <p className="sk-sub">Two years of trusted travel expertise, with consolidator fares you won&apos;t find on public search engines.</p>
        </Reveal>
        <div className="sk-bento">
          <Reveal className="sk-bento-photo">
            <img src="/assets/img/home2/holiday-flyup-line-banner.jpg" alt="Travelers on holiday" loading="lazy" />
          </Reveal>
          {services.map(({ Icon, title, text, featured }, i) => (
            <Reveal key={title} className={`sk-bento-cell${featured ? ' is-featured' : ''}`} delay={i * 70}>
              <span className="sk-ico"><Icon /></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </Reveal>
          ))}
        </div>
        <Link to="/about" className="sk-link">More about us <IconArrowRight /></Link>
      </div>
    </section>
  )
}
