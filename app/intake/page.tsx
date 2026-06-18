'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import ThemeSwitch from '@/components/common/ThemeSwitch'
import { useTheme } from '@/components/common/useTheme'

const QUESTIONS = [
  {
    id: 'city',
    label: 'What city do you live in?',
    sub: 'We\'ll find real, specific venues near you.',
    type: 'text',
    placeholder: 'e.g. Austin, TX',
  },
  {
    id: 'schedule',
    label: 'What does your typical week look like?',
    sub: 'This helps us schedule your plan around your life.',
    type: 'choice',
    options: [
      { value: '9to5', label: '9–5 weekdays, free evenings & weekends' },
      { value: 'flexible', label: 'Flexible / remote schedule' },
      { value: 'shift', label: 'Shift work / irregular hours' },
      { value: 'student', label: 'Student schedule' },
    ],
  },
  {
    id: 'social_life',
    label: 'How would you describe your current social life?',
    sub: 'Be honest — there\'s no wrong answer.',
    type: 'choice',
    options: [
      { value: 'solo', label: 'Mostly solo — I don\'t go out much' },
      { value: 'small', label: 'Small circle, mostly familiar places' },
      { value: 'active', label: 'Fairly active but not meeting new people' },
      { value: 'social', label: 'Very social — I just want to meet the right men' },
    ],
  },
  {
    id: 'blockers',
    label: 'What\'s your biggest blocker right now?',
    sub: 'We\'ll address this directly in your plan.',
    type: 'choice',
    options: [
      { value: 'anxiety', label: 'Social anxiety / nervousness' },
      { value: 'time', label: 'I\'m too busy / no time' },
      { value: 'places', label: 'I don\'t know where to go' },
      { value: 'approach', label: 'I don\'t know how to approach or be approached' },
    ],
  },
  {
    id: 'lifestyle',
    label: 'How would you describe your lifestyle?',
    sub: 'Your plan will be built around what you already enjoy.',
    type: 'choice',
    options: [
      { value: 'career', label: 'Career-focused — coffee shops, networking, work events' },
      { value: 'outdoorsy', label: 'Outdoorsy — parks, hikes, farmer\'s markets' },
      { value: 'cultural', label: 'Cultural — museums, galleries, live music' },
      { value: 'wellness', label: 'Wellness-oriented — gyms, yoga, healthy cafes' },
    ],
  },
  {
    id: 'format',
    label: 'How do you prefer to receive your plan?',
    sub: 'Choose the format that fits your style.',
    type: 'choice',
    options: [
      { value: 'detailed', label: 'Detailed day-by-day with specific venues & times' },
      { value: 'weekly', label: 'Weekly themes with flexible daily suggestions' },
      { value: 'minimal', label: 'Minimal — just the key moves per week' },
      { value: 'narrative', label: 'Narrative style — more coaching, less list' },
    ],
  },
]

