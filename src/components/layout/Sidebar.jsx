import { useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa6'
import { NAV_TREE } from '../../config/navigation'
import useAccess from '../../hooks/useAccess'
import { setSidebarCollapsed, toggleSidebar } from '../../features/ui/uiSlice'
import { cn } from '../../utils/cn'
import { ScrollArea } from '../ui'
import SidebarBrand from './sidebar/SidebarBrand'
import SidebarItem from './sidebar/SidebarItem'

// Keeps the pages the user may view, and the modules that still have a page left.
const visible = (nodes, can) =>
  nodes.flatMap((node) => {
    if (!node.children) return can(node.path, 'view') ? [node] : []
    const children = visible(node.children, can)
    return children.length ? [{ ...node, children }] : []
  })

export default function Sidebar() {
  const dispatch = useDispatch()
  const collapsed = useSelector((s) => s.ui.sidebarCollapsed)
  const { can } = useAccess()
  const tree = useMemo(() => visible(NAV_TREE, can), [can])

  return (
    <div className="sticky top-0 h-screen shrink-0">
      <aside className={cn('flex h-full flex-col bg-sidebar transition-all', collapsed ? 'w-[76px]' : 'w-72')}>
        {/* Fixed: brand / logo */}
        <SidebarBrand collapsed={collapsed} />

        {/* Scrollable: modules */}
        <ScrollArea fill outside thumbClassName="bg-muted/50" className="flex-1">
          <nav className="flex flex-col gap-1.5 py-4 pl-3">
            {tree.map((item) => (
              <SidebarItem key={item.path} item={item} collapsed={collapsed} onExpand={() => dispatch(setSidebarCollapsed(false))} />
            ))}
          </nav>
        </ScrollArea>
      </aside>

      <button type="button" onClick={() => dispatch(toggleSidebar())} aria-label="Toggle sidebar"
        className="absolute -right-3 top-5 flex h-7 w-7 items-center justify-center rounded-full bg-surface text-primary-600 shadow">
        {collapsed ? <FaChevronRight size={12} /> : <FaChevronLeft size={12} />}
      </button>
    </div>
  )
}
