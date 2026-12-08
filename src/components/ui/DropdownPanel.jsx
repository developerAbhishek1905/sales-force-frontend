import { useLayoutEffect, useState } from 'react'
import { createPortal } from 'react-dom'

/**
 * Floating list for dropdowns. Rendered in <body> and positioned next to `anchorRef`,
 * so it is never clipped by a scrolling dialog/card. Opens upward when there is no room below.
 */
export default function DropdownPanel({ anchorRef, panelRef, maxHeight = 240, children }) {
  const [style, setStyle] = useState(null)

  useLayoutEffect(() => {
    const place = () => {
      const rect = anchorRef.current?.getBoundingClientRect()
      if (!rect) return
      const below = window.innerHeight - rect.bottom
      const above = rect.top
      const up = below < maxHeight && above > below
      setStyle({
        position: 'fixed', left: rect.left, width: rect.width, zIndex: 70,
        maxHeight: Math.max(120, Math.min(maxHeight, (up ? above : below) - 12)),
        ...(up ? { bottom: window.innerHeight - rect.top + 4 } : { top: rect.bottom + 4 }),
      })
    }
    place()
    window.addEventListener('resize', place)
    window.addEventListener('scroll', place, true) // also when a dialog body scrolls
    return () => { window.removeEventListener('resize', place); window.removeEventListener('scroll', place, true) }
  }, [anchorRef, maxHeight])

  if (!style) return null
  return createPortal(
    <div ref={panelRef} style={style} className="overflow-y-auto rounded-lg border border-line bg-surface py-1 text-sm shadow-lg">{children}</div>,
    document.body,
  )
}
