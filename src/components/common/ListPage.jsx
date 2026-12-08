import { useMemo, useState } from 'react'
import { FaPlus } from 'react-icons/fa6'
import { DEFAULT_COLUMNS, DEFAULT_FILTERS } from '../../config/listDefaults'
import { usePageAccess } from '../../hooks/useAccess'
import useColumnPrefs from '../../hooks/useColumnPrefs'
import useFilteredTable from '../../hooks/useFilteredTable'
import { makeMockRows } from '../../utils/mockRows'
import { Button, Card, ConfirmDialog, PageHeader, Pagination, Table } from '../ui'
import ColumnPicker from './ColumnPicker'
import ExcelActions from './ExcelActions'
import FilterBar from './FilterBar'
import FormModal from './FormModal'
import RowActions from './RowActions'

const resolveOptions = (filter, rows) =>
  filter.type !== 'select' ? undefined
    : filter.options === 'auto' ? [...new Set(rows.map((r) => r[filter.field ?? filter.name]).filter(Boolean))].sort()
    : filter.options

/**
 * Standard page for every module / sub-module: header + filter section + table + pagination.
 * Only `title` is required. Optional:
 *   columns / filters / rows  - override the defaults (rows default to sample data)
 *   form   { fields, onSubmit(values, row?), title?, columns?, size?, transform?, toValues?(row), editable? }
 *          - enables the "Add" button + dialog; with editable: true each row also gets an Edit action
 *   onToggleStatus(row) / onDelete(row) - add the active/inactive switch and the delete (with confirmation)
 *   excel  { fileName, columns, importRows(rows), onImported?, ... } - adds Import / Export / Sample Export buttons (see ExcelActions)
 *   columnsKey - name under which the user's chosen visible columns are remembered (defaults to the title)
 *   Table headers are sortable (click: ascending, descending, off) and the "Columns" menu shows/hides columns.
 *   An "Actions" column is added as the FIRST column when any of those is available.
 *   loading / error / onRetry - for pages that load rows from the API
 *   children - extra content above the filters (e.g. stat cards)
 * The Add button is only shown when the page can actually add something (form or onAdd).
 */
export default function ListPage({
  title, description, addLabel = 'Add New', onAdd, form,
  columns = DEFAULT_COLUMNS, filters = DEFAULT_FILTERS, rows,
  loading = false, error = null, onRetry,
  onToggleStatus: toggleStatusProp, onDelete: deleteProp, excel: excelProp, columnsKey,
  children,
}) {
  // What this user's roles allow on this page: no Add / Edit / Delete (or Import) buttons without permission.
  const access = usePageAccess()
  const onToggleStatus = access.canEdit ? toggleStatusProp : undefined
  const onDelete = access.canDelete ? deleteProp : undefined
  const excel = excelProp && !access.canAdd ? { ...excelProp, importRows: undefined } : excelProp
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState(null)       // row being edited
  const [deleting, setDeleting] = useState(null)     // row waiting for delete confirmation
  const [busyId, setBusyId] = useState(null)         // row with an action in progress
  const [actionError, setActionError] = useState(null)
  const data = useMemo(() => rows ?? makeMockRows(title), [rows, title])
  const resolved = useMemo(() => filters.map((f) => ({ ...f, resolvedOptions: resolveOptions(f, data) })), [filters, data])
  const t = useFilteredTable(data, filters, { columns })
  const prefs = useColumnPrefs(columnsKey ?? title, columns) // columns the user chose to see

  // Runs a row action and shows its failure (e.g. "linked to other records") above the table.
  const run = async (id, action) => {
    setActionError(null)
    setBusyId(id)
    try { await action() } catch (e) { setActionError(e.message) } finally { setBusyId(null) }
  }

  const onEdit = form?.editable && access.canEdit ? setEditing : undefined
  const hasActions = Boolean(onToggleStatus || onEdit || onDelete)
  const allColumns = useMemo(() => !hasActions ? prefs.visibleColumns : [{
    key: '__actions', header: 'Actions', sortable: false,
    render: (row) => (
      <RowActions row={row} busy={busyId === row.id}
        onToggleStatus={onToggleStatus && ((r) => run(r.id, () => onToggleStatus(r)))}
        onEdit={onEdit} onDelete={onDelete && setDeleting} />
    ),
  }, ...prefs.visibleColumns], [prefs.visibleColumns, hasActions, busyId, onToggleStatus, onEdit, onDelete]) // eslint-disable-line react-hooks/exhaustive-deps

  const canAdd = Boolean(addLabel && (form || onAdd) && access.canAdd)
  const handleAdd = () => (form ? setFormOpen(true) : onAdd())

  return (
    <>
      <PageHeader title={title} description={description}
        action={(excel || canAdd) && (
          <div className="flex flex-wrap items-center justify-end gap-2">
            {excel && <ExcelActions excel={excel} rows={t.filteredRows} />}
            {canAdd && <Button icon={FaPlus} onClick={handleAdd}>{addLabel}</Button>}
          </div>
        )} />
      {children}
      <FilterBar filters={resolved} values={t.draft} onChange={t.setField} onApply={t.apply} onReset={t.reset} />

      {actionError && (
        <Card className="mb-4 flex items-center justify-between gap-4 border-danger/40 p-4 text-sm text-danger">
          <span>{actionError}</span>
          <Button variant="secondary" size="sm" onClick={() => setActionError(null)}>Dismiss</Button>
        </Card>
      )}

      {error && (
        <Card className="mb-4 flex items-center justify-between gap-4 border-danger/40 p-4 text-sm text-danger">
          <span>{error}</span>
          {onRetry && <Button variant="secondary" size="sm" onClick={onRetry}>Retry</Button>}
        </Card>
      )}

      <Card>
        {columns.length > 1 && (
          <div className="flex justify-end border-b border-line px-4 py-2">
            <ColumnPicker columns={columns} isVisible={prefs.isVisible} onToggle={prefs.toggle} onReset={prefs.reset} canHide={prefs.canHide} />
          </div>
        )}
        {loading ? <p className="py-16 text-center text-muted">Loading...</p> : <Table columns={allColumns} rows={t.pageRows} sort={t.sort} onSort={t.toggleSort} />}
        <Pagination page={t.page} pageSize={t.pageSize} total={t.total} onPageChange={t.setPage} onPageSizeChange={t.setPageSize} />
      </Card>

      {formOpen && <FormModal {...form} title={form.title ?? `Add ${title}`} onClose={() => setFormOpen(false)} />}

      {editing && (
        <FormModal
          {...form}
          title={`Edit ${title}`}
          submitLabel="Update"
          record={editing}
          initialValues={form.toValues ? form.toValues(editing) : editing}
          onSubmit={(values) => form.onSubmit(values, editing)}
          onClose={() => setEditing(null)}
        />
      )}

      {deleting && (
        <ConfirmDialog
          title={`Delete ${title}`}
          message="This record will be permanently deleted. This cannot be undone."
          loading={busyId === deleting.id}
          onCancel={() => setDeleting(null)}
          onConfirm={async () => { await run(deleting.id, () => onDelete(deleting)); setDeleting(null) }}
        />
      )}
    </>
  )
}
