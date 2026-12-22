import React from 'react'
import { useEventTiming } from '@utils/eventTiming'

const STYLES = {
  live: 'bg-green-500/15 text-green-800 dark:text-green-300 border-green-500/30',
  today: 'bg-yellow-500/20 text-yellow-800 dark:text-yellow-300 border-yellow-500/30',
  soon: 'bg-blue-500/10 text-blue-800 dark:text-blue-300 border-blue-500/20',
  upcoming: 'bg-black/5 text-black/70 dark:bg-white/10 dark:text-white/70 border-black/10 dark:border-white/10',
  past: 'bg-black/5 text-black/50 dark:bg-white/5 dark:text-white/50 border-black/10 dark:border-white/10',
}

// A small pill saying when an event is ("Tonight · 6:30 PM", "Happening now").
// Renders nothing when the event is far enough out that the full date says it
// better. `hidePast` drops the "Ended" pill where past events aren't expected.
const EventTiming = ({ date, className = '', hidePast = false }) => {
  const timing = useEventTiming(date)

  if (!timing || !timing.label) return null
  if (hidePast && timing.isPast) return null

  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider font-sans ${STYLES[timing.status]} ${className}`}
    >
      {timing.status === 'live' && (
        <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75 motion-safe:animate-ping" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-green-500" />
        </span>
      )}
      {timing.label}
    </span>
  )
}

export default EventTiming
