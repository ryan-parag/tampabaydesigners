import { useEffect, useState } from 'react'
import moment from 'moment'

// Notion only gives us a start time, so assume events run this long when
// deciding whether one is "happening now".
const ASSUMED_DURATION_HOURS = 2

// Notion dates are either a calendar date ("2026-12-30") or a full timestamp.
const hasTime = (date) => typeof date === 'string' && date.includes('T')

/**
 * Describes when an event is relative to `now`, computed in the visitor's
 * own timezone and by calendar day (not 24-hour periods).
 *
 * Returns { status, label, isPast } where status is one of:
 *   'live'     – started and within the assumed duration
 *   'today'    – later today ("Tonight · 6:30 PM")
 *   'soon'     – within the next week ("Tomorrow · 6:30 PM", "Friday · 6:30 PM")
 *   'upcoming' – 1–2 weeks out ("In 9 days")
 *   'later'    – further out; label is null so callers show the full date
 *   'past'     – already over
 */
export function getEventTiming(date, now = new Date()) {
  if (!date) return null

  const start = moment(date)
  if (!start.isValid()) return null

  const timed = hasTime(date)
  const end = timed
    ? start.clone().add(ASSUMED_DURATION_HOURS, 'hours')
    : start.clone().endOf('day')
  const current = moment(now)
  const time = timed ? start.format('h:mm A') : null
  const withTime = (label) => (time ? `${label} · ${time}` : label)

  if (current.isAfter(end)) {
    return { status: 'past', label: 'Ended', isPast: true }
  }
  if (timed && current.isSameOrAfter(start)) {
    return { status: 'live', label: 'Happening now', isPast: false }
  }

  const days = start.clone().startOf('day').diff(current.clone().startOf('day'), 'days')

  if (days <= 0) {
    return { status: 'today', label: withTime(timed && start.hour() >= 17 ? 'Tonight' : 'Today'), isPast: false }
  }
  if (days === 1) {
    return { status: 'soon', label: withTime('Tomorrow'), isPast: false }
  }
  if (days < 7) {
    return { status: 'soon', label: withTime(start.format('dddd')), isPast: false }
  }
  if (days < 14) {
    return { status: 'upcoming', label: `In ${days} days`, isPast: false }
  }
  return { status: 'later', label: null, isPast: false }
}

// Re-renders on an interval so labels roll over ("Tonight" → "Happening now")
// while the page is open.
export function useNow(intervalMs = 30000) {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), intervalMs)
    return () => clearInterval(id)
  }, [intervalMs])
  return now
}

export function useEventTiming(date) {
  const now = useNow()
  return getEventTiming(date, now)
}
