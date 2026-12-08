import { getToken } from './session'

// Backend base URL. Override with VITE_API_URL in .env if the API runs elsewhere.
// const BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:5001/api'
const BASE_URL = import.meta.env.VITE_API_URL ?? 'https://sales-force-backend.onrender.com/api'
export const UNAUTHORIZED_EVENT = 'ff:unauthorized'

export class ApiError extends Error {
  constructor(status, message, details) {
    super(message)
    this.status = status
    this.details = details
  }
}

/** Thin fetch wrapper: JSON in/out, and every failure becomes an ApiError. */
export async function request(path, { method = 'GET', body, params } = {}) {
  const url = new URL(BASE_URL + path)
  Object.entries(params ?? {}).forEach(([key, value]) => {
    if (value !== undefined && value !== '') url.searchParams.set(key, value)
  })

  let response
  try {
    const token = getToken()
    response = await fetch(url, {
      method,
      headers: {
        ...(body && { 'Content-Type': 'application/json' }),
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: body ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw new ApiError(0, 'Cannot reach the server. Please make sure the backend is running.')
  }

  if (response.status === 204) return null
  const json = await response.json().catch(() => null)
  // Expired/invalid session on a protected call: let the app sign the user out.
  if (response.status === 401 && getToken()) window.dispatchEvent(new Event(UNAUTHORIZED_EVENT))
  if (!response.ok) throw new ApiError(response.status, json?.message ?? 'Request failed', json?.details)
  return json
}
