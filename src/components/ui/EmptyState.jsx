import { FaInbox } from 'react-icons/fa6'

export default function EmptyState({ title, description }) {
  return (
    <div className="flex flex-col items-center gap-2 py-16 text-center text-muted">
      <FaInbox size={32} />
      <p className="font-medium text-ink">{title}</p>
      {description && <p className="text-sm">{description}</p>}
    </div>
  )
}
