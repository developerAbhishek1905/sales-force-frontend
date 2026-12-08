import OutletList from '../OutletList'
import { outletResource } from '../outlet.resources'

// Module-level so the resource identity stays stable (see useResourceList).
const workshops = outletResource('WORKSHOP')
const SUB_TYPES = ['Authorized Workshop', 'Multi-brand Workshop', 'Two Wheeler Workshop', 'Four Wheeler Workshop', 'Commercial Vehicle Workshop']

export default function Workshop() {
  return <OutletList title="Workshop" resource={workshops} subTypes={SUB_TYPES} withDistributor awarenessLabel="Nistha Awareness Status" />
}
