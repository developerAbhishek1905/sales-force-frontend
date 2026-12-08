import { ApiError } from './api'
import { getToken } from './session'

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:5001/api'
const ORIGIN = API_URL.replace(/\/api\/?$/, '')

/** A stored image path ("/uploads/x.png") -> a full URL the browser can load. */
export const assetUrl = (path) => (!path ? '' : /^https?:/.test(path) ? path : ORIGIN + path)

const IMAGE_EXT = /\.(png|jpe?g|webp|gif)$/i
export const isImagePath = (path) => IMAGE_EXT.test(path ?? '')
/** "/uploads/<id>-my-bill.pdf" -> "my-bill.pdf" */
export const fileNameOf = (path) => (path ?? '').split('/').pop().replace(/^[0-9a-f-]{36}-/, '')

/** Uploads one file (picture or document); resolves to the stored path. */
export async function uploadFile(file) {
  const body = new FormData()
  body.append('file', file)
  let response
  try {
    response = await fetch(`${API_URL}/uploads`, { method: 'POST', headers: { Authorization: `Bearer ${getToken()}` }, body })
  } catch {
    throw new ApiError(0, 'Cannot reach the server. Please make sure the backend is running.')
  }
  const json = await response.json().catch(() => null)
  if (!response.ok) throw new ApiError(response.status, json?.message ?? 'Upload failed')
  return json.data.url
}

export const uploadImage = uploadFile
