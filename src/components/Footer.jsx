import { Link } from 'react-router-dom'
import { IconPhone, IconMail, IconClock, IconFacebook, IconInstagram, IconTwitterX, IconArrowRight } from './ui/Icons.jsx'
import Logo from './ui/Logo.jsx'

const payments = [
  ['/assets/img/home1/icon/visa-logo.svg', 'Visa'],
  ['/assets/img/home1/icon/master-card.png', 'Mastercard'],
  ['/assets/img/home1/icon/paypal-logo.svg', 'PayPal'],
  ['/assets/img/home1/icon/e-transfer.png', 'Interac e-Transfer'],
  ['/assets/img/home1/icon/skrill-logo.svg', 'Skrill'],
]

export default function Footer() {
  return (
    <footer className="sk-footer">
      <div className="sk-wrap">
        <div className="sk-footer-grid">
          <div className="sk-footer-brand">
            <Link to="/" aria-label="FlyUp Line home"><Logo className="sk-footer-logo" /></Link>
            <p>Fast booking, low prices, happy journeys. Your personal travel team for hand-picked flights worldwide.</p>
            <Link to="/flight-booking" className="sk-btn sk-btn-accent">Request a free quote <IconArrowRight /></Link>
          </div>

          <div className="sk-footer-col">
            <h2>Company</h2>
            <ul>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/flight-booking">Request a Quote</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
              <li><Link to="/privacy-policy">Privacy Policy</Link></li>
              <li><Link to="/terms-conditions">Terms &amp; Conditions</Link></li>
            </ul>
          </div>

          <div className="sk-footer-col">
            <h2>Talk to us</h2>
            <ul className="sk-footer-contact">
              <li><IconPhone /><a href="tel:+201205295295">+20 120 529 5295</a></li>
              <li><IconMail /><a href="mailto:flyupline.booking@gmail.com">flyupline.booking@gmail.com</a></li>
              <li><IconClock /><span>Available 24/7</span></li>
            </ul>
          </div>

          <div className="sk-footer-col">
            <h2>Secure payments</h2>
            <p>Pay safely once your booking is confirmed.</p>
            <ul className="sk-payments">
              {payments.map(([src, alt]) => (
                <li key={alt}><img src={src} alt={alt} loading="lazy" /></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="sk-footer-mark" aria-hidden="true"><Logo /></div>

        <div className="sk-footer-bottom">
          <span>© {new Date().getFullYear()} FlyUp Line. All rights reserved. Designed &amp; developed by Graphxify.</span>
          <div className="sk-social">
            <a href="https://www.facebook.com/share/1Xm2pf4WSC/" target="_blank" rel="noreferrer" aria-label="FlyUp Line on Facebook"><IconFacebook /></a>
            <a href="https://x.com/FlyupLine" target="_blank" rel="noreferrer" aria-label="FlyUp Line on X"><IconTwitterX /></a>
            <a href="https://www.instagram.com/flyupline/" target="_blank" rel="noreferrer" aria-label="FlyUp Line on Instagram"><IconInstagram /></a>
          </div>
        </div>
      </div>
    </footer>
  )
}
