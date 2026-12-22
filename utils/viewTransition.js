import { useCallback } from 'react'
import { useRouter } from 'next/router'

const canTransition = () =>
  typeof document !== 'undefined' &&
  typeof document.startViewTransition === 'function' &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches

const isPlainLeftClick = (event) =>
  !event.defaultPrevented &&
  event.button === 0 &&
  !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey &&
  (!event.currentTarget.target || event.currentTarget.target === '_self')

/**
 * Returns an onClick handler factory for next/link that wraps client-side
 * navigation in a native view transition (cross-fade by default).
 *
 *   const navigate = useViewTransition()
 *   <Link href={href} onClick={navigate(href, () => [[cardEl, 'event-card']])}>
 *
 * `getNames` returns [element, view-transition-name] pairs. Names are set
 * only on the clicked element and only for the duration of the transition,
 * because a name must be unique on the page and the same event can appear in
 * more than one list. The destination page sets matching names statically.
 *
 * Falls back to a normal navigation (Next's Link handles it) when the browser
 * lacks the API, the visitor prefers reduced motion, or the click is a
 * modified / new-tab click.
 */
export function useViewTransition() {
  const router = useRouter()

  return useCallback((href, getNames) => (event) => {
    if (!canTransition() || !isPlainLeftClick(event)) return
    event.preventDefault()

    const names = (getNames ? getNames(event) : []).filter(([el]) => el)
    names.forEach(([el, name]) => { el.style.viewTransitionName = name })

    // router.push resolves once the new page has rendered, which is when the
    // browser should capture the "after" state.
    const transition = document.startViewTransition(() => router.push(href))
    transition.finished.finally(() => {
      names.forEach(([el]) => { el.style.viewTransitionName = '' })
    })
  }, [router])
}
