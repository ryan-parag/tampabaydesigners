import React, { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'react-feather'

// Full-screen image viewer. Closes on Escape, backdrop click, or the close
// button; focus moves into the dialog while open and returns to whatever
// opened it afterwards. The page behind doesn't scroll.
//
// `image` is { src, alt, width, height, caption? } or null when closed.
const Lightbox = ({ image, onClose }) => {
  const [mounted, setMounted] = useState(false)
  const closeRef = useRef(null)

  useEffect(() => setMounted(true), [])

  useEffect(() => {
    if (!image) return

    const opener = document.activeElement
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      }
      // The close button is the only focusable element; keep focus there.
      if (e.key === 'Tab') {
        e.preventDefault()
        closeRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = overflow
      if (opener && typeof opener.focus === 'function') opener.focus()
    }
  }, [image, onClose])

  if (!mounted) return null

  return createPortal(
    <AnimatePresence>
      {image && (
        <motion.div
          key="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={image.alt}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10 bg-black/80 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
        >
          <button
            ref={closeRef}
            type="button"
            aria-label="Close"
            className="absolute top-4 right-4 inline-flex items-center justify-center rounded-full p-2 bg-white/10 text-white hover:bg-white/20 transition focus:outline-hidden focus-visible:ring-2 focus-visible:ring-yellow-500"
            onClick={onClose}
          >
            <X size={20} />
          </button>
          <motion.figure
            className="relative m-0 flex flex-col items-center max-w-full"
            initial={{ scale: 0.92, y: 12 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.96, y: 8 }}
            transition={{ type: 'spring', stiffness: 260, damping: 26 }}
            // Clicks on the photo itself don't close; only the backdrop does.
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              sizes="(min-width: 768px) 80vw, 95vw"
              className="block w-auto h-auto max-w-full max-h-[80vh] rounded-lg border-4 border-white shadow-2xl"
              priority
            />
            {(image.caption || image.alt) && (
              <figcaption className="mt-3 text-sm text-white/80 text-center">
                {image.caption || image.alt}
              </figcaption>
            )}
          </motion.figure>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  )
}

export default Lightbox
