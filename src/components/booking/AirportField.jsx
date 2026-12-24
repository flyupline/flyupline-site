import { useEffect, useId, useRef, useState } from 'react'
import { IconMapPin } from '../ui/Icons.jsx'

let airportsCache = null
let airportsPromise = null

function loadAirports() {
  if (airportsCache) return Promise.resolve(airportsCache)
  if (!airportsPromise) {
    airportsPromise = fetch('/assets/data/airports.json')
      .then((res) => res.json())
      .then((data) => {
        airportsCache = data
        return data
      })
      .catch((err) => {
        console.error('Airports JSON error:', err)
        return []
      })
  }
  return airportsPromise
}

// Controlled field: parent owns `value` and gets updates via `onChange(next)`.
export default function AirportField({ label, name, placeholder, required = true, value = '', onChange }) {
  const [results, setResults] = useState([])
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(-1)
  const wrapRef = useRef(null)
  const id = useId()
  const listId = `${id}-list`

  useEffect(() => {
    loadAirports()
  }, [])

  // The list scrolls past ~4 items; keep the arrow-key choice visible.
  useEffect(() => {
    if (active >= 0) document.getElementById(`${listId}-${active}`)?.scrollIntoView({ block: 'nearest' })
  }, [active, listId])

  useEffect(() => {
    const onDocClick = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('click', onDocClick)
    return () => document.removeEventListener('click', onDocClick)
  }, [])

  const onInput = async (e) => {
    const next = e.target.value
    onChange?.(next)
    const query = next.toLowerCase().trim()
    if (!query) {
      setResults([])
      setOpen(false)
      return
    }
    const airports = await loadAirports()
    const matches = airports
      .filter(
        (a) =>
          a.city.toLowerCase().includes(query) ||
          a.name.toLowerCase().includes(query) ||
          a.iata.toLowerCase().includes(query)
      )
      .slice(0, 8)
    setResults(matches)
    setActive(-1)
    setOpen(matches.length > 0)
  }

  const pick = (a) => {
    onChange?.(`${a.city} (${a.iata})`)
    setOpen(false)
    setActive(-1)
  }

  // Combobox keys: arrows move through suggestions, Enter picks one instead of submitting, Escape closes.
  const onKeyDown = (e) => {
    if (!open || !results.length) return
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      const step = e.key === 'ArrowDown' ? 1 : -1
      setActive((i) => (i + step + results.length) % results.length)
    } else if (e.key === 'Enter') {
      e.preventDefault()
      pick(results[Math.max(active, 0)])
    } else if (e.key === 'Escape') {
      e.preventDefault()
      setOpen(false)
    }
  }

  return (
    <div className="field field-icon" ref={wrapRef}>
      <label htmlFor={id}>{label}{required && '*'}</label>
      <IconMapPin />
      <input
        type="text"
        id={id}
        name={name}
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open && active >= 0 ? `${listId}-${active}` : undefined}
        onKeyDown={onKeyDown}
        placeholder={placeholder}
        autoComplete="off"
        required={required}
        value={value}
        onChange={onInput}
        onFocus={() => results.length && setOpen(true)}
      />
      {open && (
        <div className="suggest" role="listbox" id={listId}>
          {results.map((a, i) => (
            <div
              className={`suggest-item${i === active ? ' active' : ''}`}
              role="option"
              id={`${listId}-${i}`}
              aria-selected={i === active}
              key={`${a.iata}-${a.name}`}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => pick(a)}
            >
              <div className="city">{a.city}, {a.country}</div>
              <div className="code">{a.name} ({a.iata})</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
