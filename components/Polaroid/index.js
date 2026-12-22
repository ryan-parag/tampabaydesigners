import React, { useRef } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'

// A photo you can pick up and toss around (it springs back), or click / tap /
// press Enter to open. Opening is handled by the parent via `onOpen`, so one
// lightbox can serve several photos.
//
// `rotate` is the resting tilt in degrees.
const Polaroid = ({ src, alt, rotate = 0, delay = 0, onOpen }) => {
  // A drag ends with a click event on the same element; swallow that one so
  // tossing a photo doesn't also open it.
  const justDragged = useRef(false)

  const onClick = () => {
    if (justDragged.current) return
    onOpen?.()
  }

  return (
    <div className="relative w-20 h-20">
      <motion.button
        type="button"
        aria-label={`Open photo: ${alt}`}
        title="Drag me around, or click to enlarge"
        className="relative block w-36 h-36 rounded-xl overflow-hidden border-4 border-white ring-1 ring-black/5 shadow-lg bg-white cursor-grab active:cursor-grabbing touch-none select-none focus:outline-hidden focus-visible:ring-2 focus-visible:ring-yellow-500 focus-visible:ring-offset-2"
        initial={{ opacity: 0, y: 20, rotate }}
        animate={{ opacity: 1, y: 0, rotate }}
        transition={{ delay, type: 'spring', stiffness: 150 }}
        whileHover={{ scale: 1.04, rotate: rotate / 2, zIndex: 20 }}
        whileTap={{ scale: 0.98 }}
        drag
        dragSnapToOrigin
        dragElastic={0.5}
        dragTransition={{ bounceStiffness: 300, bounceDamping: 18 }}
        whileDrag={{ scale: 1.1, rotate: 0, zIndex: 30 }}
        onDragStart={() => { justDragged.current = true }}
        onDragEnd={() => { setTimeout(() => { justDragged.current = false }, 0) }}
        onClick={onClick}
      >
        <Image
          src={src}
          alt=""
          fill
          sizes="144px"
          draggable={false}
          className="object-cover pointer-events-none"
        />
      </motion.button>
    </div>
  )
}

export default Polaroid
