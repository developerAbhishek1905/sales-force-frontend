import ListPage from '../../../components/common/ListPage'
import { CREATED_ON_COLUMN, IMAGE_COLUMN, SEARCH_FILTER, dash } from '../../../config/listDefaults'
import useResourceList from '../../../hooks/useResourceList'
import { invoiceSettings } from '../../account/account.resources'

const columns = [
  { key: 'companyName', header: 'Company Name' },
  IMAGE_COLUMN('invoiceLogo', 'Invoice Logo'),
  IMAGE_COLUMN('invoiceEsign', 'E-Sign'),
  { key: 'gstNumber', header: 'GST Number', render: dash('gstNumber') },
  { key: 'panNumber', header: 'PAN Number', render: dash('panNumber') },
  { key: 'labelNames', header: 'Labels', render: dash('labelNames') },
  CREATED_ON_COLUMN,
]

const fields = [
  { name: 'companyName', label: 'Company Name', required: true, wide: true },
  { name: 'gstNumber', label: 'GST Number', maxLength: 15, placeholder: '15 characters' },
  { name: 'panNumber', label: 'PAN Number', maxLength: 10, placeholder: '10 characters' },
  { name: 'invoiceLogo', label: 'Invoice Logo', type: 'image' },
  { name: 'invoiceEsign', label: 'Invoice E-Sign', type: 'image' },
  { type: 'section', label: 'Invoice labels' },
  {
    name: 'labels', label: 'Labels', type: 'rows', wide: true, addLabel: 'Add label',
    columns: [
      { name: 'name', label: 'Name', width: 180 },
      { name: 'pageHeading', label: 'Page Heading', width: 200 },
      { name: 'page', label: 'Page', width: 140 },
    ],
  },
]

export default function InvoiceSetting() {
  const { rows, loading, error, reload, save, remove } = useResourceList(invoiceSettings)
  const data = rows.map((r) => ({ ...r, labelNames: (r.labels ?? []).map((l) => l.name).join(', ') }))
  return (
    <ListPage
      title="Invoice Setting" addLabel="Add Invoice Setting" columns={columns} filters={[SEARCH_FILTER]}
      rows={data} loading={loading} error={error} onRetry={reload} onDelete={remove}
      form={{
        fields, editable: true, onSubmit: save, size: 'lg',
        transform: (v) => ({ ...v, labels: v.labels.filter((l) => l.name?.trim()).map(({ name, pageHeading, page }) => ({ name, pageHeading, page })) }),
        toValues: (r) => ({
          ...r, invoiceLogo: r.invoiceLogo ?? '', invoiceEsign: r.invoiceEsign ?? '',
          labels: (r.labels ?? []).map((l) => ({ name: l.name, pageHeading: l.pageHeading ?? '', page: l.page ?? '' })),
        }),
      }}
    />
  )
}
