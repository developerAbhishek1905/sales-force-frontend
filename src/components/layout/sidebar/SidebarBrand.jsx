import { BRAND } from '../../../config/brand'

/** Fixed top section of the sidebar: buyer's logo + name. */
export default function SidebarBrand({ collapsed }) {
  const mark = BRAND.logo
    ? <img src={BRAND.logo} alt={BRAND.name} className="h-10 w-10 rounded-lg bg-white object-contain p-1" />
    : <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-sm font-bold text-sidebar">{BRAND.initials}</span>

  return (
    <div className="flex h-16 shrink-0 items-center gap-3 border-b border-sidebar-line px-4">
      {mark}
      {!collapsed && <span className="truncate text-base font-semibold text-white">{BRAND.name}</span>}
    </div>
  )
}
