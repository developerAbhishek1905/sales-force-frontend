import OutletList from '../OutletList'
import { outletResource } from '../outlet.resources'

// Module-level so the resource identity stays stable (see useResourceList).
const garages = outletResource('GARAGE')
const SUB_TYPES = ['Multi-brand Garage', 'Authorized Service Centre', 'Two Wheeler Garage', 'Four Wheeler Garage', 'Commercial Vehicle Garage']

export default function Garage() {
  return <OutletList title="Garage" resource={garages} subTypes={SUB_TYPES} />
}
