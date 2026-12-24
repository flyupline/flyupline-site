import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { IconArrowRight, IconPhone } from './ui/Icons.jsx'

// Mobile-only quote bar that appears once the first screen has scrolled away.
export default function StickyCta() {
  const { pathname } = useLocation()
  const ref = useRef(null)
  const [show, setShow] = useState(false)
  const hidden = pathname === '/flight-booking' || pathname === '/contact'

  useEffect(() => {
    if (hidden) return
    const io = new IntersectionObserver(([e]) => setShow(!e.isIntersecting))
    io.observe(ref.current)
    return () => io.disconnect()
  }, [hidden])

  if (hidden) return null
  return (
    <>
      <div ref={ref} className="sticky-cta-sentinel" aria-hidden="true" />
      <div className={`sk-sticky-cta${show ? ' show' : ''}`} inert={!show}>
        <a href="tel:+201205295295" className="sk-icon-btn" aria-label="Call an expert"><IconPhone /></a>
        <Link to="/flight-booking" className="sk-btn sk-btn-accent">Request a free quote <IconArrowRight /></Link>
      </div>
    </>
  )
}
