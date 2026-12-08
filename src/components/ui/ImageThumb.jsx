import { FaImage } from 'react-icons/fa6'
import { assetUrl } from '../../services/upload'

/** Small picture for table cells; a grey placeholder when there is no image. */
export default function ImageThumb({ src, alt = '', size = 36 }) {
  const box = { width: size, height: size }
  return src ? (
    <img src={assetUrl(src)} alt={alt} loading="lazy" style={box} className="rounded-md border border-line object-cover" />
  ) : (
    <span style={box} className="grid place-items-center rounded-md bg-surface-muted text-muted"><FaImage size={14} /></span>
  )
}
