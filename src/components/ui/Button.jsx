import { cn } from '../../utils/cn'

const VARIANTS = {
  primary: 'bg-primary-600 text-white hover:bg-primary-700',
  secondary: 'bg-surface text-ink border border-line hover:bg-page',
  danger: 'bg-danger text-white hover:opacity-90',
  ghost: 'text-muted hover:bg-page',
}
const SIZES = { sm: 'px-3 py-1.5 text-sm', md: 'px-4 py-2 text-sm', lg: 'px-5 py-2.5 text-base' }

export default function Button({ variant = 'primary', size = 'md', icon: Icon, className, children, ...props }) {
  return (
    <button
      className={cn('inline-flex items-center gap-2 rounded-lg font-medium transition-colors disabled:opacity-50', VARIANTS[variant], SIZES[size], className)}
      {...props}
    >
      {Icon && <Icon size={16} />}
      {children}
    </button>
  )
}
