import { request } from './api'

// "ACTIVE" -> "Active" (matches the badges used in the UI)
export const toTitleCase = (s) => (s ? s[0] + s.slice(1).toLowerCase() : s)

/** Default mapping from an API row to what the tables show. */
export const mapApiRow = (row) => ({
  ...row,
  status: toTitleCase(row.status),
  createdOn: row.createdAt?.slice(0, 10),
  updatedOn: row.updatedAt?.slice(0, 10),
})

const PAGE_SIZE = 1000
const MAX_PAGES = 30 // safety stop: 30,000 rows

/**
 * CRUD client for one backend resource, e.g. createResource('/address-management/countries').
 * `fixed` is added to every list request and every created record (e.g. { type: 'MECHANIC' } for a shared table).
 */
export function createResource(path, mapRow = mapApiRow, fixed = {}) {
  return {
    /**
     * Pass `pageSize` to get just one page (e.g. type-ahead suggestions).
     * Without it, every page is fetched so tables can filter / sort / export the whole data set.
     */
    list: async (extra = {}) => {
      const params = { ...fixed, ...extra }
      if (params.pageSize) {
        const json = await request(path, { params })
        return { rows: json.data.map(mapRow), meta: json.meta }
      }
      const rows = []
      let meta
      for (let page = 1; page <= MAX_PAGES; page++) {
        const json = await request(path, { params: { ...params, page, pageSize: PAGE_SIZE } })
        rows.push(...json.data.map(mapRow))
        meta = json.meta
        if (page >= json.meta.totalPages) break
      }
      return { rows, meta }
    },
    create: async (body) => mapRow((await request(path, { method: 'POST', body: { ...body, ...fixed } })).data),
    update: async (id, body) => mapRow((await request(`${path}/${id}`, { method: 'PATCH', body })).data),
    /** Bulk create (Excel import). Resolves to { total, created, failed, errors: [{ row, message }] }. */
    importRows: async (rows) => (await request(`${path}/import`, { method: 'POST', body: { rows } })).data,
    remove: (id) => request(`${path}/${id}`, { method: 'DELETE' }),
  }
}
