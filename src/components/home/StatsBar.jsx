import { IconClock, IconHeadset, IconGlobe, IconShield } from '../ui/Icons.jsx'

const stats = [
  { Icon: IconClock, title: '24-hour response', text: 'Personalized options, fast' },
  { Icon: IconHeadset, title: '24/7 human support', text: 'Real people, every step' },
  { Icon: IconGlobe, title: 'Worldwide coverage', text: 'Flights across the globe' },
  { Icon: IconShield, title: 'Secure payments', text: 'Pay only once you confirm' },
]

const payments = [
  ['/assets/img/home1/icon/visa-logo.svg', 'Visa'],
  ['/assets/img/home1/icon/master-card.png', 'Mastercard'],
  ['/assets/img/home1/icon/paypal-logo.svg', 'PayPal'],
  ['/assets/img/home1/icon/e-transfer.png', 'Interac e-Transfer'],
  ['/assets/img/home1/icon/skrill-logo.svg', 'Skrill'],
]

export default function StatsBar() {
  return (
    <section className="sk-trust" aria-label="Why travelers trust FlyUp Line">
      <div className="sk-wrap">
        <ul className="sk-trust-grid">
          {stats.map(({ Icon, title, text }) => (
            <li key={title}>
              <span className="sk-ico"><Icon /></span>
              <div><strong>{title}</strong><span>{text}</span></div>
            </li>
          ))}
        </ul>
        <ul className="sk-pay-row" aria-label="Accepted payment methods">
          {payments.map(([src, alt]) => <li key={alt}><img src={src} alt={alt} loading="lazy" /></li>)}
        </ul>
      </div>
    </section>
  )
}
