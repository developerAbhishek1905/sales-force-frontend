import { useCallback, useEffect, useRef, useState } from 'react'
import { cn } from '../../utils/cn'

const MIN_THUMB = 32

/**
 * Vertical scroll container with a custom scrollbar that looks identical on every
 * browser / OS (native scrollbar is hidden, the thumb is drawn as an overlay, so it
 * never takes layout width).
 *
 *  fill     -> scroller fills the parent (parent needs a definite height, e.g. flex-1)
 *  else     -> scroller grows with content and honours a max-height set via className
 *  outside  -> thumb sits just OUTSIDE the right edge of the container and is also
 *              shown while hovering the container (nothing inside gets covered)
 *  thumbClassName -> colour classes for the thumb bar (default suits dark backgrounds)
 */
export default function ScrollArea({ fill = false, outside = false, className, thumbClassName, children }) {
  const scrollerRef = useRef(null)
  const contentRef = useRef(null)
  const hideTimer = useRef(null)
  const drag = useRef(null)
  const [thumb, setThumb] = useState({ height: 0, top: 0 })
  const [shown, setShown] = useState(false)
  const [hovering, setHovering] = useState(false)

  const update = useCallback(() => {
    const el = scrollerRef.current
    if (!el) return
    const { scrollTop, scrollHeight, clientHeight } = el
    if (scrollHeight <= clientHeight + 1) { setThumb({ height: 0, top: 0 }); return }
    const height = Math.max(MIN_THUMB, (clientHeight / scrollHeight) * clientHeight)
    const top = (scrollTop / (scrollHeight - clientHeight)) * (clientHeight - height)
    setThumb({ height, top })
  }, [])

  useEffect(() => {
    update()
    const ro = new ResizeObserver(update)
    ro.observe(scrollerRef.current)
    ro.observe(contentRef.current)
    return () => ro.disconnect()
  }, [update])

  const flash = () => {
    setShown(true)
    clearTimeout(hideTimer.current)
    hideTimer.current = setTimeout(() => setShown(false), 700)
  }
  const onScroll = () => { update(); flash() }

  const onPointerDown = (e) => {
    e.preventDefault()
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { y: e.clientY, scrollTop: scrollerRef.current.scrollTop }
    setShown(true)
  }
  const onPointerMove = (e) => {
    if (!drag.current) return
    const el = scrollerRef.current
    const ratio = (el.scrollHeight - el.clientHeight) / (el.clientHeight - thumb.height)
    el.scrollTop = drag.current.scrollTop + (e.clientY - drag.current.y) * ratio
  }
  const onPointerUp = () => { drag.current = null; flash() }

  const visible = thumb.height > 0 && (shown || (outside && hovering))

  return (
    <div
      className={cn('relative min-h-0', !outside && 'overflow-hidden', className)}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      <div ref={scrollerRef} onScroll={onScroll} className={cn('no-scrollbar overflow-y-auto', fill ? 'absolute inset-0' : 'max-h-[inherit]')}>
        <div ref={contentRef}>{children}</div>
      </div>

      {thumb.height > 0 && (
        // wider invisible hit area (10px) around the slim 4px bar, easier to grab
        <div
          onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp}
          style={{ height: thumb.height, transform: `translateY(${thumb.top}px)` }}
          className={cn('absolute top-0 z-20 flex w-2.5 cursor-grab touch-none justify-center transition-opacity duration-300 active:cursor-grabbing',
            outside ? 'left-full' : 'right-0', visible ? 'opacity-100' : 'pointer-events-none opacity-0')}
        >
          <span className={cn('h-full w-1 rounded-full', thumbClassName ?? 'bg-sidebar-sub/50')} />
        </div>
      )}
    </div>
  )
}
