import { useEffect, useRef, useCallback } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

export default function GalleryLightbox({ images, currentIndex, onClose, onPrev, onNext }) {
  const reduce = useReducedMotion()
  const current = images[currentIndex]
  const dialogRef = useRef(null)
  const closeRef = useRef(null)
  const restoreRef = useRef(null)

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Escape') {
      e.preventDefault()
      onClose()
      return
    }
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      onPrev()
      return
    }
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      onNext()
      return
    }
    if (e.key === 'Tab') {
      const dialog = dialogRef.current
      if (!dialog) return
      const focusable = Array.from(
        dialog.querySelectorAll('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])')
      )
      if (focusable.length === 0) {
        e.preventDefault()
        dialog.focus()
        return
      }
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const active = document.activeElement
      if (e.shiftKey) {
        if (active === first || !dialog.contains(active)) {
          e.preventDefault()
          last.focus()
        }
      } else if (active === last || !dialog.contains(active)) {
        e.preventDefault()
        first.focus()
      }
    }
  }, [onClose, onPrev, onNext])

  useEffect(() => {
    restoreRef.current = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = previousOverflow
      if (restoreRef.current && typeof restoreRef.current.focus === 'function') {
        restoreRef.current.focus()
      }
    }
  }, [])

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  if (!current) return null

  const controlClass =
    'absolute z-10 w-11 h-11 rounded-full flex items-center justify-center bg-[#181818] border border-white/20 text-[#F3F4F6] hover:bg-white/10 hover:border-white/40 transition-colors'

  return (
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Photograph ${currentIndex + 1} of ${images.length}`}
      tabIndex={-1}
      initial={reduce ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reduce ? 0 : 0.2 }}
      className="fixed inset-0 z-[100] flex items-center justify-center"
      style={{ background: 'rgba(5,5,5,0.97)' }}
      onClick={onClose}
    >
      {/* Close button */}
      <button
        ref={closeRef}
        type="button"
        onClick={(e) => { e.stopPropagation(); onClose() }}
        className={`${controlClass} top-4 right-4 sm:top-6 sm:right-6`}
        aria-label="Close lightbox"
      >
        <X size={20} aria-hidden="true" />
      </button>

      {/* Counter */}
      <div className="absolute top-4 left-4 sm:top-6 sm:left-6 text-sm text-[#D1D5DB] font-medium" aria-hidden="true">
        {currentIndex + 1} / {images.length}
      </div>

      {/* Previous */}
      {currentIndex > 0 && (
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); onPrev() }}
          className={`${controlClass} left-4 sm:left-6 top-1/2 -translate-y-1/2`}
          aria-label="Previous image"
        >
          <ChevronLeft size={22} aria-hidden="true" />
        </button>
      )}

      {/* Next */}
      {currentIndex < images.length - 1 && (
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); onNext() }}
          className={`${controlClass} right-4 sm:right-6 top-1/2 -translate-y-1/2`}
          aria-label="Next image"
        >
          <ChevronRight size={22} aria-hidden="true" />
        </button>
      )}

      {/* Image */}
      <motion.div
        key={currentIndex}
        initial={reduce ? { opacity: 1 } : { scale: 0.97, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: reduce ? 0 : 0.2, ease: 'easeOut' }}
        onClick={(e) => e.stopPropagation()}
        className="max-w-5xl max-h-[85vh] mx-auto px-16 sm:px-20"
      >
        <img
          src={current.src}
          alt={current.alt}
          width={current.width || 1200}
          height={current.height || 800}
          decoding="async"
          className="max-w-full max-h-[85vh] object-contain rounded-xl"
          style={{ boxShadow: '0 20px 60px rgba(0,0,0,0.6)' }}
        />
      </motion.div>
    </motion.div>
  )
}
