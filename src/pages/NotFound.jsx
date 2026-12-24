import { Link } from 'react-router-dom'
import usePageMeta from '../lib/usePageMeta.js'
import { PlaneGlyph } from '../components/ui/Logo.jsx'
import { IconArrowRight } from '../components/ui/Icons.jsx'

export default function NotFound() {
  usePageMeta('Page Not Found | FlyUp Line', 'The page you were looking for could not be found.')
  return (
    <section className="sk-404">
      <div className="sk-wrap">
        <div className="sk-404-board" aria-hidden="true">
          <span>4</span><PlaneGlyph className="sk-404-plane" /><span>4</span>
        </div>
        <h1 className="sk-page-title">This page has taken off</h1>
        <p className="sk-lead">The link may be outdated or mistyped. Head back home, or tell us where you want to go and our experts take it from there.</p>
        <div className="sk-404-actions">
          <Link to="/flight-booking" className="sk-btn sk-btn-accent sk-btn-lg">Request a free quote <IconArrowRight /></Link>
          <Link to="/" className="sk-btn sk-btn-ghost sk-btn-lg">Back to home</Link>
        </div>
      </div>
    </section>
  )
}
