import { useLayoutEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { cn } from '../../../utils/cn'
import ScrollArea from '../../ui/ScrollArea'
import SidebarItem from './SidebarItem'
import SidebarTile from './SidebarTile'
import { ACTIVE_TAB } from './sidebarStyles'

// Full-width row so the active tab can reach the sidebar edge
const ROW = 'flex w-full items-center p-1.5'

/**
 * Module as shown when the sidebar is collapsed (icon only).
 * Hover / focus shows a flyout with the module name and its sub-modules.
 */
export default function SidebarCollapsedItem({ item, onExpand }) {
  const { pathname } = useLocation()
  const { label, icon, path, children } = item
  const isGroup = Boolean(children?.length)
  const active = pathname === path || pathname.startsWith(path + '/')

  const anchorRef = useRef(null)
  const panelRef = useRef(null)
  const [anchor, setAnchor] = useState(null) // { left, top }
  const [top, setTop] = useState(0)

  const show = () => {
    const r = anchorRef.current.getBoundingClientRect()
    setAnchor({ left: r.right, top: r.top })
  }
  const hide = () => setAnchor(null)

  // keep the flyout inside the viewport
  useLayoutEffect(() => {
    if (!anchor || !panelRef.current) return
    const h = panelRef.current.offsetHeight
    setTop(Math.max(8, Math.min(anchor.top, window.innerHeight - h - 8)))
  }, [anchor])

  const tile = <SidebarTile icon={icon} leaf={!isGroup} active={active} />

  return (
    <div ref={anchorRef} onMouseEnter={show} onMouseLeave={hide} onFocus={show} onBlur={hide} className="relative">
      {isGroup ? (
        <button type="button" aria-label={label} onClick={onExpand} className={cn(ROW, active ? ACTIVE_TAB : 'rounded-l-lg hover:bg-sidebar-hover')}>{tile}</button>
      ) : (
        <NavLink to={path} aria-label={label} className={cn(ROW, active ? ACTIVE_TAB : 'rounded-l-lg hover:bg-sidebar-hover')}>{tile}</NavLink>
      )}

      {anchor && (
        <div ref={panelRef} style={{ left: anchor.left, top }} className="fixed z-50 pl-3" onClick={hide}>
          {/* Same look as an opened module in the expanded sidebar */}
          <ScrollArea className={cn('max-h-[calc(100vh-1rem)] rounded-xl bg-sidebar-section shadow-2xl', isGroup ? 'w-64' : 'w-auto')}>
            <div className="p-1.5">
              <div className="flex items-center gap-3 p-1.5 text-[15px] font-semibold whitespace-nowrap text-white">
                <SidebarTile icon={icon} leaf={!isGroup} active={active} />
                <span className="pr-2">{label}</span>
              </div>
              {isGroup && (
                <div className="mt-1 mb-1 ml-[22px] flex flex-col gap-0.5 border-l border-sidebar-line pl-2">
                  {children.map((c) => <SidebarItem key={c.path} item={c} depth={1} floating />)}
                </div>
              )}
            </div>
          </ScrollArea>
        </div>
      )}
    </div>
  )
}
