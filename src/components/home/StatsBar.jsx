import Reveal from '../ui/Reveal.jsx'
import { IconClock, IconHeadset, IconGlobe, IconShield } from '../ui/Icons.jsx'

const stats = [
  { Icon: IconClock, title: '24-hour response', text: 'Personalized options, fast' },
  { Icon: IconHeadset, title: '24/7 human support', text: 'Real people, every step' },
  { Icon: IconGlobe, title: 'Worldwide coverage', text: 'Flights across the globe' },
  { Icon: IconShield, title: 'Secure payments', text: 'Pay only once you confirm' },
]

export default function StatsBar() {
  return (
    <section className="sk-trust" aria-label="Why travelers trust FlyUp Line">
      <div className="sk-wrap">
        <Reveal as="ul" className="sk-trust-grid">
          {stats.map(({ Icon, title, text }) => (
            <li key={title}>
              <span className="sk-ico"><Icon /></span>
              <div><strong>{title}</strong><span>{text}</span></div>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
