import { cn } from '../../utils/cn'

const VARIANTS = {
  success: 'bg-success/10 text-success',
  warning: 'bg-warning/10 text-warning',
  danger: 'bg-danger/10 text-danger',
  info: 'bg-info/10 text-info',
  neutral: 'bg-line text-muted',
}

export default function Badge({ variant = 'neutral', children }) {
  return <span className={cn('inline-block rounded-full px-2.5 py-0.5 text-xs font-medium', VARIANTS[variant])}>{children}</span>
}
