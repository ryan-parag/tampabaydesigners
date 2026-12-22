import { useCallback, useEffect, useState } from 'react'

export const THEME_STORAGE_KEY = 'theme'
export const THEMES = ['system', 'light', 'dark']

const darkQuery = () => window.matchMedia('(prefers-color-scheme: dark)')

const readPreference = () => {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY)
    return THEMES.includes(stored) ? stored : 'system'
  } catch (e) {
    return 'system'
  }
}

const applyTheme = (preference) => {
  const dark = preference === 'dark' || (preference === 'system' && darkQuery().matches)
  const root = document.documentElement
  root.classList.toggle('dark', dark)
  root.style.colorScheme = dark ? 'dark' : 'light'
}

// Returns [preference, setPreference], where preference is
// 'system' | 'light' | 'dark'. The initial class on <html> is set
// by the inline script in pages/_document.js; this hook keeps it in
// sync afterwards.
export function useTheme() {
  // null until mounted, so server and client render the same markup.
  const [preference, setPreferenceState] = useState(null)

  useEffect(() => {
    setPreferenceState(readPreference())
  }, [])

  // While on 'system', follow OS changes live.
  useEffect(() => {
    if (preference !== 'system') return
    const query = darkQuery()
    const onChange = () => applyTheme('system')
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [preference])

  // Keep multiple tabs in sync.
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key !== THEME_STORAGE_KEY) return
      const next = readPreference()
      setPreferenceState(next)
      applyTheme(next)
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const setPreference = useCallback((next) => {
    try {
      if (next === 'system') localStorage.removeItem(THEME_STORAGE_KEY)
      else localStorage.setItem(THEME_STORAGE_KEY, next)
    } catch (e) {}
    setPreferenceState(next)
    applyTheme(next)
  }, [])

  return [preference, setPreference]
}
