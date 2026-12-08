import { cn } from '../../utils/cn'
import Field from './Field'

export default function Input({ label, required, error, hint, icon: Icon, className, ...props }) {
  return (
    <Field label={label} required={required} error={error} hint={hint}>
      <span className="relative block">
        {Icon && <Icon size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />}
        <input
          className={cn('w-full rounded-lg border bg-surface py-2 pr-3 text-ink outline-none focus:ring-2',
            error ? 'border-danger focus:ring-danger/20' : 'border-field focus:border-primary-500 focus:ring-primary-100',
            Icon ? 'pl-9' : 'pl-3', className)}
          {...props}
        />
      </span>
    </Field>
  )
}
