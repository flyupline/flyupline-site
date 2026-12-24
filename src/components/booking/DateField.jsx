import { useId, useMemo, useState } from 'react'
import { IconCalendar } from '../ui/Icons.jsx'
import Calendar from './Calendar.jsx'
import usePopover from './usePopover.js'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function toISO(date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}
const fmtShort = (isoStr) => {
  const [, m, d] = isoStr.split('-')
  return `${Number(d)} ${MONTHS[Number(m) - 1]}`
}
const fmtLong = (isoStr) => {
  const [y, m, d] = isoStr.split('-')
  return `${MONTHS[Number(m) - 1]} ${Number(d)}, ${y}`
}

export function DateRangeField({ name, label = 'Dates', placeholder = 'Select dates', required = true, defaultToWeek = true, initialStart = '', initialEnd = '' }) {
  const defaults = useMemo(() => {
    if (initialStart) return { start: initialStart, end: initialEnd }
    if (!defaultToWeek) return { start: '', end: '' }
    const today = new Date()
    const week = new Date()
    week.setDate(week.getDate() + 7)
    return { start: toISO(today), end: toISO(week) }
  }, [defaultToWeek, initialStart, initialEnd])

  const [start, setStart] = useState(defaults.start)
  const [end, setEnd] = useState(defaults.end)
  const { open, close, wrapProps, triggerProps } = usePopover()
  const id = useId()

  const display = start && end ? `${fmtShort(start)} - ${fmtShort(end)}, ${end.split('-')[0]}` : ''

  return (
    <div className="field field-icon" {...wrapProps}>
      <label htmlFor={id}>{label}{required && '*'}</label>
      <IconCalendar />
      <input
        type="text"
        id={id}
        name={name}
        {...triggerProps}
        placeholder={placeholder}
        required={required}
        value={display}
        data-start={start}
        data-end={end}
        style={{ cursor: 'pointer' }}
      />
      {open && (
        <div className="popover popover-cal">
          <Calendar
            mode="range"
            start={start}
            end={end}
            onSelect={({ start: s, end: e }) => {
              setStart(s)
              setEnd(e)
              if (e) close()
            }}
          />
          <div className="cal-hint">{start && !end ? 'Now pick your return date' : 'Select your travel dates'}</div>
        </div>
      )}
    </div>
  )
}

export function SingleDateField({ name, label = 'Date', placeholder = 'Select date', required = true, initial = '' }) {
  const [date, setDate] = useState(initial)
  const { open, close, wrapProps, triggerProps } = usePopover()
  const id = useId()

  return (
    <div className="field field-icon" {...wrapProps}>
      <label htmlFor={id}>{label}{required && '*'}</label>
      <IconCalendar />
      <input
        type="text"
        id={id}
        name={name}
        {...triggerProps}
        placeholder={placeholder}
        required={required}
        value={date ? fmtLong(date) : ''}
        data-start={date}
        style={{ cursor: 'pointer' }}
      />
      {open && (
        <div className="popover popover-cal">
          <Calendar
            mode="single"
            start={date}
            onSelect={({ start: s }) => {
              setDate(s)
              close()
            }}
          />
        </div>
      )}
    </div>
  )
}
