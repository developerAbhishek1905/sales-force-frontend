import Card from './Card'

export default function StatCard({ label, value, icon: Icon }) {
  return (
    <Card className="flex items-center justify-between p-5">
      <div>
        <p className="text-sm text-muted">{label}</p>
        <p className="mt-1 text-2xl font-semibold">{value}</p>
      </div>
      {Icon && <span className="rounded-lg bg-primary-50 p-3 text-primary-600"><Icon size={22} /></span>}
    </Card>
  )
}
