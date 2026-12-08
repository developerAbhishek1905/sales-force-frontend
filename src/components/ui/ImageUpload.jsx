import { useRef, useState } from 'react'
import { FaTrashCan, FaUpload } from 'react-icons/fa6'
import { uploadImage } from '../../services/upload'
import Button from './Button'
import Field from './Field'
import ImageThumb from './ImageThumb'

const MAX_BYTES = 2 * 1024 * 1024

/** Picks an image, uploads it straight away and reports the stored path through onChange. */
export default function ImageUpload({ label, required, error, hint, value, onChange }) {
  const input = useRef(null)
  const [busy, setBusy] = useState(false)
  const [problem, setProblem] = useState(null)

  const pick = async (event) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    if (!file.type.startsWith('image/')) return setProblem('Choose an image file')
    if (file.size > MAX_BYTES) return setProblem('The image must be 2 MB or smaller')
    setProblem(null)
    setBusy(true)
    try { onChange(await uploadImage(file)) } catch (e) { setProblem(e.message) } finally { setBusy(false) }
  }

  return (
    <Field label={label} required={required} error={error ?? problem} hint={hint ?? 'PNG, JPG, WEBP or GIF, up to 2 MB'}>
      <span className="flex items-center gap-3">
        <ImageThumb src={value} size={56} />
        <input ref={input} type="file" accept="image/png,image/jpeg,image/webp,image/gif" onChange={pick} className="hidden" />
        <Button type="button" variant="secondary" disabled={busy} onClick={() => input.current.click()}>
          <FaUpload size={12} className="mr-2" />{busy ? 'Uploading...' : value ? 'Change' : 'Upload'}
        </Button>
        {value && !busy && (
          <button type="button" onClick={() => onChange('')} className="text-muted hover:text-danger" aria-label="Remove image">
            <FaTrashCan size={14} />
          </button>
        )}
      </span>
    </Field>
  )
}
