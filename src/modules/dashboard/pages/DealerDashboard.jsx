import { FaHandshake, FaStore, FaTruck, FaWallet } from 'react-icons/fa6'
import ListPage from '../../../components/common/ListPage'
import { StatCard } from '../../../components/ui'

const STATS = [
  { label: 'Dealers', value: 128, icon: FaStore },
  { label: 'Distributors', value: 54, icon: FaTruck },
  { label: 'Open Orders', value: 17, icon: FaHandshake },
  { label: 'Outstanding', value: '₹12.4L', icon: FaWallet },
]

export default function DealerDashboard() {
  return (
    <ListPage title="Dealer Dashboard" description="Overview of dealer and distributor activity." addLabel={null}>
      <div className="mb-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {STATS.map((s) => <StatCard key={s.label} {...s} />)}
      </div>
    </ListPage>
  )
}
