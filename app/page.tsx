'use client'

import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import ThemeSwitch from '@/components/common/ThemeSwitch'
import { useTheme } from '@/components/common/useTheme'

export default function LandingPage() {
  const router = useRouter()
  const { darkMode, toggleTheme } = useTheme()

  // Theme-dependent color utilities
  const theme = {
    bg: darkMode ? 'bg-[#0E080D]' : 'bg-[#FFF9FB]',
    textPrimary: darkMode ? 'text-[#F5E6EC]' : 'text-[#2D1622]',
    textSecondary: darkMode ? 'text-[#9A7A85]' : 'text-[#6E525F]',
    textTertiary: darkMode ? 'text-[#6B5060]' : 'text-[#8A6D7C]',
    textMuted: darkMode ? 'text-[#3D2A32]' : 'text-[#A68A96]',
    textStepDesc: darkMode ? 'text-[#5A3D48]' : 'text-[#5C444F]',
    border: darkMode ? 'border-[#1E1018]' : 'border-[#F0E2E7]',
    dividerBg: darkMode ? 'bg-[#1E1018]' : 'bg-[#F0E2E7]',
    footerText: darkMode ? 'text-[#2A1820]' : 'text-[#B89FA9]',
    quoteText: darkMode ? 'text-[#7A5060]' : 'text-[#8C5E70]',
  }

  return (
    <main className={`min-h-screen ${theme.bg} ${theme.textPrimary} flex flex-col overflow-x-hidden transition-colors duration-500`}>
      
      {/* Ambient background glow */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className={`absolute top-[-20%] left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-[#C4637A] blur-[130px] transition-opacity duration-500 ${darkMode ? 'opacity-[0.08]' : 'opacity-[0.12]'}`} />
        <div className={`absolute bottom-[-10%] right-[-10%] w-[400px] h-[400px] rounded-full bg-[#8B3F5E] blur-[100px] transition-opacity duration-500 ${darkMode ? 'opacity-[0.09]' : 'opacity-[0.1]'}`} />
        <div className={`absolute top-[40%] left-[-10%] w-[300px] h-[300px] rounded-full bg-[#D4789A] blur-[90px] transition-opacity duration-500 ${darkMode ? 'opacity-[0.05]' : 'opacity-[0.08]'}`} />
      </div>

      {/* Header & Theme Toggle */}
      <header className="relative z-10 pt-8 pb-4 flex justify-between items-center px-4 sm:px-6 max-w-[1200px] w-full mx-auto">
        {/* Spacer to balance ThemeSwitch on the right */}
        <div className="shrink-0 opacity-0 pointer-events-none">
          {/* mirror of ThemeSwitch so flex spacing is balanced */}
          <div className="h-9 w-9" />
        </div>

        {/* Truly centered brand name */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="absolute left-1/2 -translate-x-1/2 pointer-events-none"
        >
          <span className="text-[11px] tracking-[0.3em] uppercase text-[#C4637A] font-light whitespace-nowrap">
            Giordana Toccaceli
          </span>
        </motion.div>

        <ThemeSwitch darkMode={darkMode} onToggle={toggleTheme} />
      </header>

      {/* Hero */}
      <section className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 pt-12 pb-20 text-center">
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-[11px] tracking-[0.25em] uppercase text-[#C4637A] mb-8"
        >
          A 30-day plan, built for you
        </motion.p>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7 }}
          className="text-[52px] md:text-[72px] leading-[1.05] tracking-[-0.02em] max-w-[720px] mb-6"
          style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
        >
          Meet 3 Men
          <br />
          <span className="italic text-[#D4789A]">in 30 Days</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55, duration: 0.6 }}
          className={`text-[16px] md:text-[18px] ${theme.textSecondary} leading-relaxed max-w-[480px] mb-4 transition-colors duration-500`}
        >
          Your city. Your schedule. Real locations.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.65, duration: 0.6 }}
          className={`text-[15px] ${theme.textTertiary} leading-relaxed max-w-[420px] mb-14 transition-colors duration-500`}
        >
          A personalized plan that tells you exactly where to go — and what to do when you get there.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="flex flex-col items-center gap-4"
        >
          <button
            onClick={() => router.push('/intake')}
            className="group relative px-10 py-4 bg-[#C4637A] text-white text-[13px] tracking-[0.15em] uppercase font-semibold rounded-full hover:bg-[#D4789A] transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-[0_0_40px_rgba(196,99,122,0.3)]"
          >
            Build My Plan
            <span className="ml-2 inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
          </button>
          <p className={`text-[12px] ${theme.textMuted} tracking-wide transition-colors duration-500`}>
            6 questions · instant delivery · $6
          </p>
        </motion.div>
      </section>

      {/* Social proof strip */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        className={`relative z-10 border-t ${theme.border} py-10 px-6 transition-colors duration-500`}
      >
        <div className="max-w-[680px] mx-auto grid grid-cols-3 gap-6 text-center">
          {[
            { stat: '30', label: 'Days' },
            { stat: '3', label: 'Real men' },
            { stat: '1', label: 'Plan built for you' },
          ].map(({ stat, label }) => (
            <div key={label} className="flex flex-col gap-1">
              <span
                className="text-[36px] text-[#C4637A] leading-none"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                {stat}
              </span>
              <span className={`text-[11px] tracking-[0.2em] uppercase ${theme.textMuted} transition-colors duration-500`}>{label}</span>
            </div>
          ))}
        </div>
      </motion.section>

      {/* How it works */}
      <section className={`relative z-10 py-16 px-6 border-t ${theme.border} transition-colors duration-500`}>
        <div className="max-w-[600px] mx-auto">
          <p className={`text-[11px] tracking-[0.25em] uppercase ${theme.textMuted} text-center mb-10 transition-colors duration-500`}>
            How it works
          </p>
          <div className="flex flex-col gap-8">
            {[
              {
                step: 'Answer 6 questions',
                desc: 'Your city, your schedule, your biggest blocker. No right or wrong answers.',
              },
              {
                step: 'Get your plan instantly',
                desc: 'A 30-day calendar with real venues, daily actions, and progressive intensity.',
              },
              {
                step: 'Show up. Consistently.',
                desc: 'Not by trying harder — by being in the right rooms at the right times.',
              },
            ].map(({ step, desc }, i) => (
              <div key={step} className="flex gap-5 items-start">
                <span
                  className="text-[13px] text-[#C4637A] mt-0.5 shrink-0 w-5"
                  style={{ fontFamily: 'Georgia, serif' }}
                >
                  {i + 1}
                </span>
                <div>
                  <p className={`text-[15px] ${theme.textPrimary} mb-1 transition-colors duration-500`}>{step}</p>
                  <p className={`text-[13px] ${theme.textStepDesc} leading-relaxed transition-colors duration-500`}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Divider with ornament */}
      <div className="relative z-10 flex items-center justify-center py-4">
        <div className={`h-px w-24 ${theme.dividerBg} transition-colors duration-500`} />
        <span className={`mx-4 ${theme.textMuted} text-lg transition-colors duration-500`}>✦</span>
        <div className={`h-px w-24 ${theme.dividerBg} transition-colors duration-500`} />
      </div>

      {/* Bottom CTA / Quote */}
      <section className="relative z-10 py-16 px-6 text-center">
        <p
          className={`italic text-[22px] md:text-[28px] ${theme.quoteText} max-w-[480px] mx-auto mb-10 leading-snug transition-colors duration-500`}
          style={{ fontFamily: 'Georgia, serif' }}
        >
          "You didn't hunt for them. You showed up in the right rooms long enough for them to find you."
        </p>
        <button
          onClick={() => router.push('/intake')}
          className="px-10 py-4 border border-[#C4637A] text-[#C4637A] text-[13px] tracking-[0.15em] uppercase rounded-full hover:bg-[#C4637A] hover:text-white transition-all duration-300"
        >
          Start Now
        </button>
      </section>

      {/* Footer */}
      <footer className={`relative z-10 py-6 px-6 border-t ${theme.border} text-center transition-colors duration-500`}>
        <p className={`text-[11px] ${theme.footerText} tracking-wide transition-colors duration-500`}>
          © Giordana Toccaceli · All rights reserved
        </p>
      </footer>
    </main>
  )
}