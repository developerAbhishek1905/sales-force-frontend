import OutletList from '../OutletList'
import { outletResource } from '../outlet.resources'

// Module-level so the resource identity stays stable (see useResourceList).
const mechanics = outletResource('MECHANIC')
const SUB_TYPES = ['Two Wheeler Mechanic', 'Four Wheeler Mechanic', 'Commercial Vehicle Mechanic', 'Tractor Mechanic']

export default function Mechanic() {
  return <OutletList title="Mechanic" resource={mechanics} subTypes={SUB_TYPES} />
}
