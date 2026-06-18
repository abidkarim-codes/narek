'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { useTheme } from '@/components/common/useTheme'

const PHASES = [
  'Reading your city…',
  'Mapping your schedule…',
  'Identifying the right environments…',
  'Calibrating for your lifestyle…',
  'Designing week-by-week progression…',
  'Building your 30-day calendar…',
  'Finalizing your personalized plan…',
]

export default function GeneratingPage() {
  const router = useRouter()
  const { darkMode } = useTheme()
  const [phaseIndex, setPhaseIndex] = useState(0)

  useEffect(() => {
    const stored = sessionStorage.getItem('intake_answers')
    if (!stored) { router.replace('/intake'); return }

    const interval = setInterval(() => {
      setPhaseIndex(i => {
        if (i < PHASES.length - 1) return i + 1
        return i
      })
    }, 900)

    const timeout = setTimeout(() => {
      router.push('/result')
    }, PHASES.length * 900 + 600)

    return () => { clearInterval(interval); clearTimeout(timeout) }
  }, [router])

  const bg = darkMode ? 'bg-[#0E080D]' : 'bg-[#FFF9FB]'
  const textPrimary = darkMode ? 'text-[#F5E6EC]' : 'text-[#2D1622]'
  const textSecondary = darkMode ? 'text-[#9A7A85]' : 'text-[#6E525F]'
  const textMuted = darkMode ? 'text-[#3D2A32]' : 'text-[#A68A96]'
  const glowOpacity1 = darkMode ? 'opacity-[0.10]' : 'opacity-[0.15]'
  const glowOpacity2 = darkMode ? 'opacity-[0.08]' : 'opacity-[0.10]'

  return (
    <main className={`min-h-screen ${bg} ${textPrimary} flex flex-col items-center justify-center overflow-hidden relative transition-colors duration-500`}>
      {/* Ambient glow */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className={`absolute top-[-20%] left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-[#C4637A] blur-[150px] ${glowOpacity1} transition-opacity duration-500`} />
        <div className={`absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-[#8B3F5E] blur-[120px] ${glowOpacity2} transition-opacity duration-500`} />
      </div>

      <div className="relative z-10 flex flex-col items-center gap-12 px-6 text-center max-w-[480px]">
        {/* Animated orb */}
        <div className="relative w-24 h-24 flex items-center justify-center">
          {[0, 1, 2].map(i => (
            <motion.div
              key={i}
              className="absolute inset-0 rounded-full border border-[#C4637A]"
              animate={{ scale: [1, 2.4], opacity: [0.5, 0] }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                delay: i * 0.7,
                ease: 'easeOut',
              }}
            />
          ))}
          <motion.div
            className="w-14 h-14 rounded-full bg-gradient-to-br from-[#C4637A] to-[#8B3F5E] flex items-center justify-center"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span className="text-2xl">✦</span>
          </motion.div>
        </div>

        {/* Header */}
        <div className="flex flex-col gap-2">
          <p className="text-[11px] tracking-[0.3em] uppercase text-[#C4637A]">
            Giordana Toccaceli
          </p>
          <h1
            className="text-[28px] leading-snug"
            style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
          >
            Crafting your plan…
          </h1>
        </div>

        {/* Phase text */}
        <div className="h-8 flex items-center justify-center">
          <motion.p
            key={phaseIndex}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.4 }}
            className={`text-[15px] ${textSecondary}`}
          >
            {PHASES[phaseIndex]}
          </motion.p>
        </div>

        {/* Progress dots */}
        <div className="flex gap-2 items-center">
          {PHASES.map((_, i) => (
            <motion.div
              key={i}
              className="rounded-full bg-[#C4637A]"
              animate={{
                width: i === phaseIndex ? 20 : 6,
                height: 6,
                opacity: i <= phaseIndex ? 1 : 0.2,
              }}
              transition={{ duration: 0.3 }}
            />
          ))}
        </div>

        {/* Reassurance */}
        <p className={`text-[12px] ${textMuted} tracking-wide`}>
          Real venues · Real timing · Built around your city
        </p>
      </div>
    </main>
  )
}
