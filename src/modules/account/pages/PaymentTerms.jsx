import ListPage from '../../../components/common/ListPage'
import { CREATED_ON_COLUMN, SEARCH_FILTER, UPDATED_ON_COLUMN } from '../../../config/listDefaults'
import useResourceList from '../../../hooks/useResourceList'
import { paymentTerms } from '../account.resources'

const columns = [
  { key: 'name', header: 'Term Name' },
  { key: 'numberOfDays', header: 'Number of Days' },
  CREATED_ON_COLUMN, UPDATED_ON_COLUMN,
]

const fields = [
  { name: 'name', label: 'Term Name', required: true, placeholder: 'e.g. Net 30' },
  { name: 'numberOfDays', label: 'Number of Days', type: 'number', required: true, initial: '0', placeholder: 'e.g. 30' },
]

const excel = {
  fileName: 'payment-terms',
  sheetName: 'Payment Terms',
  importRows: paymentTerms.importRows,
  columns: [
    { key: 'name', header: 'Term Name', required: true, sample: 'Net 30', note: 'Required. Must be unique.' },
    { key: 'numberOfDays', header: 'Number of Days', required: true, sample: '30', note: 'Required. Whole number.' },
    { key: 'createdOn', header: 'Created On', exportOnly: true },
  ],
}

export default function PaymentTerms() {
  const { rows, loading, error, reload, refresh, save, remove } = useResourceList(paymentTerms)
  return (
    <ListPage
      title="Payment Term" addLabel="Add Payment Term" columns={columns} filters={[SEARCH_FILTER]}
      rows={rows} loading={loading} error={error} onRetry={reload}
      excel={{ ...excel, onImported: refresh }} onDelete={remove}
      form={{ fields, editable: true, onSubmit: save }}
    />
  )
}
