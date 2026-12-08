import { cn } from '../../../utils/cn'

/** Icon tile used by top-level modules. Active = fully round, blue. */
export default function SidebarTile({ icon: Icon, active, leaf }) {
  return (
    <span className={cn('flex h-9 w-9 shrink-0 items-center justify-center',
      active
        ? 'rounded-full bg-sidebar-accent text-white'
        : cn('rounded-lg bg-sidebar-tile', leaf ? 'text-white' : 'text-sidebar-accent'))}>
      <Icon size={17} />
    </span>
  )
}
