// API client + choices for the outlet-type customers (Retailer / Workshop / Garage / Mechanic share one table).
import { createResource, mapApiRow } from '../../services/createResource'

const person = (u) => (u ? `${u.firstName} ${u.lastName}`.trim() : '')

/** One client per type; the type is sent with every list / create request. */
export const outletResource = (type) =>
  createResource('/customer-management/outlets', (row) => ({
    ...mapApiRow(row),
    distributorName: row.distributor?.legalName ?? '',
    countryName: row.country?.name ?? '',
    stateName: row.state?.name ?? '',
    districtName: row.district?.name ?? '',
    cityName: row.city?.name ?? '',
    pincodeValue: row.pincode?.pincode ?? '',
    vehicleSegments: row.vehicleSegments ?? [],
    assignedUserIds: (row.assignees ?? []).map((a) => String(a.userId)),
    assignedNames: (row.assignees ?? []).map((a) => person(a.user)).join(', '),
  }), { type })

export const VEHICLE_SEGMENTS = [
  '2W', '3W', 'AGRICULTURE – Tractor', 'COOLANT', 'EARTH MOVING EQUIPMENT', 'HCV', 'LCV', 'LUBRICANT', 'PASSENGER VEHICLE (PV)',
]
export const SAATHI_STATUSES = ['Not Done', 'In Progress', 'Done']
export const OPPORTUNITY_STATUSES = [
  { value: 'COLD', label: 'COLD – Low interest / only enquiry' },
  { value: 'WARM', label: 'WARM – Interested, follow-up needed' },
  { value: 'HOT', label: 'HOT – Ready to buy' },
]
export const OPPORTUNITY_LABEL = { COLD: 'Cold', WARM: 'Warm', HOT: 'Hot' }
