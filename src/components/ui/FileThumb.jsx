import { FaFileLines } from 'react-icons/fa6'
import { assetUrl, fileNameOf, isImagePath } from '../../services/upload'
import ImageThumb from './ImageThumb'

/** A stored file in a table or form: a small picture for images, an icon + name for documents. Opens in a new tab. */
export default function FileThumb({ path, size = 36 }) {
  if (isImagePath(path)) {
    return <a href={assetUrl(path)} target="_blank" rel="noreferrer"><ImageThumb src={path} size={size} /></a>
  }
  return (
    <a href={assetUrl(path)} target="_blank" rel="noreferrer" title={fileNameOf(path)}
      className="inline-flex max-w-40 items-center gap-1.5 rounded-md border border-line px-2 py-1 text-xs text-primary-600 hover:bg-page">
      <FaFileLines size={12} className="shrink-0" /><span className="truncate">{fileNameOf(path)}</span>
    </a>
  )
}
