import { sfx } from './sound'
import { createContext, useContext, useEffect, useState } from 'react'

// Light (day) and dark (night) mode for the whole site. Remembered between visits.
const ThemeCtx = createContext({ theme: 'light', toggle: () => {} })

function initial() {
  const saved = localStorage.getItem('nh-theme')
  if (saved === 'light' || saved === 'dark') return saved
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(initial)
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('nh-theme', theme)
  }, [theme])
  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    if (next === 'dark') sfx.night(); else sfx.day()
    setTheme(next)
  }
  return <ThemeCtx.Provider value={{ theme, toggle }}>{children}</ThemeCtx.Provider>
}

export const useTheme = () => useContext(ThemeCtx)
