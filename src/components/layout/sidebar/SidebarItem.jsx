import { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { FaChevronDown, FaChevronUp } from 'react-icons/fa6'
import { cn } from '../../../utils/cn'
import SidebarTile from './SidebarTile'
import { ACTIVE_TAB } from './sidebarStyles'
import SidebarCollapsedItem from './SidebarCollapsedItem'

const ROW = 'flex items-center text-left transition-colors'
const FULL = 'w-full'

/**
 * Recursive sidebar entry.
 *  depth 0  -> MODULE        (icon tile, bold, white)
 *  depth 1  -> SUB-MODULE    (smaller, muted, indented under a guide line)
 *  depth 2+ with children -> SUB-SECTION heading (small caps) with its own links
 *
 * `floating` = rendered inside the collapsed-rail popover (plain filled active state).
 */
export default function SidebarItem({ item, depth = 0, collapsed, onExpand, floating = false }) {
  const { pathname } = useLocation()
  const { label, icon: Icon, path, children } = item
  const isGroup = Boolean(children?.length)
  const containsActive = pathname === path || pathname.startsWith(path + '/')
  const [open, setOpen] = useState(() => isGroup && containsActive)

  /* ---------- Collapsed rail: icon + hover flyout ---------- */
  if (depth === 0 && collapsed) return <SidebarCollapsedItem item={item} onExpand={onExpand} />

  /* ---------- MODULE (top level) ---------- */
  if (depth === 0) {
    if (!isGroup) {
      return (
        <NavLink to={path}
          className={({ isActive }) => cn(ROW, FULL, 'gap-3 p-1.5 pl-1.5 text-[15px] font-semibold',
            isActive ? ACTIVE_TAB : 'rounded-l-lg text-white hover:bg-sidebar-hover')}>
          {({ isActive }) => (<><SidebarTile icon={Icon} leaf active={isActive} /><span className="flex-1">{label}</span></>)}
        </NavLink>
      )
    }
    return (
      <div className={cn('rounded-l-xl', open && 'bg-sidebar-section pb-2')}>
        <button type="button" onClick={() => setOpen((o) => !o)}
          className={cn(ROW, FULL, 'gap-3 p-1.5 text-[15px] font-semibold',
            containsActive ? ACTIVE_TAB : 'rounded-l-lg text-white hover:bg-sidebar-hover')}>
          <SidebarTile icon={Icon} active={containsActive} />
          <span className="flex-1">{label}</span>
          {open ? <FaChevronUp size={12} className="mr-3" /> : <FaChevronDown size={12} className="mr-3" />}
        </button>
        {open && (
          <div className="mt-2 ml-[22px] flex flex-col gap-0.5 border-l border-sidebar-line pl-2">
            {children.map((c) => <SidebarItem key={c.path} item={c} depth={1} />)}
          </div>
        )}
      </div>
    )
  }

  /* ---------- SUB-SECTION heading (group nested inside a module) ---------- */
  if (isGroup) {
    return (
      <div className="mt-1">
        <button type="button" onClick={() => setOpen((o) => !o)}
          className={cn(ROW, FULL, 'gap-2 rounded-l-lg px-2 py-2 text-xs font-semibold uppercase tracking-wide text-sidebar-accent hover:bg-sidebar-hover')}>
          <Icon size={13} />
          <span className="flex-1">{label}</span>
          {open ? <FaChevronUp size={10} className="mr-3" /> : <FaChevronDown size={10} className="mr-3" />}
        </button>
        {open && (
          <div className="ml-2 mt-1 mb-1 flex flex-col gap-0.5 border-l border-sidebar-line pl-2">
            {children.map((c) => <SidebarItem key={c.path} item={c} depth={depth + 1} floating={floating} />)}
          </div>
        )}
      </div>
    )
  }

  /* ---------- SUB-MODULE (link) ---------- */
  const inactive = cn('text-sidebar-sub hover:bg-sidebar-hover hover:text-white', floating ? 'rounded-lg px-2.5' : 'mr-3 rounded-lg px-2.5')
  const active = cn('rounded-lg bg-sidebar-accent px-2.5 font-medium text-white', !floating && 'mr-3')
  return (
    <NavLink to={path} className={({ isActive }) => cn(ROW, 'gap-2.5 py-2 text-sm', isActive ? active : inactive)}>
      <Icon size={13} className="shrink-0 opacity-80" />
      <span className="leading-snug">{label}</span>
    </NavLink>
  )
}
