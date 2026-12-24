// Theme handling. Dark is the brand default; the choice is remembered per
// device and falls back to the OS preference on first visit.
const KEY = 'flyupline.theme'

export function getStoredTheme() {
  try {
    const v = localStorage.getItem(KEY)
    return v === 'light' || v === 'dark' ? v : null
  } catch {
    return null
  }
}

export function systemTheme() {
  try {
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
  } catch {
    return 'dark'
  }
}

export function applyTheme(theme) {
  const t = theme === 'light' ? 'light' : 'dark'
  document.documentElement.setAttribute('data-theme', t)
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.setAttribute('content', t === 'light' ? '#FFFFFF' : '#0A1220')
  return t
}

export function setTheme(theme) {
  const t = applyTheme(theme)
  try {
    localStorage.setItem(KEY, t)
  } catch {
    /* ignore */
  }
  return t
}

// The public site is light-only; admin and quote pages keep the visitor's choice.
export const isThemedPath = (pathname) => /^\/(admin|quote)(\/|$)/.test(pathname)

export function themeForPath(pathname) {
  return applyTheme(isThemedPath(pathname) ? getStoredTheme() || systemTheme() : 'light')
}

// Called once at boot, before React renders, to avoid a flash of the wrong theme.
export function initTheme() {
  return themeForPath(window.location.pathname)
}
