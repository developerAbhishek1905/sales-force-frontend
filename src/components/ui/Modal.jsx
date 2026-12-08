import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { FaXmark } from 'react-icons/fa6'
import { cn } from '../../utils/cn'

const SIZES = { md: 'max-w-lg', lg: 'max-w-3xl', xl: 'max-w-5xl' }

/** Centered dialog. Closes on Esc, backdrop click or the X button. Content scrolls if it is tall. */
export default function Modal({ title, onClose, children, size = 'md', className }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-label={title}
        className={cn('flex max-h-[92vh] w-full flex-col rounded-xl bg-surface shadow-2xl', SIZES[size], className)}>
        <div className="flex shrink-0 items-center justify-between rounded-t-xl border-b border-line bg-primary-50 px-6 py-4">
          <h2 className="text-lg font-semibold text-primary-700">{title}</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="rounded-lg p-2 text-muted hover:bg-surface">
            <FaXmark size={16} />
          </button>
        </div>
        {children}
      </div>
    </div>,
    document.body,
  )
}
