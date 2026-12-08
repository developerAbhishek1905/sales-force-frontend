import { cn } from '../../utils/cn'

export default function Card({ className, children }) {
  return <div className={cn('rounded-xl border border-line bg-surface shadow-sm', className)}>{children}</div>
}
