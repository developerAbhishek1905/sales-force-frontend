import { useRef, useState } from 'react'
import { FaUpload, FaXmark } from 'react-icons/fa6'
import { uploadFile } from '../../services/upload'
import Button from './Button'
import FileThumb from './FileThumb'

const MAX_BYTES = 5 * 1024 * 1024
const ACCEPT = 'image/*,.pdf,.doc,.docx,.xls,.xlsx,.csv,.txt,.ppt,.pptx'

/** Pick one or more files (pictures or documents); each is uploaded and its stored path is kept in an array. */
export default function FilesUpload({ label, required, error, hint, value = [], onChange, max = 10, single = false }) {
  const input = useRef(null)
  const [busy, setBusy] = useState(false)
  const [problem, setProblem] = useState(null)

  const pick = async (event) => {
    const files = [...(event.target.files ?? [])]
    event.target.value = ''
    if (!files.length) return
    setProblem(null)
    const room = single ? 1 : max - value.length
    if (files.length > room) return setProblem(`You can add ${room} more file${room === 1 ? '' : 's'} (up to ${max})`)
    const big = files.find((f) => f.size > MAX_BYTES)
    if (big) return setProblem(`${big.name} is larger than 5 MB`)
    setBusy(true)
    const added = []
    try {
      for (const file of files) added.push(await uploadFile(file))
    } catch (e) {
      setProblem(e.message)
    } finally {
      setBusy(false)
      if (added.length) onChange(single ? [added[0]] : [...value, ...added])
    }
  }

  return (
    <div className="text-sm">
      {label && <span className="mb-1 block font-medium text-ink">{label}{required && <span className="ml-0.5 text-danger">*</span>}</span>}
      <div className="flex flex-wrap items-center gap-3">
        {value.map((path) => (
          <span key={path} className="relative">
            <FileThumb path={path} size={64} />
            <button type="button" aria-label="Remove file" onClick={() => onChange(value.filter((p) => p !== path))}
              className="absolute -right-2 -top-2 grid h-5 w-5 place-items-center rounded-full bg-danger text-white">
              <FaXmark size={10} />
            </button>
          </span>
        ))}
        <input ref={input} type="file" multiple={!single && max > 1} accept={ACCEPT} onChange={pick} className="hidden" />
        <Button type="button" variant="secondary" disabled={busy || (!single && value.length >= max)} onClick={() => input.current.click()}>
          <FaUpload size={12} className="mr-2" />{busy ? 'Uploading...' : single ? (value.length ? 'Change file' : 'Upload file') : 'Add files'}
        </Button>
      </div>
      {(error ?? problem)
        ? <span className="mt-1 block text-xs text-danger">{error ?? problem}</span>
        : <span className="mt-1 block text-xs text-muted">{hint ?? `Images, PDF, Word, Excel, CSV, text or PowerPoint, up to 5 MB each${single ? '' : ` (max ${max}, select several at once)`}.`}</span>}
    </div>
  )
}
