import ListPage from '../../components/common/ListPage'
import { STATUS_FIELD, toFormValues } from '../../config/formDefaults'
import {
  CREATED_ON_COLUMN, IMAGE_COLUMN, SEARCH_FILTER, STATUS_COLUMN, STATUS_FILTER, UPDATED_ON_COLUMN, dash, selectFilter,
} from '../../config/listDefaults'
import useResourceList from '../../hooks/useResourceList'
import { cityOptions, countryOptions, districtOptions, pincodeOptions, stateOptions } from '../addressManagement/address.resources'
import { employeeOptions } from '../hrManagement/hr.resources'
import { distributorOptions } from './distributor.resources'
import { OPPORTUNITY_LABEL, OPPORTUNITY_STATUSES, SAATHI_STATUSES, VEHICLE_SEGMENTS } from './outlet.resources'

const col = (key, header) => ({ key, header, render: dash(key) })
const personName = (u) => (u ? `${u.firstName} ${u.lastName}`.trim() : '')

const columns = [
  IMAGE_COLUMN('ownerPhoto', 'Owner'), IMAGE_COLUMN('shopPhoto', 'Shop'),
  col('ownerName', 'Owner Name'), col('shopName', 'Shop Name'), col('subType', 'Sub Type'), col('distributorName', 'Distributor'), col('mobile', 'Mobile'), col('alternateMobile', 'Alternate Mobile'),
  { key: 'vehicleSegments', header: 'Vehicle Segments', render: (r) => (r.vehicleSegments.length ? r.vehicleSegments.join(', ') : '-') },
  col('assignedNames', 'Assigned Users'),
  col('addressLine', 'Address'), col('areaName', 'Belt / Area / Market'), col('cityName', 'City'), col('districtName', 'District'), col('stateName', 'State'), col('pincodeValue', 'Pincode'),
  col('beat', 'Beat'), col('saathiStatus', 'Awareness Status'),
  { key: 'opportunityStatus', header: 'Opportunity', render: (r) => OPPORTUNITY_LABEL[r.opportunityStatus] ?? '-' },
  col('gpsLocation', 'GPS Location'), STATUS_COLUMN, CREATED_ON_COLUMN, UPDATED_ON_COLUMN,
]

const filters = [
  SEARCH_FILTER, selectFilter('subType', 'Sub Type'), selectFilter('stateName', 'State'), selectFilter('cityName', 'City'),
  selectFilter('saathiStatus', 'Awareness Status'), selectFilter('beat', 'Beat'), STATUS_FILTER,
]

const EXPORT_COLUMNS = columns.filter((c) => !['ownerPhoto', 'shopPhoto'].includes(c.key)).map(({ key, header }) => ({ key, header }))

/**
 * Retailer / Workshop / Garage / Mechanic list + form (one shared layout).
 * `resource` comes from outletResource(type); `subTypes` are the choices for this type's "Sub Type".
 * `withDistributor` adds the (required) Distributor dropdown; `awarenessLabel` names the awareness status field.
 */
export default function OutletList({ title, resource, subTypes, withDistributor = false, awarenessLabel = 'Saathi Awareness Status' }) {
  const { rows, loading, error, reload, save, toggleStatus, remove } = useResourceList(resource)

  const fields = [
    { type: 'section', label: `${title} Details` },
    { name: 'subType', label: 'Sub Type', type: 'select', options: subTypes, placeholder: 'Select sub type', required: true },
    { name: 'ownerName', label: 'Owner Name', required: true },
    ...(withDistributor ? [{
      name: 'distributorId', label: 'Distributor Name', type: 'search-select', remote: distributorOptions, placeholder: 'Select distributor', required: true,
      initialOptions: (r) => (r?.distributorId ? [{ value: String(r.distributorId), label: r.distributorName }] : []),
    }] : []),
    { name: 'shopName', label: 'Shop Name', required: true },
    { name: 'mobile', label: 'Mobile Number', type: 'tel', maxLength: 10, required: true },
    { name: 'alternateMobile', label: 'WhatsApp / Alternate Number', type: 'tel', maxLength: 10, placeholder: 'Optional – 10-digit number' },

    { type: 'section', label: 'Sales Exception Assignment' },
    { name: 'vehicleSegments', label: 'Vehicle Segment', type: 'checkbox-group', options: VEHICLE_SEGMENTS, wide: true },
    {
      name: 'assignees', label: 'Assign Users', type: 'search-multiselect', remote: employeeOptions, placeholder: 'Search employee', required: true, wide: true,
      initialOptions: (r) => (r?.assignees ?? []).map((a) => ({ value: String(a.userId), label: personName(a.user) })),
    },

    { type: 'section', label: 'Address & Location' },
    { name: 'addressLine', label: 'Address Line', required: true, wide: true },
    { name: 'countryId', label: 'Country', type: 'select', remote: countryOptions, placeholder: 'Select country', required: true },
    { name: 'stateId', label: 'State', type: 'select', remote: stateOptions, dependsOn: 'countryId', filterKey: 'countryId', placeholder: 'Select state', required: true },
    { name: 'districtId', label: 'District', type: 'select', remote: districtOptions, dependsOn: 'stateId', filterKey: 'stateId', placeholder: 'Select district', required: true },
    { name: 'cityId', label: 'City', type: 'select', remote: cityOptions, dependsOn: 'districtId', filterKey: 'districtId', placeholder: 'Select city', required: true },
    { name: 'pincodeId', label: 'Pincode', type: 'select', remote: pincodeOptions, dependsOn: 'cityId', filterKey: 'cityId', placeholder: 'Select pincode', required: true },
    { name: 'areaName', label: 'Belt / Area / Market Name' },

    { type: 'section', label: 'Status & Beat' },
    { name: 'saathiStatus', label: awarenessLabel, type: 'select', options: SAATHI_STATUSES, initial: 'Not Done', required: true },
    { name: 'opportunityStatus', label: 'Opportunity Status', type: 'select', options: OPPORTUNITY_STATUSES, initial: 'COLD', required: true },
    { name: 'beat', label: 'Beat', required: true },
    { name: 'gpsLocation', label: 'GPS Location Updates', placeholder: 'e.g., 17.385044,78.486671' },
    STATUS_FIELD,

    { name: 'ownerPhoto', label: 'ID / Owner Photo', type: 'image', side: true },
    { name: 'shopPhoto', label: 'Shop Photo', type: 'image', side: true },
  ]

  const excel = { fileName: `${title.toLowerCase()}s`, sheetName: `${title}s`, columns: EXPORT_COLUMNS }

  return (
    <ListPage
      title={title} addLabel={`Add ${title}`} columns={columns} filters={filters}
      rows={rows} loading={loading} error={error} onRetry={reload} excel={excel}
      onToggleStatus={toggleStatus} onDelete={remove}
      form={{
        fields, editable: true, columns: 3, sidePanel: true, accordion: true, size: 'xl', onSubmit: save,
        transform: (v) => ({ ...v, assignees: v.assignees.map((userId) => ({ userId })) }),
        toValues: (r) => toFormValues(r, (row) => ({ assignees: row.assignedUserIds, vehicleSegments: row.vehicleSegments })),
      }}
    />
  )
}
