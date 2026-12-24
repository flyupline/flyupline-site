import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { IconMenu, IconX, IconPhone, IconMail, IconArrowRight } from './ui/Icons.jsx'
import ThemeToggle from './ui/ThemeToggle.jsx'
import Logo from './ui/Logo.jsx'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/flight-booking', label: 'Request a Quote' },
  { to: '/contact', label: 'Contact' },
]

const PHONE = '+20 120 529 5295'
const PHONE_HREF = 'tel:+201205295295'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const menuRef = useRef(null)
  const openBtnRef = useRef(null)
  const closeBtnRef = useRef(null)
  const sentinelRef = useRef(null)

  // Glass header once the top sentinel leaves the viewport (no scroll listener).
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setScrolled(!e.isIntersecting))
    io.observe(sentinelRef.current)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  // Menu is a modal dialog: focus moves in, Tab stays inside, Escape closes, focus returns to the button.
  useEffect(() => {
    if (!open) return
    const menu = menuRef.current
    const openBtn = openBtnRef.current
    closeBtnRef.current?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') return setOpen(false)
      if (e.key !== 'Tab') return
      const items = menu.querySelectorAll('a[href], button')
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      const lost = document.activeElement
      if (!lost || lost === document.body || menu.contains(lost)) openBtn?.focus()
    }
  }, [open])

  return (
    <>
      <div ref={sentinelRef} className="header-sentinel" aria-hidden="true" />
      <header className={`sk-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="sk-wrap sk-header-inner">
          <Link to="/" className="sk-logo" aria-label="FlyUp Line home">
            <Logo animate title="FlyUp Line" />
          </Link>
          <nav className="sk-nav" aria-label="Main">
            {navItems.map(({ to, label }) => (
              <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => (isActive ? 'active' : undefined)}>
                {label}
              </NavLink>
            ))}
          </nav>
          <div className="sk-actions">
            <ThemeToggle className="sk-icon-btn" />
            <a href={PHONE_HREF} className="sk-icon-btn sk-hide-sm" aria-label={`Call us on ${PHONE}`}>
              <IconPhone />
            </a>
            <Link to="/flight-booking" className="sk-btn sk-btn-accent sk-hide-md">
              Request a free quote <IconArrowRight />
            </Link>
            <button
              ref={openBtnRef}
              className="sk-icon-btn sk-menu-btn"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(true)}
            >
              <IconMenu />
            </button>
          </div>
        </div>
      </header>

      <div
        ref={menuRef}
        id="mobile-menu"
        className={`sk-menu${open ? ' open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!open}
      >
        <div className="sk-menu-top">
          <Logo className="sk-menu-logo" />
          <div className="sk-menu-tools">
            <ThemeToggle className="sk-icon-btn" />
            <button ref={closeBtnRef} className="sk-icon-btn" aria-label="Close menu" onClick={() => setOpen(false)}>
              <IconX />
            </button>
          </div>
        </div>
        <nav aria-label="Mobile">
          {navItems.map(({ to, label }, i) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              style={{ '--i': i }}
              className={({ isActive }) => (isActive ? 'active' : undefined)}
            >
              {label}
              <IconArrowRight />
            </NavLink>
          ))}
        </nav>
        <div className="sk-menu-foot">
          <a href={PHONE_HREF}><IconPhone /> {PHONE}</a>
          <a href="mailto:flyupline.booking@gmail.com"><IconMail /> flyupline.booking@gmail.com</a>
          <Link to="/flight-booking" className="sk-btn sk-btn-accent sk-btn-lg">Request a free quote <IconArrowRight /></Link>
        </div>
      </div>
    </>
  )
}
