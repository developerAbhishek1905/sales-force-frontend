// Excel columns shared by the list pages (see utils/excel.js for the column format).
export const STATUS_EXCEL = { key: 'status', header: 'Status', sample: 'Active', note: 'Optional. Active, Inactive or Pending (default Active).' }

/** Written on export only, never read on import. */
export const AUDIT_EXCEL = [
  { key: 'createdBy', header: 'Created By', exportOnly: true },
  { key: 'createdOn', header: 'Created On', exportOnly: true },
]

/** Audit columns for the tables that also track who last changed a row. */
export const AUDIT_UPDATE_EXCEL = [
  { key: 'createdBy', header: 'Created By', exportOnly: true },
  { key: 'updatedBy', header: 'Updated By', exportOnly: true },
  { key: 'createdOn', header: 'Created On', exportOnly: true },
  { key: 'updatedOn', header: 'Updated On', exportOnly: true },
]
