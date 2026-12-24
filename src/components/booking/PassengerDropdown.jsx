import { useId, useState } from 'react'
import { IconUsers, IconChevronDown } from '../ui/Icons.jsx'
import usePopover from './usePopover.js'

const rows = [
  { key: 'adult', title: 'Adults', inputName: 'adult_quantity', min: 1 },
  { key: 'child', title: 'Children', inputName: 'child_quantity', min: 0 },
  { key: 'infant', title: 'Infants', inputName: 'infant_quantity', min: 0 },
]

export default function PassengerDropdown({ initial }) {
  const [counts, setCounts] = useState(() => ({ adult: 1, child: 0, infant: 0, ...initial }))
  const { open, wrapProps, triggerProps } = usePopover()
  const id = useId()

  const change = (key, delta, min) =>
    setCounts((c) => ({ ...c, [key]: Math.max(min, c[key] + delta) }))

  const total = counts.adult + counts.child + counts.infant
  const summary = `${total} traveler${total > 1 ? 's' : ''}`

  return (
    <div className="field field-icon" {...wrapProps}>
      <label htmlFor={id}>Travelers</label>
      <IconUsers />
      <input
        type="text"
        id={id}
        value={summary}
        {...triggerProps}
        style={{ cursor: 'pointer', paddingRight: 38, textOverflow: 'ellipsis' }}
      />
      <IconChevronDown
        style={{ position: 'absolute', right: 14, bottom: 17, width: 15, height: 15, left: 'auto' }}
      />
      {rows.map(({ key, inputName }) => (
        <input key={key} type="hidden" name={inputName} value={counts[key]} />
      ))}
      {open && (
        <div className="popover">
          {rows.map(({ key, title, min }) => (
            <div className="popover-row" key={key}>
              <span>{title}</span>
              <div className="counter">
                <button type="button" aria-label={`Fewer ${title}`} onClick={() => change(key, -1, min)}>−</button>
                <output aria-live="polite" aria-label={`${title}: ${counts[key]}`}>{counts[key]}</output>
                <button type="button" aria-label={`More ${title}`} onClick={() => change(key, 1, min)}>+</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
