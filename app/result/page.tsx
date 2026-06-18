'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import ThemeSwitch from '@/components/common/ThemeSwitch'
import { useTheme } from '@/components/common/useTheme'

// ─── Types ───────────────────────────────────────────────────────────────────

interface DayEntry {
  day: number
  dayOfWeek: string
  task: string
  venue: string
  note: string
  tag: 'awareness' | 'presence' | 'initiation' | 'three'
}

interface Week {
  week: number
  theme: string
  subtitle: string
  tagline: string
  color: string
  days: DayEntry[]
}

// ─── Plan Generator ───────────────────────────────────────────────────────────

function generatePlan(answers: Record<string, string>): Week[] {
  const city = answers.city || 'your city'
  const lifestyle = answers.lifestyle || 'career'
  const blockers = answers.blockers || 'places'
  const social = answers.social_life || 'solo'

  const venueMap: Record<string, { morning: string[]; afternoon: string[]; evening: string[] }> = {
    career: {
      morning: [`Independent coffee shop in ${city}'s business district`, `Co-working café near downtown ${city}`, `Bookshop café near a university campus`],
      afternoon: [`Rooftop café in ${city}`, `Quiet wine bar with a reading nook`, `Artisan lunch spot near office parks`],
      evening: [`Networking mixer at a ${city} startup hub`, `Wine tasting at a local wine bar`, `Speaker event at a ${city} co-working space`],
    },
    outdoorsy: {
      morning: [`${city}'s main farmer's market`, `Local trail head parking lot (group run)`, `Outdoor yoga in a ${city} park`],
      afternoon: [`Dog park in ${city}'s most popular neighborhood`, `Kayak rental spot on the waterfront`, `Outdoor climbing gym in ${city}`],
      evening: [`Sunset walking trail in ${city}`, `Outdoor film screening`, `Rooftop bar with city view`],
    },
    cultural: {
      morning: [`${city} art museum (members' morning)`, `Gallery opening near the arts district`, `Architecture walking tour meeting point`],
      afternoon: [`Indie bookshop in ${city}'s creative neighborhood`, `Record shop with listening stations`, `Photography exhibit at a local gallery`],
      evening: [`Live jazz bar in ${city}`, `Acoustic show at a small venue`, `Comedy night at a ${city} club`],
    },
    wellness: {
      morning: [`Boutique gym in ${city}'s trendy area`, `Yoga studio with community classes`, `Morning meditation group in a park`],
      afternoon: [`Health food café near a fitness hub`, `Juice bar with community seating`, `Pilates studio open session`],
      evening: [`Fitness class social at a ${city} studio`, `Wellness workshop / sound bath`, `Healthy dining hot spot near a gym district`],
    },
  }

  const venues = venueMap[lifestyle] || venueMap.career

  const week1Days: DayEntry[] = [
    { day: 1, dayOfWeek: 'Mon', task: 'Scout your first environment', venue: venues.morning[0], note: 'Arrive. Order your usual. Notice who\'s there. Nothing more.', tag: 'awareness' },
    { day: 2, dayOfWeek: 'Tue', task: 'Morning observation round', venue: venues.morning[1], note: 'Sit near the window. Stay 40 minutes. Observe without your phone.', tag: 'awareness' },
    { day: 3, dayOfWeek: 'Wed', task: 'Rest or gentle walk', venue: 'A new street in your neighborhood', note: 'No agenda. Just presence. Let yourself be seen.', tag: 'awareness' },
    { day: 4, dayOfWeek: 'Thu', task: 'Afternoon environment visit', venue: venues.afternoon[0], note: 'Mid-afternoon, when the energy shifts. Bring a book or journal.', tag: 'awareness' },
    { day: 5, dayOfWeek: 'Fri', task: 'Map your radius', venue: `Walk a 10-block circle around your ${city} area`, note: 'Identify 3 spots you\'ve never entered. Write them down.', tag: 'awareness' },
    { day: 6, dayOfWeek: 'Sat', task: 'Weekend morning outing', venue: venues.morning[2], note: 'Stay 1 hour. No headphones. Absorb the energy of the room.', tag: 'awareness' },
    { day: 7, dayOfWeek: 'Sun', task: 'Reflect + plan next week', venue: 'Your home or favorite quiet corner', note: 'Write: which space felt most natural? That\'s where you start building.', tag: 'awareness' },
  ]

  const week2Days: DayEntry[] = [
    { day: 8, dayOfWeek: 'Mon', task: 'Return to your best spot', venue: venues.morning[0], note: 'Greet the barista by name. Sit in the same seat. Become a face.', tag: 'presence' },
    { day: 9, dayOfWeek: 'Tue', task: 'Second consecutive visit', venue: venues.morning[0], note: 'Order the same thing. Let the staff recognize you. Regularity is magnetic.', tag: 'presence' },
    { day: 10, dayOfWeek: 'Wed', task: 'Expand to a second venue', venue: venues.afternoon[1], note: 'Bring a book. Look accessible. Smile at whoever catches your eye.', tag: 'presence' },
    { day: 11, dayOfWeek: 'Thu', task: 'Evening environment debut', venue: venues.evening[0], note: 'Arrive alone. Stay at least 90 minutes. This is where men go after work.', tag: 'presence' },
    { day: 12, dayOfWeek: 'Fri', task: 'Third visit to morning spot', venue: venues.morning[0], note: 'You\'re now a regular. You might get acknowledged. Receive it warmly.', tag: 'presence' },
    { day: 13, dayOfWeek: 'Sat', task: 'Saturday social environment', venue: venues.evening[1], note: 'Weekend energy is different. Dress with intention. Be unhurried.', tag: 'presence' },
    { day: 14, dayOfWeek: 'Sun', task: 'Mid-program reflection', venue: 'Your home', note: 'Have you been noticed? By whom? Write it. You\'re in week 2.', tag: 'presence' },
  ]

  const week3Days: DayEntry[] = [
    { day: 15, dayOfWeek: 'Mon', task: 'First low-pressure exchange', venue: venues.morning[0], note: 'Ask someone a simple question. "Is this seat taken?" is enough.', tag: 'initiation' },
    { day: 16, dayOfWeek: 'Tue', task: 'Compliment practice', venue: venues.afternoon[0], note: 'Give one genuine, non-appearance-based compliment. Watch what happens.', tag: 'initiation' },
    { day: 17, dayOfWeek: 'Wed', task: 'Evening event attendance', venue: venues.evening[2], note: 'Introduce yourself to one stranger before you leave. That\'s it. Mission done.', tag: 'initiation' },
    { day: 18, dayOfWeek: 'Thu', task: 'Extend a conversation', venue: venues.morning[1], note: 'When someone speaks to you, don\'t end it quickly. Let it breathe.', tag: 'initiation' },
    { day: 19, dayOfWeek: 'Fri', task: 'Ask a follow-up question', venue: venues.evening[0], note: 'When in conversation, ask: "What do you love about that?" — then listen deeply.', tag: 'initiation' },
    { day: 20, dayOfWeek: 'Sat', task: 'Social activation day', venue: venues.evening[1], note: 'Two conversations minimum today. One can be with a woman — it opens rooms.', tag: 'initiation' },
    { day: 21, dayOfWeek: 'Sun', task: 'Write your energy review', venue: 'Your home', note: 'What did you feel? What surprised you? Track momentum, not outcomes.', tag: 'initiation' },
  ]

  const week4Days: DayEntry[] = [
    { day: 22, dayOfWeek: 'Mon', task: 'Invite a real exchange', venue: venues.morning[0], note: 'If you\'ve seen someone before, acknowledge it: "You\'re always here in the mornings." Smile.', tag: 'three' },
    { day: 23, dayOfWeek: 'Tue', task: 'Stay in a conversation longer', venue: venues.afternoon[1], note: 'When it feels like you should leave — stay 3 more minutes. That\'s where connection forms.', tag: 'three' },
    { day: 24, dayOfWeek: 'Wed', task: 'Attend a curated evening event', venue: venues.evening[0], note: 'Go specifically to meet people. Dress like you expect something good to happen.', tag: 'three' },
    { day: 25, dayOfWeek: 'Thu', task: 'The open-ended conversation', venue: venues.morning[2], note: 'No agenda. No rush. Just genuine curiosity. Let conversation go wherever it goes.', tag: 'three' },
    { day: 26, dayOfWeek: 'Fri', task: 'Two new environment visits', venue: `${venues.afternoon[2]} then ${venues.evening[1]}`, note: 'Stack two locations in one day. More fields = more chances.', tag: 'three' },
    { day: 27, dayOfWeek: 'Sat', task: 'Full immersion day', venue: venues.evening[2], note: 'Your biggest social activation of the month. Go with one friend or alone. Both work.', tag: 'three' },
    { day: 28, dayOfWeek: 'Sun', task: 'Day 28: The close', venue: 'Wherever the moment finds you', note: 'This week, say yes to any reasonable invitation. The plan worked. Let life in.', tag: 'three' },
  ]

  return [
    {
      week: 1,
      theme: 'Week 1',
      subtitle: 'Awareness',
      tagline: 'Observe and show up with no agenda.',
      color: '#8B3F5E',
      days: week1Days,
    },
    {
      week: 2,
      theme: 'Week 2',
      subtitle: 'Presence',
      tagline: 'Become a familiar face in the right rooms.',
      color: '#A8506E',
      days: week2Days,
    },
    {
      week: 3,
      theme: 'Week 3',
      subtitle: 'Initiation',
      tagline: 'Engage in real, low-pressure conversations.',
      color: '#C4637A',
      days: week3Days,
    },
    {
      week: 4,
      theme: 'Week 4',
      subtitle: 'The Three',
      tagline: 'Create openings for real, lasting connection.',
      color: '#D4789A',
      days: week4Days,
    },
  ]
}

