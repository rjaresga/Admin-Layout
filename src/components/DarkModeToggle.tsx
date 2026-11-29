import { useState, useEffect } from 'react'
import { Moon, Sun } from 'lucide-react'

interface DarkModeToggleProps {
  tourActive?: boolean
  onTourClick?: () => void
}

export default function DarkModeToggle({ tourActive = false, onTourClick }: DarkModeToggleProps) {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('theme-dark')
    if (saved !== null) {
      return JSON.parse(saved)
    }
    return document.documentElement.classList.contains('dark')
  })

  useEffect(() => {
    localStorage.setItem('theme-dark', JSON.stringify(isDark))
    if (isDark) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [isDark])

  const toggleDarkMode = () => {
    setIsDark(!isDark)
  }

  return (
    <button
      onClick={() => {
        toggleDarkMode()
        if (tourActive) onTourClick?.()
      }}
      data-tour="theme"
      aria-describedby={tourActive ? 'tour-description' : undefined}
      className="p-2 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors flex items-center justify-center"
      title="Toggle dark mode"
    >
      {isDark ? (
        <Sun className="h-5 w-5" />
      ) : (
        <Moon className="h-5 w-5" />
      )}
    </button>
  )
}
