import Badge from './Badge'

// One place that decides which colour each business status gets.
const STATUS_VARIANT = {
  New: 'info', Contacted: 'warning', Qualified: 'success', Lost: 'danger',
  Active: 'success', Inactive: 'neutral',
  Open: 'info', Won: 'success', Negotiation: 'warning',
  Pending: 'warning', Done: 'success', Overdue: 'danger',
}

export default function StatusBadge({ status }) {
  return <Badge variant={STATUS_VARIANT[status] ?? 'neutral'}>{status}</Badge>
}
