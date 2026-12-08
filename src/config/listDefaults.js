import { createElement } from 'react'
import { FileThumb, ImageThumb, StatusBadge } from '../components/ui'
import { formatDate } from '../utils/format'

// Defaults used by <ListPage/> until a page supplies its own columns / filters.
// Filter types: 'search' | 'select' | 'date'.  select options: array of strings or 'auto' (taken from rows).
// date filters compare row[field] with op 'gte' | 'lte'.

// Reusable building blocks for page-specific configs
export const STATUS_COLUMN = { key: 'status', header: 'Status', render: (r) => createElement(StatusBadge, { status: r.status }) }
export const CREATED_ON_COLUMN = { key: 'createdOn', header: 'Created On', render: (r) => formatDate(r.createdOn) }

/** Cell text, with "-" when the value is empty. */
export const dash = (key) => (row) => (row[key] === null || row[key] === undefined || row[key] === '' ? '-' : row[key])
export const IMAGE_COLUMN = (key = 'image', header = 'Image') => ({
  key, header, sortable: false, render: (r) => createElement(ImageThumb, { src: r[key], alt: header }),
})
/** Files (pictures or documents) from a stored path or an array of paths: up to 3 shown, "+n" for the rest. */
export const FILES_COLUMN = (key = 'files', header = 'Files') => ({
  key, header, sortable: false,
  render: (r) => {
    const list = [r[key]].flat().filter(Boolean)
    return list.length
      ? createElement('span', { className: 'flex items-center gap-1' },
        ...list.slice(0, 3).map((path) => createElement(FileThumb, { key: path, path })),
        list.length > 3 ? createElement('span', { className: 'text-xs text-muted' }, `+${list.length - 3}`) : null)
      : '-'
  },
})
export const CREATED_BY_COLUMN = { key: 'createdBy', header: 'Created By', render: (r) => r.createdBy || '-' }
export const UPDATED_BY_COLUMN = { key: 'updatedBy', header: 'Updated By', render: (r) => r.updatedBy || '-' }
export const UPDATED_ON_COLUMN = { key: 'updatedOn', header: 'Updated On', render: (r) => formatDate(r.updatedOn) }

export const SEARCH_FILTER = { name: 'search', type: 'search', label: 'Search', placeholder: 'Search by any field...' }
export const STATUS_FILTER = { name: 'status', type: 'select', label: 'Status', field: 'status', options: ['Active', 'Pending', 'Inactive'] }
/** Dropdown whose options are taken from the rows themselves. */
export const selectFilter = (field, label) => ({ name: field, type: 'select', label, field, options: 'auto' })

export const DEFAULT_COLUMNS = [
  { key: 'code', header: 'Code' },
  { key: 'name', header: 'Name' },
  { key: 'owner', header: 'Assigned To' },
  STATUS_COLUMN,
  CREATED_ON_COLUMN,
]

export const DEFAULT_FILTERS = [
  SEARCH_FILTER,
  STATUS_FILTER,
  { name: 'owner', type: 'select', label: 'Assigned To', field: 'owner', options: 'auto' },
  { name: 'from', type: 'date', label: 'From Date', field: 'createdOn', op: 'gte' },
  { name: 'to', type: 'date', label: 'To Date', field: 'createdOn', op: 'lte' },
]
