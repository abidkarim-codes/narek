'use client'

import { useEffect, useState } from 'react'

const STORAGE_KEY = 'theme'

export function useTheme() {
  const [darkMode, setDarkMode] = useState<boolean>(true)

  // On mount: read from localStorage (SSR-safe)
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored !== null) {
        setDarkMode(stored === 'dark')
      }
    } catch {
      // localStorage unavailable (private browsing edge case)
    }
  }, [])

  function toggleTheme() {
    setDarkMode(prev => {
      const next = !prev
      try {
        localStorage.setItem(STORAGE_KEY, next ? 'dark' : 'light')
      } catch {}
      return next
    })
  }

  return { darkMode, toggleTheme }
}
