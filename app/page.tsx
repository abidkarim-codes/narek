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
    sub: "We'll find real, specific venues near you.",
    type: 'text',
    placeholder: 'e.g. Austin, TX',
    options: undefined as undefined | { value: string; label: string }[],
  },
  {
    id: 'schedule',
    label: 'What does your typical week look like?',
    sub: 'This helps us schedule your plan around your life.',
    type: 'choice',
    placeholder: undefined as undefined | string,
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
    sub: "Be honest — there's no wrong answer.",
    type: 'choice',
    placeholder: undefined as undefined | string,
    options: [
      { value: 'solo', label: "Mostly solo — I don't go out much" },
      { value: 'small', label: 'Small circle, mostly familiar places' },
      { value: 'active', label: 'Fairly active but not meeting new people' },
      { value: 'social', label: 'Very social — I just want to meet the right men' },
    ],
  },
  {
    id: 'blockers',
    label: "What's your biggest blocker right now?",
    sub: "We'll address this directly in your plan.",
    type: 'choice',
    placeholder: undefined as undefined | string,
    options: [
      { value: 'anxiety', label: 'Social anxiety / nervousness' },
      { value: 'time', label: "I'm too busy / no time" },
      { value: 'places', label: "I don't know where to go" },
      { value: 'approach', label: "I don't know how to approach or be approached" },
    ],
  },
  {
    id: 'lifestyle',
    label: 'How would you describe your lifestyle?',
    sub: 'Your plan will be built around what you already enjoy.',
    type: 'choice',
    placeholder: undefined as undefined | string,
    options: [
      { value: 'career', label: 'Career-focused — coffee shops, networking, work events' },
      { value: 'outdoorsy', label: "Outdoorsy — parks, hikes, farmer's markets" },
      { value: 'cultural', label: 'Cultural — museums, galleries, live music' },
      { value: 'wellness', label: 'Wellness-oriented — gyms, yoga, healthy cafes' },
    ],
  },
  {
    id: 'format',
    label: 'How do you prefer to receive your plan?',
    sub: 'Choose the format that fits your style.',
    type: 'choice',
    placeholder: undefined as undefined | string,
    options: [
      { value: 'detailed', label: 'Detailed day-by-day with specific venues & times' },
      { value: 'weekly', label: 'Weekly themes with flexible daily suggestions' },
      { value: 'minimal', label: 'Minimal — just the key moves per week' },
      { value: 'narrative', label: 'Narrative style — more coaching, less list' },
    ],
  },
]

