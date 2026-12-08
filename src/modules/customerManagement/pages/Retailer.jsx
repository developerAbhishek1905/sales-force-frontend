import OutletList from '../OutletList'
import { outletResource } from '../outlet.resources'

// Module-level so the resource identity stays stable (see useResourceList).
const retailers = outletResource('RETAILER')
const SUB_TYPES = ['Auto Parts Retailer', 'Lubricant Retailer', 'Tyre Retailer', 'Battery Retailer', 'General Store']

export default function Retailer() {
  return <OutletList title="Retailer" resource={retailers} subTypes={SUB_TYPES} withDistributor awarenessLabel="Nistha Awareness Status" />
}
