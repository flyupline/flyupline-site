import { Link } from 'react-router-dom'
import { PlaneGlyph } from './ui/Logo.jsx'

export default function PageHero({ title, lead, bg, crumb }) {
  return (
    <section className={`sk-page-hero${bg ? ' has-media' : ''}`}>
      <div className="sk-wrap sk-page-hero-grid">
        <div>
          <nav className="sk-crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{crumb || title}</span>
          </nav>
          <h1 className="sk-page-title">{title}</h1>
          {lead && <p className="sk-lead">{lead}</p>}
        </div>
        {bg && (
          <div className="sk-page-hero-media" aria-hidden="true">
            <img src={bg} alt="" fetchPriority="high" />
            <PlaneGlyph className="sk-page-hero-plane" />
          </div>
        )}
      </div>
    </section>
  )
}
