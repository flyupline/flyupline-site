import { useEffect, useRef, useState } from 'react'

// Shared open/close behavior for the read-only fields that open a popover
// (dates, travelers): mouse and keyboard open it, Escape or leaving closes it.
export default function usePopover() {
  const [open, setOpen] = useState(false)
  const wrapRef = useRef(null)
  const triggerRef = useRef(null)

  useEffect(() => {
    const onOutside = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('click', onOutside)
    document.addEventListener('focusin', onOutside)
    return () => {
      document.removeEventListener('click', onOutside)
      document.removeEventListener('focusin', onOutside)
    }
  }, [])

  // Close after a choice and hand focus back to the field, so keyboard users aren't dropped to the page.
  const close = () => {
    setOpen(false)
    triggerRef.current?.focus()
  }

  const wrapProps = {
    ref: wrapRef,
    onKeyDown: (e) => {
      if (e.key === 'Escape' && open) {
        e.stopPropagation()
        close()
      }
    },
  }

  const triggerProps = {
    ref: triggerRef,
    readOnly: true,
    role: 'combobox',
    'aria-haspopup': 'dialog',
    'aria-expanded': open,
    onClick: () => setOpen((o) => !o),
    onKeyDown: (e) => {
      // Enter would otherwise submit the form.
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
        e.preventDefault()
        setOpen((o) => (e.key === 'ArrowDown' ? true : !o))
      }
    },
  }

  return { open, close, wrapProps, triggerProps }
}
