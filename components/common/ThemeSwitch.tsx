'use client'

import { motion, AnimatePresence } from 'framer-motion'

interface ThemeSwitchProps {
  darkMode: boolean
  onToggle: () => void
}

export default function ThemeSwitch({ darkMode, onToggle }: ThemeSwitchProps) {
  const label = darkMode ? 'Switch to Light' : 'Switch to Dark'

  return (
    <motion.button
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      onClick={onToggle}
      aria-label={label}
      className={`flex items-center gap-1.5 sm:gap-2 px-3 py-2 sm:px-4 rounded-full border text-[11px] sm:text-[12px] tracking-[0.08em] font-semibold uppercase transition-all duration-300 hover:border-[#C4637A] hover:text-[#C4637A] active:scale-95 ${
        darkMode
          ? 'border-[#2D1A25] text-[#C4A0B0] bg-[#1A0F16] hover:bg-[#22111C]'
          : 'border-[#D4A0B0] text-[#6E525F] bg-[#FFF0F4] hover:bg-[#FFE6EE]'
      }`}
    >
      {/* Animated icon */}
      <AnimatePresence mode="wait" initial={false}>
        {darkMode ? (
          <motion.svg
            key="sun"
            initial={{ opacity: 0, rotate: -90 }}
            animate={{ opacity: 1, rotate: 0 }}
            exit={{ opacity: 0, rotate: 90 }}
            transition={{ duration: 0.2 }}
            className="w-3.5 h-3.5 shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707m12.728 12.728A9 9 0 115.516 5.516a9 9 0 0112.968 12.968z" />
          </motion.svg>
        ) : (
          <motion.svg
            key="moon"
            initial={{ opacity: 0, rotate: -90 }}
            animate={{ opacity: 1, rotate: 0 }}
            exit={{ opacity: 0, rotate: 90 }}
            transition={{ duration: 0.2 }}
            className="w-3.5 h-3.5 shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
          </motion.svg>
        )}
      </AnimatePresence>

      {/* Animated label */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={label}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.15 }}
          className="whitespace-nowrap hidden sm:inline"
        >
          {label}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  )
}