export default function IntakePage() {
  const router = useRouter()
  const { darkMode, toggleTheme } = useTheme()
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [direction, setDirection] = useState(1)

  const theme = {
    bg: darkMode ? 'bg-[#0E080D]' : 'bg-[#FFF9FB]',
    textPrimary: darkMode ? 'text-[#F5E6EC]' : 'text-[#2D1622]',
    textSecondary: darkMode ? 'text-[#9A7A85]' : 'text-[#6E525F]',
    textMuted: darkMode ? 'text-[#3D2A32]' : 'text-[#A68A96]',
    border: darkMode ? 'border-[#1E1018]' : 'border-[#F0E2E7]',
    cardBg: darkMode ? 'bg-[#160D13]' : 'bg-white',
    inputBg: darkMode ? 'bg-[#1A0F16]' : 'bg-[#FFF5F8]',
    inputBorder: darkMode ? 'border-[#2D1A25]' : 'border-[#E8D0D8]',
    inputText: darkMode ? 'text-[#F5E6EC]' : 'text-[#2D1622]',
    inputPlaceholder: darkMode ? 'placeholder-[#4D3040]' : 'placeholder-[#C4A0B0]',
    optionBg: darkMode ? 'bg-[#1A0F16]' : 'bg-[#FFF5F8]',
    optionBorder: darkMode ? 'border-[#2D1A25]' : 'border-[#E8D0D8]',
    optionHover: darkMode ? 'hover:border-[#C4637A] hover:bg-[#1F111A]' : 'hover:border-[#C4637A] hover:bg-[#FFF0F4]',
    selectedBg: darkMode ? 'bg-[#1F0F18] border-[#C4637A]' : 'bg-[#FFF0F4] border-[#C4637A]',
  }

  const q = QUESTIONS[step]
  const progress = ((step) / QUESTIONS.length) * 100
  const currentAnswer = answers[q.id] || ''
  const canProceed = currentAnswer.trim().length > 0

  function handleNext() {
    if (!canProceed) return
    if (step < QUESTIONS.length - 1) {
      setDirection(1)
      setStep(s => s + 1)
    } else {
      // Store answers and go to generating
      sessionStorage.setItem('intake_answers', JSON.stringify(answers))
      router.push('/generating')
    }
  }

  function handleBack() {
    if (step === 0) { router.push('/'); return }
    setDirection(-1)
    setStep(s => s - 1)
  }

  function handleChoice(value: string) {
    setAnswers(prev => ({ ...prev, [q.id]: value }))
  }

  function handleTextChange(value: string) {
    setAnswers(prev => ({ ...prev, [q.id]: value }))
  }

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 40 : -40, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -40 : 40, opacity: 0 }),
  }

  return (
    <main className={`min-h-screen ${theme.bg} ${theme.textPrimary} flex flex-col overflow-x-hidden transition-colors duration-500`}>
      {/* Ambient glow */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className={`absolute top-[-20%] left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-[#C4637A] blur-[130px] transition-opacity duration-500 ${darkMode ? 'opacity-[0.07]' : 'opacity-[0.10]'}`} />
        <div className={`absolute bottom-[-10%] right-[-10%] w-[350px] h-[350px] rounded-full bg-[#8B3F5E] blur-[100px] transition-opacity duration-500 ${darkMode ? 'opacity-[0.08]' : 'opacity-[0.09]'}`} />
      </div>

      {/* Header */}
      <header className="relative z-10 pt-6 pb-4 flex justify-between items-center px-4 sm:px-6 max-w-[680px] w-full mx-auto gap-2">
        <button
          onClick={handleBack}
          className={`flex items-center gap-2 px-3 py-2 sm:px-5 sm:py-2.5 rounded-full border text-[12px] sm:text-[13px] tracking-[0.1em] uppercase font-semibold transition-all duration-200 hover:border-[#C4637A] hover:text-[#C4637A] active:scale-95 shrink-0 ${
            darkMode
              ? 'border-[#2D1A25] text-[#C4A0B0] bg-[#1A0F16] hover:bg-[#22111C]'
              : 'border-[#D4A0B0] text-[#6E525F] bg-[#FFF0F4] hover:bg-[#FFE6EE]'
          }`}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          Back
        </button>
        <span className="absolute left-1/2 -translate-x-1/2 hidden sm:block text-[11px] tracking-[0.3em] uppercase text-[#C4637A] font-light whitespace-nowrap pointer-events-none">
          Giordana Toccaceli
        </span>
        <ThemeSwitch darkMode={darkMode} onToggle={toggleTheme} />
      </header>

      {/* Progress bar */}
      <div className="relative z-10 px-6 max-w-[680px] w-full mx-auto mb-8">
        <div className={`h-px w-full ${darkMode ? 'bg-[#1E1018]' : 'bg-[#F0E2E7]'} relative overflow-hidden rounded-full`}>
          <motion.div
            className="absolute inset-y-0 left-0 bg-[#C4637A] rounded-full"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          />
        </div>
        <div className="flex justify-between mt-2">
          <span className={`text-[11px] ${theme.textMuted}`}>{step + 1} of {QUESTIONS.length}</span>
          <span className={`text-[11px] ${theme.textMuted}`}>{Math.round(progress)}%</span>
        </div>
      </div>

      {/* Question card */}
      <div className="relative z-10 flex-1 flex flex-col items-center px-6 pb-20">
        <div className="w-full max-w-[580px]">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={step}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
              {/* Question label */}
              <div className="mb-8">
                <p
                  className="text-[26px] md:text-[32px] leading-tight mb-3"
                  style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
                >
                  {q.label}
                </p>
                <p className={`text-[14px] ${theme.textSecondary}`}>{q.sub}</p>
              </div>

              {/* Input or choices */}
              {q.type === 'text' ? (
                <input
                  type="text"
                  value={currentAnswer}
                  onChange={e => handleTextChange(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleNext()}
                  placeholder={q.placeholder}
                  autoFocus
                  className={`w-full px-5 py-4 rounded-xl border ${theme.inputBg} ${theme.inputBorder} ${theme.inputText} ${theme.inputPlaceholder} text-[16px] outline-none focus:border-[#C4637A] transition-colors duration-200`}
                />
              ) : (
                <div className="flex flex-col gap-3">
                  {q.options?.map(opt => {
                    const selected = currentAnswer === opt.value
                    return (
                      <button
                        key={opt.value}
                        onClick={() => handleChoice(opt.value)}
                        className={`w-full text-left px-5 py-4 rounded-xl border text-[15px] transition-all duration-200 ${
                          selected
                            ? theme.selectedBg + ' text-[#F5E6EC]'
                            : theme.optionBg + ' ' + theme.optionBorder + ' ' + theme.optionHover + ' ' + theme.textPrimary
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <span className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 transition-all duration-200 ${selected ? 'border-[#C4637A]' : darkMode ? 'border-[#3D2030]' : 'border-[#D4A0B0]'}`}>
                            {selected && <span className="w-2 h-2 rounded-full bg-[#C4637A]" />}
                          </span>
                          {opt.label}
                        </span>
                      </button>
                    )
                  })}
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Next button */}
          <motion.div
            className="mt-10"
            animate={{ opacity: canProceed ? 1 : 0.4 }}
            transition={{ duration: 0.2 }}
          >
            <button
              onClick={handleNext}
              disabled={!canProceed}
              className={`w-full py-4 rounded-full text-[13px] tracking-[0.15em] uppercase font-semibold transition-all duration-300 ${
                canProceed
                  ? 'bg-[#C4637A] text-white hover:bg-[#D4789A] hover:scale-[1.01] active:scale-[0.99] shadow-[0_0_30px_rgba(196,99,122,0.25)] cursor-pointer'
                  : 'bg-[#C4637A] text-white cursor-not-allowed'
              }`}
            >
              {step < QUESTIONS.length - 1 ? 'Continue →' : 'Build My Plan →'}
            </button>
          </motion.div>
        </div>
      </div>
    </main>
  )
}