// ─── Tag pill ─────────────────────────────────────────────────────────────────

const TAG_COLORS: Record<string, string> = {
  awareness: 'bg-[#1A0D15] text-[#8B5A70] border border-[#2A1520]',
  presence: 'bg-[#1C0E18] text-[#A06080] border border-[#2D1828]',
  initiation: 'bg-[#1E1020] text-[#B06A8A] border border-[#30182A]',
  three: 'bg-[#201224] text-[#C4637A] border border-[#3A1C30]',
}

const TAG_COLORS_LIGHT: Record<string, string> = {
  awareness: 'bg-[#FFF0F5] text-[#8B5A70] border border-[#F5D8E4]',
  presence: 'bg-[#FFF0F6] text-[#A0607E] border border-[#F5D0E2]',
  initiation: 'bg-[#FFF2F8] text-[#B0607A] border border-[#F5CCE2]',
  three: 'bg-[#FFF5FA] text-[#C4637A] border border-[#F5C8E0]',
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function ResultPage() {
  const router = useRouter()
  const { darkMode, toggleTheme } = useTheme()
  const [plan, setPlan] = useState<Week[] | null>(null)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [activeWeek, setActiveWeek] = useState(0)
  const [expandedDay, setExpandedDay] = useState<number | null>(null)

  useEffect(() => {
    const stored = sessionStorage.getItem('intake_answers')
    if (!stored) { router.replace('/intake'); return }
    const parsed = JSON.parse(stored)
    setAnswers(parsed)
    setPlan(generatePlan(parsed))
  }, [router])

  const theme = {
    bg: darkMode ? 'bg-[#0E080D]' : 'bg-[#FFF9FB]',
    textPrimary: darkMode ? 'text-[#F5E6EC]' : 'text-[#2D1622]',
    textSecondary: darkMode ? 'text-[#9A7A85]' : 'text-[#6E525F]',
    textMuted: darkMode ? 'text-[#3D2A32]' : 'text-[#A68A96]',
    border: darkMode ? 'border-[#1E1018]' : 'border-[#F0E2E7]',
    cardBg: darkMode ? 'bg-[#160D13]' : 'bg-white',
    cardBorder: darkMode ? 'border-[#1E1018]' : 'border-[#F0E2E7]',
    dayBg: darkMode ? 'bg-[#130A10]' : 'bg-[#FFF5F8]',
    dayBorder: darkMode ? 'border-[#1E1018]' : 'border-[#F0E2E7]',
    dayHover: darkMode ? 'hover:bg-[#1A0E15]' : 'hover:bg-[#FFF0F4]',
    tabInactive: darkMode ? 'text-[#5A3D48] hover:text-[#9A7A85]' : 'text-[#C4A0B0] hover:text-[#6E525F]',
    tabBg: darkMode ? 'bg-[#1A0F16]' : 'bg-[#FFF5F8]',
    venueBg: darkMode ? 'bg-[#0E080D]' : 'bg-[#FFF9FB]',
    venueBorder: darkMode ? 'border-[#2D1A25]' : 'border-[#E8D0D8]',
  }

  if (!plan) {
    return (
      <main className={`min-h-screen ${theme.bg} flex items-center justify-center`}>
        <div className="w-8 h-8 rounded-full border-2 border-[#C4637A] border-t-transparent animate-spin" />
      </main>
    )
  }

  const currentWeek = plan[activeWeek]

  return (
    <main className={`min-h-screen ${theme.bg} ${theme.textPrimary} flex flex-col overflow-x-hidden transition-colors duration-500`}>
      {/* Ambient glow */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className={`absolute top-[-20%] left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-[#C4637A] blur-[150px] transition-opacity duration-500 ${darkMode ? 'opacity-[0.07]' : 'opacity-[0.10]'}`} />
        <div className={`absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-[#8B3F5E] blur-[120px] transition-opacity duration-500 ${darkMode ? 'opacity-[0.07]' : 'opacity-[0.08]'}`} />
      </div>

      {/* Header */}
      <header className="relative z-10 pt-6 pb-4 flex justify-between items-center px-4 sm:px-6 max-w-[800px] w-full mx-auto gap-2">
        <button
          onClick={() => router.push('/')}
          className={`flex items-center gap-2 px-3 py-2 sm:px-5 sm:py-2.5 rounded-full border text-[12px] sm:text-[13px] tracking-[0.1em] uppercase font-semibold transition-all duration-200 hover:border-[#C4637A] hover:text-[#C4637A] active:scale-95 shrink-0 ${
            darkMode
              ? 'border-[#2D1A25] text-[#C4A0B0] bg-[#1A0F16] hover:bg-[#22111C]'
              : 'border-[#D4A0B0] text-[#6E525F] bg-[#FFF0F4] hover:bg-[#FFE6EE]'
          }`}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          Home
        </button>
        <span className="absolute left-1/2 -translate-x-1/2 hidden sm:block text-[11px] tracking-[0.3em] uppercase text-[#C4637A] font-light whitespace-nowrap pointer-events-none">
          Giordana Toccaceli
        </span>
        <ThemeSwitch darkMode={darkMode} onToggle={toggleTheme} />
      </header>

      <div className="relative z-10 flex-1 flex flex-col items-center px-6 pb-24">
        <div className="w-full max-w-[720px]">

          {/* Hero section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center pt-6 pb-10"
          >
            <p className="text-[11px] tracking-[0.25em] uppercase text-[#C4637A] mb-4">
              Your 30-Day Plan
            </p>
            <h1
              className="text-[38px] md:text-[52px] leading-tight mb-4"
              style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
            >
              Meet 3 Men in <span className="italic text-[#D4789A]">{answers.city || 'Your City'}</span>
            </h1>
            <p className={`text-[15px] ${theme.textSecondary} max-w-[420px] mx-auto`}>
              A progressive 4-week plan built around your schedule and lifestyle.
            </p>
          </motion.div>

          {/* Week selector tabs */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className={`flex rounded-2xl p-1.5 mb-8 ${theme.tabBg} border ${theme.cardBorder}`}
          >
            {plan.map((w, i) => (
              <button
                key={w.week}
                onClick={() => { setActiveWeek(i); setExpandedDay(null) }}
                className={`flex-1 py-2.5 rounded-xl text-[12px] tracking-[0.08em] font-medium transition-all duration-300 ${
                  activeWeek === i
                    ? 'bg-[#C4637A] text-white shadow-[0_2px_12px_rgba(196,99,122,0.3)]'
                    : theme.tabInactive
                }`}
              >
                <span className="hidden sm:inline">Week {w.week} · </span>
                <span className={activeWeek === i ? 'opacity-100' : 'opacity-70'}>{w.subtitle}</span>
              </button>
            ))}
          </motion.div>

          {/* Week header card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeWeek}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <div className={`rounded-2xl p-6 mb-6 border ${theme.cardBorder} ${theme.cardBg} relative overflow-hidden`}>
                <div
                  className="absolute inset-0 opacity-[0.04]"
                  style={{ background: `radial-gradient(circle at 80% 50%, ${currentWeek.color}, transparent 70%)` }}
                />
                <div className="relative">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-[11px] tracking-[0.2em] uppercase mb-1" style={{ color: currentWeek.color }}>
                        {currentWeek.theme}
                      </p>
                      <h2
                        className="text-[28px] leading-tight mb-2"
                        style={{ fontFamily: 'Georgia, serif' }}
                      >
                        {currentWeek.subtitle}
                      </h2>
                      <p className={`text-[14px] ${theme.textSecondary}`}>{currentWeek.tagline}</p>
                    </div>
                    <span className="text-[32px] opacity-20" style={{ color: currentWeek.color }}>✦</span>
                  </div>
                </div>
              </div>

              {/* Day entries */}
              <div className="flex flex-col gap-3">
                {currentWeek.days.map((day, idx) => {
                  const isExpanded = expandedDay === day.day
                  const tagClass = darkMode ? TAG_COLORS[day.tag] : TAG_COLORS_LIGHT[day.tag]

                  return (
                    <motion.div
                      key={day.day}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05, duration: 0.3 }}
                      className={`rounded-2xl border ${theme.dayBorder} ${theme.dayBg} ${theme.dayHover} transition-all duration-200 cursor-pointer overflow-hidden`}
                      onClick={() => setExpandedDay(isExpanded ? null : day.day)}
                    >
                      {/* Day row */}
                      <div className="flex items-center gap-4 px-5 py-4">
                        {/* Day number */}
                        <div className="flex flex-col items-center shrink-0 w-9">
                          <span className="text-[10px] tracking-widest uppercase" style={{ color: currentWeek.color }}>
                            {day.dayOfWeek}
                          </span>
                          <span
                            className="text-[20px] leading-none"
                            style={{ fontFamily: 'Georgia, serif', color: currentWeek.color }}
                          >
                            {day.day}
                          </span>
                        </div>

                        {/* Divider */}
                        <div className={`w-px h-8 ${darkMode ? 'bg-[#2D1A25]' : 'bg-[#E8D0D8]'} shrink-0`} />

                        {/* Task */}
                        <div className="flex-1 min-w-0">
                          <p className={`text-[14px] font-medium ${theme.textPrimary} leading-snug`}>
                            {day.task}
                          </p>
                          {!isExpanded && (
                            <p className={`text-[12px] ${theme.textSecondary} truncate mt-0.5`}>
                              {day.venue}
                            </p>
                          )}
                        </div>

                        {/* Tag */}
                        <span className={`hidden sm:inline-block text-[10px] tracking-[0.1em] uppercase px-2.5 py-1 rounded-full shrink-0 ${tagClass}`}>
                          {day.tag}
                        </span>

                        {/* Chevron */}
                        <motion.span
                          animate={{ rotate: isExpanded ? 180 : 0 }}
                          transition={{ duration: 0.2 }}
                          className={`text-[12px] ${theme.textMuted} shrink-0`}
                        >
                          ↓
                        </motion.span>
                      </div>

                      {/* Expanded content */}
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                          >
                            <div className={`px-5 pb-5 border-t ${theme.dayBorder} pt-4 flex flex-col gap-3`}>
                              {/* Venue */}
                              <div className={`flex items-start gap-3 p-3 rounded-xl ${theme.venueBg} border ${theme.venueBorder}`}>
                                <span className="text-[16px] mt-0.5">📍</span>
                                <div>
                                  <p className="text-[11px] tracking-[0.15em] uppercase mb-1" style={{ color: currentWeek.color }}>
                                    Location
                                  </p>
                                  <p className={`text-[13px] ${theme.textPrimary} leading-relaxed`}>{day.venue}</p>
                                </div>
                              </div>
                              {/* Note */}
                              <div className={`flex items-start gap-3 p-3 rounded-xl ${theme.venueBg} border ${theme.venueBorder}`}>
                                <span className="text-[16px] mt-0.5">✦</span>
                                <div>
                                  <p className="text-[11px] tracking-[0.15em] uppercase mb-1" style={{ color: currentWeek.color }}>
                                    Your direction
                                  </p>
                                  <p className={`text-[13px] ${theme.textSecondary} leading-relaxed italic`}>{day.note}</p>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  )
                })}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Disclaimer */}
          <div className={`mt-10 p-5 rounded-2xl border ${theme.cardBorder} ${theme.cardBg}`}>
            <p className="text-[11px] tracking-[0.15em] uppercase text-[#C4637A] mb-2">A note on safety & consistency</p>
            <p className={`text-[12px] ${theme.textSecondary} leading-relaxed`}>
              This plan is a strategy, not a guarantee. Every city is different and venues change — always
              verify locations before visiting. Trust your instincts about safety. The plan provides the
              direction; you provide the consistency. Results are yours alone to create.
            </p>
          </div>

          {/* Upsell */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="mt-8 p-7 rounded-2xl relative overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #1A0A14 0%, #0E080D 100%)', border: '1px solid #2D1A25' }}
          >
            <div className="absolute inset-0 opacity-10" style={{ background: 'radial-gradient(circle at 80% 50%, #C4637A, transparent 70%)' }} />
            <div className="relative">
              <p className="text-[11px] tracking-[0.2em] uppercase text-[#C4637A] mb-3">
                The next step
              </p>
              <h3
                className="text-[22px] text-[#F5E6EC] mb-3 leading-snug"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                You know where to go.<br />
                <span className="italic text-[#D4789A]">Now learn how to be.</span>
              </h3>
              <p className="text-[13px] text-[#9A7A85] mb-6 leading-relaxed max-w-[380px]">
                The plan gets you in the room. Giordana's feminine energy program teaches you what to
                do once you're there — so you attract without chasing.
              </p>
              <button className="px-8 py-3.5 bg-[#C4637A] text-white text-[12px] tracking-[0.15em] uppercase font-semibold rounded-full hover:bg-[#D4789A] transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-[0_0_30px_rgba(196,99,122,0.3)]">
                Learn About the Program →
              </button>
            </div>
          </motion.div>

          {/* Footer */}
          <div className="mt-10 text-center">
            <p className={`text-[11px] ${theme.textMuted} tracking-wide`}>
              © Giordana Toccaceli · All rights reserved
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
