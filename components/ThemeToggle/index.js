import React from 'react'
import { Monitor, Sun, Moon } from 'react-feather'
import { useTheme } from '@utils/theme'

const options = [
  { value: 'system', label: 'System', Icon: Monitor },
  { value: 'light', label: 'Light', Icon: Sun },
  { value: 'dark', label: 'Dark', Icon: Moon },
]

const ThemeToggle = ({ className = '' }) => {
  const [preference, setPreference] = useTheme()

  return (
    <div
      role="radiogroup"
      aria-label="Color theme"
      className={`inline-flex items-center gap-0.5 p-0.5 rounded-lg bg-black/5 dark:bg-white/10    ${className}`}
    >
      {options.map(({ value, label, Icon }) => {
        const selected = preference === value
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={selected}
            aria-label={label}
            title={label}
            onClick={() => setPreference(value)}
            className={`inline-flex items-center justify-center rounded-md p-2 transition focus:outline-hidden focus-visible:ring-2 focus-visible:ring-yellow-500 border ${
              selected
                ? 'bg-white text-black shadow-xs dark:bg-zinc-900 dark:text-white border-zinc-200 dark:border-zinc-800'
                : 'text-black/50 hover:text-black dark:text-white/50 dark:hover:text-white border-transparent'
            }`}
          >
            <Icon size={16} aria-hidden="true" />
          </button>
        )
      })}
    </div>
  )
}

export default ThemeToggle