export default function HomePage() {
  const router = useRouter()
  const { darkMode, toggleTheme } = useTheme()

  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [started, setStarted] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState(1)

  const dk = darkMode

  const bg = dk ? '#0E080D' : '#FFF9FB'
  const textPrimary = dk ? '#F5E6EC' : '#2D1622'
  const textSecondary = dk ? '#9A7A85' : '#6E525F'
  const textMuted = dk ? '#3D2A32' : '#A68A96'
  const borderColor = dk ? '#1E1018' : '#F0E2E7'
  const inputBg = dk ? '#1A0F16' : '#FFF5F8'
  const inputBorder = dk ? '#2D1A25' : '#E8D0D8'
  const optionBg = dk ? '#1A0F16' : '#FFF5F8'
  const optionBorderColor = dk ? '#2D1A25' : '#E8D0D8'
  const selectedBg = dk ? '#1F0F18' : '#FFF0F4'
  const footerText = dk ? '#2A1820' : '#B89FA9'
  const quoteText = dk ? '#7A5060' : '#8C5E70'
  const overlayBg = dk ? 'rgba(14,8,13,0.97)' : 'rgba(255,249,251,0.98)'

  const totalQuestions = QUESTIONS.length
  const currentQ = QUESTIONS[currentIndex]
  const currentAnswer = answers[currentQ?.id] || ''
  const canAdvance = currentAnswer.trim().length > 0
  const isLast = currentIndex === totalQuestions - 1

  function startForm() {
    setStarted(true)
    setCurrentIndex(0)
    setAnswers({})
  }

  function handleChoice(questionId: string, value: string) {
    setAnswers(prev => ({ ...prev, [questionId]: value }))
    setTimeout(() => {
      if (currentIndex < totalQuestions - 1) {
        setDirection(1)
        setCurrentIndex(i => i + 1)
      }
    }, 300)
  }

  function handleNext() {
    if (!canAdvance) return
    if (isLast) {
      sessionStorage.setItem('intake_answers', JSON.stringify(answers))
      router.push('/generating')
    } else {
      setDirection(1)
      setCurrentIndex(i => i + 1)
    }
  }

  function handleBack() {
    if (currentIndex === 0) {
      setStarted(false)
      return
    }
    setDirection(-1)
    setCurrentIndex(i => i - 1)
  }

  const slideVariants = {
    enter: (dir: number) => ({ x: dir > 0 ? 72 : -72, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -72 : 72, opacity: 0 }),
  }

  return (
    <main style={{
      minHeight: '100vh', backgroundColor: bg, color: textPrimary,
      display: 'flex', flexDirection: 'column', overflowX: 'hidden',
      transition: 'background-color 0.5s, color 0.5s',
    }}>

      {/* Ambient glow */}
      <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
        <div style={{ position: 'absolute', top: '-20%', left: '50%', transform: 'translateX(-50%)', width: 600, height: 600, borderRadius: '50%', background: '#C4637A', filter: 'blur(130px)', opacity: dk ? 0.08 : 0.12 }} />
        <div style={{ position: 'absolute', bottom: '-10%', right: '-10%', width: 400, height: 400, borderRadius: '50%', background: '#8B3F5E', filter: 'blur(100px)', opacity: dk ? 0.09 : 0.10 }} />
        <div style={{ position: 'absolute', top: '40%', left: '-10%', width: 300, height: 300, borderRadius: '50%', background: '#D4789A', filter: 'blur(90px)', opacity: dk ? 0.05 : 0.08 }} />
      </div>

      {/* Header */}
      <header style={{
        position: 'relative', zIndex: 10,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '32px 24px 16px', maxWidth: 1200, width: '100%', margin: '0 auto',
      }}>
        <div style={{ width: 36, height: 36, opacity: 0 }} />
        <div style={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)', pointerEvents: 'none' }}>
          <span style={{ fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#C4637A', fontWeight: 300 }}>
            Giordana Toccaceli
          </span>
        </div>
        <ThemeSwitch darkMode={darkMode} onToggle={toggleTheme} />
      </header>

      {/* HERO */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', position: 'relative', zIndex: 10 }}>

        <section style={{ padding: '64px 24px 56px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1, duration: 0.6 }}
            style={{ fontSize: 11, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#C4637A', marginBottom: 28 }}
          >
            A 30-day plan, built for you
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.7 }}
            style={{
              fontSize: 'clamp(48px, 7vw, 76px)', lineHeight: 1.02,
              letterSpacing: '-0.02em', maxWidth: 760, margin: '0 auto 28px',
              fontFamily: 'Georgia, "Times New Roman", serif',
            }}
          >
            Meet 3 Men
            <br />
            <span style={{ fontStyle: 'italic', color: '#D4789A' }}>in 30 Days</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.6 }}
            style={{ fontSize: 'clamp(15px, 2vw, 18px)', color: textSecondary, lineHeight: 1.7, maxWidth: 480, margin: '0 auto 10px' }}
          >
            Your city. Your schedule. Real locations.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 0.6 }}
            style={{ fontSize: 14, color: dk ? '#6B5060' : '#8A6D7C', lineHeight: 1.7, maxWidth: 400, margin: '0 auto 44px' }}
          >
            A personalized plan that tells you exactly where to go — and what to do when you get there.
          </motion.p>

          <motion.button
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.6 }}
            onClick={startForm}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            style={{
              padding: '18px 52px', borderRadius: 9999,
              background: '#C4637A', color: '#fff',
              fontSize: 13, letterSpacing: '0.18em', textTransform: 'uppercase',
              fontWeight: 600, cursor: 'pointer', border: 'none',
              boxShadow: '0 0 40px rgba(196,99,122,0.35)',
              fontFamily: 'inherit', marginBottom: 20,
            }}
          >
            Build My Plan →
          </motion.button>

          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.6 }}
            style={{ fontSize: 12, color: textMuted, letterSpacing: '0.08em' }}
          >
            6 questions · instant delivery · $6
          </motion.p>
        </section>

        {/* Stats strip */}
        <section style={{ borderTop: `1px solid ${borderColor}`, padding: '40px 24px', transition: 'border-color 0.5s' }}>
          <div style={{ maxWidth: 680, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 24, textAlign: 'center' }}>
            {[{ stat: '30', label: 'Days' }, { stat: '3', label: 'Real men' }, { stat: '1', label: 'Plan built for you' }].map(({ stat, label }) => (
              <div key={label} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <span style={{ fontSize: 40, color: '#C4637A', fontFamily: 'Georgia, serif', lineHeight: 1 }}>{stat}</span>
                <span style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: textMuted }}>{label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section style={{ borderTop: `1px solid ${borderColor}`, padding: '64px 24px', transition: 'border-color 0.5s' }}>
          <div style={{ maxWidth: 600, margin: '0 auto' }}>
            <p style={{ fontSize: 11, letterSpacing: '0.25em', textTransform: 'uppercase', color: textMuted, textAlign: 'center', marginBottom: 40 }}>How it works</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
              {[
                { step: 'Answer 6 questions', desc: 'Your city, your schedule, your biggest blocker. No right or wrong answers.' },
                { step: 'Get your plan instantly', desc: 'A 30-day calendar with real venues, daily actions, and progressive intensity.' },
                { step: 'Show up. Consistently.', desc: 'Not by trying harder — by being in the right rooms at the right times.' },
              ].map(({ step, desc }, i) => (
                <div key={step} style={{ display: 'flex', gap: 20, alignItems: 'flex-start' }}>
                  <span style={{ fontSize: 13, color: '#C4637A', marginTop: 2, flexShrink: 0, width: 20, fontFamily: 'Georgia, serif' }}>{i + 1}</span>
                  <div>
                    <p style={{ fontSize: 15, marginBottom: 4 }}>{step}</p>
                    <p style={{ fontSize: 13, color: dk ? '#5A3D48' : '#5C444F', lineHeight: 1.6 }}>{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Ornament */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px 0' }}>
          <div style={{ height: 1, width: 96, background: dk ? '#1E1018' : '#F0E2E7' }} />
          <span style={{ margin: '0 16px', color: textMuted, fontSize: 18 }}>✦</span>
          <div style={{ height: 1, width: 96, background: dk ? '#1E1018' : '#F0E2E7' }} />
        </div>

        {/* Quote */}
        <section style={{ padding: '64px 24px', textAlign: 'center' }}>
          <p style={{ fontStyle: 'italic', fontSize: 'clamp(18px, 3vw, 28px)', color: quoteText, maxWidth: 480, margin: '0 auto', lineHeight: 1.4, fontFamily: 'Georgia, serif' }}>
            "You didn't hunt for them. You showed up in the right rooms long enough for them to find you."
          </p>
        </section>

        {/* Footer */}
        <footer style={{ borderTop: `1px solid ${borderColor}`, padding: '24px', textAlign: 'center' }}>
          <p style={{ fontSize: 11, color: footerText, letterSpacing: '0.05em' }}>
            © Giordana Toccaceli · All rights reserved
          </p>
        </footer>
      </div>

      {/* QUESTION OVERLAY */}
      <AnimatePresence>
        {started && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              position: 'fixed', inset: 0, zIndex: 100,
              backgroundColor: overlayBg,
              display: 'flex', flexDirection: 'column',
              backdropFilter: 'blur(12px)',
            }}
          >
            {/* Overlay ambient */}
            <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
              <div style={{ position: 'absolute', top: '-10%', left: '50%', transform: 'translateX(-50%)', width: 500, height: 500, borderRadius: '50%', background: '#C4637A', filter: 'blur(120px)', opacity: dk ? 0.07 : 0.10 }} />
            </div>

            {/* Overlay header */}
            <div style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              padding: '28px 32px', position: 'relative', zIndex: 1,
            }}>
              <button
                onClick={handleBack}
                style={{
                  background: 'none', border: 'none', cursor: 'pointer',
                  color: textSecondary, fontSize: 13, letterSpacing: '0.1em',
                  textTransform: 'uppercase', fontFamily: 'inherit', padding: '8px 0',
                }}
              >
                ← {currentIndex === 0 ? 'Exit' : 'Back'}
              </button>

              <span style={{ fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#C4637A' }}>
                Giordana Toccaceli
              </span>

              <span style={{ fontSize: 12, color: textMuted, letterSpacing: '0.08em' }}>
                {currentIndex + 1} / {totalQuestions}
              </span>
            </div>

            {/* Progress bar */}
            <div style={{ padding: '0 32px', position: 'relative', zIndex: 1 }}>
              <div style={{ height: 1.5, background: dk ? '#1E1018' : '#F0E2E7', borderRadius: 99, overflow: 'hidden' }}>
                <motion.div
                  animate={{ width: `${((currentIndex) / totalQuestions) * 100}%` }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                  style={{ height: '100%', background: '#C4637A', borderRadius: 99 }}
                />
              </div>
            </div>

            {/* Question area */}
            <div style={{
              flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
              padding: '32px 24px', position: 'relative', zIndex: 1, overflow: 'hidden',
            }}>
              <div style={{ width: '100%', maxWidth: 560 }}>
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={currentIndex}
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.32, ease: [0.25, 0.46, 0.45, 0.94] }}
                  >
                    <div style={{ marginBottom: 32 }}>
                      <p style={{
                        fontSize: 'clamp(22px, 3.5vw, 28px)', lineHeight: 1.25,
                        marginBottom: 10, fontFamily: 'Georgia, "Times New Roman", serif',
                      }}>
                        <span style={{ color: '#C4637A', marginRight: 10, fontFamily: 'inherit', fontSize: '0.75em' }}>
                          0{currentIndex + 1}.
                        </span>
                        {currentQ.label}
                      </p>
                      <p style={{ fontSize: 14, color: textSecondary, paddingLeft: 32, lineHeight: 1.6 }}>
                        {currentQ.sub}
                      </p>
                    </div>

                    <div style={{ paddingLeft: 32 }}>
                      {currentQ.type === 'text' ? (
                        <input
                          type="text"
                          value={currentAnswer}
                          onChange={e => setAnswers(prev => ({ ...prev, [currentQ.id]: e.target.value }))}
                          placeholder={currentQ.placeholder}
                          autoFocus
                          style={{
                            width: '100%', padding: '18px 22px', borderRadius: 14,
                            border: `1px solid ${inputBorder}`, background: inputBg,
                            color: textPrimary, fontSize: 16, outline: 'none',
                            boxSizing: 'border-box', transition: 'border-color 0.2s',
                            fontFamily: 'inherit',
                          }}
                          onFocus={e => (e.target.style.borderColor = '#C4637A')}
                          onBlur={e => (e.target.style.borderColor = inputBorder)}
                          onKeyDown={e => { if (e.key === 'Enter') handleNext() }}
                        />
                      ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                          {currentQ.options?.map(opt => {
                            const selected = currentAnswer === opt.value
                            return (
                              <button
                                key={opt.value}
                                onClick={() => handleChoice(currentQ.id, opt.value)}
                                style={{
                                  width: '100%', textAlign: 'left', padding: '15px 20px',
                                  borderRadius: 13,
                                  border: `1px solid ${selected ? '#C4637A' : optionBorderColor}`,
                                  background: selected ? selectedBg : optionBg,
                                  color: textPrimary, fontSize: 14,
                                  cursor: 'pointer', transition: 'all 0.2s',
                                  fontFamily: 'inherit',
                                }}
                              >
                                <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                  <span style={{
                                    width: 16, height: 16, borderRadius: '50%',
                                    border: `2px solid ${selected ? '#C4637A' : (dk ? '#3D2030' : '#D4A0B0')}`,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    flexShrink: 0, transition: 'all 0.2s',
                                  }}>
                                    {selected && <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#C4637A', display: 'block' }} />}
                                  </span>
                                  {opt.label}
                                </span>
                              </button>
                            )
                          })}
                        </div>
                      )}
                    </div>
                  </motion.div>
                </AnimatePresence>

                <AnimatePresence>
                  {(currentQ.type === 'text' || (isLast && currentAnswer)) && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: canAdvance ? 1 : 0.45, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.25 }}
                      style={{ paddingLeft: 32, marginTop: 24 }}
                    >
                      <button
                        onClick={handleNext}
                        disabled={!canAdvance}
                        style={{
                          width: '100%', padding: '17px 0', borderRadius: 9999,
                          background: '#C4637A', color: '#fff',
                          fontSize: 13, letterSpacing: '0.15em', textTransform: 'uppercase',
                          fontWeight: 600, cursor: canAdvance ? 'pointer' : 'not-allowed',
                          border: 'none',
                          boxShadow: canAdvance ? '0 0 30px rgba(196,99,122,0.25)' : 'none',
                          fontFamily: 'inherit', transition: 'all 0.2s',
                        }}
                      >
                        {isLast ? 'Build My Plan →' : 'Next →'}
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Overlay hint */}
            <div style={{ padding: '20px 32px', textAlign: 'center', position: 'relative', zIndex: 1 }}>
              <p style={{ fontSize: 11, color: textMuted, letterSpacing: '0.08em' }}>
                {currentQ.type === 'text' ? 'Press Enter or tap Next to continue' : 'Tap an option to continue'}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}