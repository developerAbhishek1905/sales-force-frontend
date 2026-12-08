// API clients + dropdown sources for Address Management, shared by its pages and by other modules
// (e.g. User Details picks cities). Module-level so identities stay stable (see useResourceList).
import { createResource, mapApiRow } from '../../services/createResource'

const BASE = '/address-management'

// Each row also gets the readable names of its parents (countryName, stateName, ...) for the tables.
export const countries = createResource(`${BASE}/countries`)

export const states = createResource(`${BASE}/states`, (row) => ({
  ...mapApiRow(row),
  countryName: row.country?.name ?? '',
}))

export const districts = createResource(`${BASE}/districts`, (row) => ({
  ...mapApiRow(row),
  stateName: row.state?.name ?? '',
  countryName: row.state?.country?.name ?? '',
}))

export const cities = createResource(`${BASE}/cities`, (row) => ({
  ...mapApiRow(row),
  districtName: row.district?.name ?? '',
  stateName: row.district?.state?.name ?? '',
  countryName: row.district?.state?.country?.name ?? '',
}))

export const pincodes = createResource(`${BASE}/pincodes`, (row) => ({
  ...mapApiRow(row),
  cityName: row.city?.name ?? '',
  districtName: row.city?.district?.name ?? '',
  stateName: row.city?.district?.state?.name ?? '',
  countryName: row.city?.district?.state?.country?.name ?? '',
}))

// Parent pickers used by the forms: { resource, label(row) }
export const countryOptions = { resource: countries, label: (c) => c.name }
export const stateOptions = { resource: states, label: (s) => `${s.name} (${s.countryName})` }
export const districtOptions = { resource: districts, label: (d) => `${d.name} (${d.stateName})` }
export const cityOptions = { resource: cities, label: (c) => `${c.name} (${c.districtName}, ${c.stateName})` }
export const pincodeOptions = { resource: pincodes, label: (p) => p.pincode }
