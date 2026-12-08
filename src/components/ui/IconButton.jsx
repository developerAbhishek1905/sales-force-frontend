import { cn } from '../../utils/cn'

const TONES = { default: 'text-muted hover:bg-primary-50 hover:text-primary-600', danger: 'text-muted hover:bg-danger/10 hover:text-danger' }

/** Small square icon-only button; `label` is used for the tooltip and screen readers. */
export default function IconButton({ icon: Icon, label, tone = 'default', className, ...props }) {
  return (
    <button type="button" title={label} aria-label={label}
      className={cn('rounded-lg p-2 transition-colors disabled:opacity-50', TONES[tone], className)} {...props}>
      <Icon size={14} />
    </button>
  )
}
