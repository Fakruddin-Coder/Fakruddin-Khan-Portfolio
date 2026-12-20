import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  BrainCircuit,
  Building2,
  Code2,
  Compass,
  Cpu,
  GraduationCap,
  Layers,
  MapPin,
  Puzzle,
  Radio,
  Rocket,
  Sparkles,
  Terminal,
  Trophy,
  User,
} from 'lucide-react'
import {
  ABOUT_OUTSIDE_INTERESTS,
  ABOUT_PAGE_INTERESTS,
  ABOUT_PAGE_VALUES,
  ABOUT_PROCESS_STEPS,
  ABOUT_TIMELINE,
  PROFILE,
} from '../data/portfolioData'
import MagneticButton from './MagneticButton'

const VALUE_ICONS = { Compass, Puzzle, Cpu, Rocket }
const INTEREST_ICONS = { Code2, BrainCircuit, Radio, Terminal }
const OUTSIDE_ICONS = { Trophy, Compass, BookOpen, Layers }

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
}

export default function AboutPage({ onBackHome, onOpenWork, onOpenSkills, onNavigateSection }) {
  const [activeStep, setActiveStep] = useState(3)
  const currentStep = ABOUT_PROCESS_STEPS[activeStep]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="relative min-h-screen pt-28 sm:pt-32 pb-20 editorial-grain"
    >
      {/* Subtle Ambient Emerald Background Glows */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-24 right-[-6%] h-[420px] w-[420px] rounded-full bg-emerald-400/14 dark:bg-emerald-500/14 blur-[120px]" />
        <div className="absolute top-[42%] left-[-8%] h-[360px] w-[360px] rounded-full bg-teal-300/12 dark:bg-emerald-700/12 blur-[110px]" />
      </div>

      {/* 1. About Hero & Bio Split */}
      <section className="relative px-4 sm:px-6 lg:px-10 pb-20 sm:pb-24">
        <div className="mx-auto max-w-7xl">
          {/* Back button + Eyebrow */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <button
              type="button"
              onClick={onBackHome}
              data-cursor="button"
              data-cursor-label="Home"
              className="group inline-flex items-center gap-2 rounded-full border border-[#064E3B]/14 dark:border-emerald-400/20 bg-white/85 dark:bg-[#141C19]/85 px-4 py-2 text-[13px] font-semibold text-[#064E3B] dark:text-emerald-200 shadow-sm backdrop-blur-md hover:border-[#059669] hover:text-[#059669] dark:hover:text-[#34D399] transition-colors"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
              <span>Back to Home</span>
            </button>

            <div className="inline-flex items-center gap-2 rounded-full border border-[#059669]/22 bg-emerald-500/10 dark:bg-emerald-500/15 px-3.5 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#064E3B] dark:text-emerald-300">
              <User className="h-3.5 w-3.5" />
              <span>About {PROFILE.firstName} {PROFILE.lastName}</span>
            </div>
          </div>

          {/* Editorial Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl mb-12"
          >
            <h1 className="font-editorial text-[clamp(3rem,6.5vw,5rem)] font-bold leading-[0.98] tracking-[-0.03em] text-[#0B1914] dark:text-[#F1F8F5]">
              About{' '}
              <span className="italic font-medium text-[#059669] dark:text-[#10B981] underline decoration-[#10B981]/60 decoration-[3px] underline-offset-[10px]">
                Me
              </span>
            </h1>
            <p className="mt-5 text-[16.5px] sm:text-[18px] leading-relaxed text-[#435A52] dark:text-[#A9BCB4]">
              {PROFILE.firstName} {PROFILE.lastName} — B.Tech Computer Engineering Student at{' '}
              <span className="font-semibold text-[#064E3B] dark:text-emerald-300">
                {PROFILE.college}, Kopargaon
              </span>{' '}
              | Software Developer, Full-Stack &amp; IoT Builder.
            </p>
          </motion.div>

          {/* 3-Column Bio + Portrait + Quick Info Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-8">
            {/* Left Bio Story */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 space-y-4"
            >
              <h2 className="font-editorial text-[30px] sm:text-[34px] font-semibold tracking-tight text-[#0B1914] dark:text-[#F1F8F5]">
                Hello, I&apos;m {PROFILE.firstName}.
              </h2>
              <p className="text-[15px] leading-[1.75] text-[#435A52] dark:text-[#A9BCB4]">
                I&apos;m <strong className="font-semibold text-[#0B1914] dark:text-white">{PROFILE.firstName} {PROFILE.lastName}</strong>, a B.Tech Computer Engineering student at {PROFILE.college} ({PROFILE.university}), focused on full-stack web development, backend database engineering, IoT hardware systems, and practical AI/ML solutions.
              </p>
              <p className="text-[15px] leading-[1.75] text-[#435A52] dark:text-[#A9BCB4]">
                Alongside coursework in Data Structures &amp; Algorithms, DBMS, OOP, and Computer Networks, I build hands-on systems using Python (Flask, FastAPI), JavaScript, MySQL triggers and stored procedures, MongoDB, Supabase, Arduino Uno R3, ESP32, and Leaflet.js.
              </p>
              <p className="text-[15px] leading-[1.75] text-[#435A52] dark:text-[#A9BCB4]">
                I enjoy turning complex real-world problems into clean, dependable tools — from quantum-enhanced EV grid optimizers like <span className="font-semibold text-[#064E3B] dark:text-emerald-300">QuantumGrid AI</span> to smart microcontroller water-quality systems like <span className="font-semibold text-[#064E3B] dark:text-emerald-300">AquaNova</span> and conflict-free booking engines like <span className="font-semibold text-[#064E3B] dark:text-emerald-300">TurfBook</span>.
              </p>
            </motion.div>

            {/* Center Portrait in Glowing Emerald Orb */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-4 flex justify-center py-4 lg:py-0"
            >
              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
                className="relative flex items-center justify-center will-change-transform"
              >
                <div
                  aria-hidden="true"
                  className="absolute -inset-6 rounded-full bg-gradient-to-tr from-[#059669]/32 via-[#10B981]/24 to-emerald-200/18 blur-[45px] animate-orb-pulse"
                />
                {/* Orbit dashed ring */}
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 48, ease: 'linear', repeat: Infinity }}
                  className="absolute -inset-4 rounded-full border border-dashed border-[#059669]/35 dark:border-emerald-400/30 pointer-events-none"
                />
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                  className="relative h-[265px] w-[265px] sm:h-[300px] sm:w-[300px] rounded-full p-2.5 bg-gradient-to-br from-[#10B981] via-[#059669] to-[#064E3B] shadow-[0_26px_58px_-18px_rgba(5,150,105,0.45)]"
                >
                  <div className="h-full w-full overflow-hidden rounded-full bg-[#064E3B] ring-2 ring-white/45 dark:ring-emerald-200/25">
                    <img
                      src="/images/about-portrait.jpg"
                      alt={`${PROFILE.firstName} ${PROFILE.lastName}`}
                      className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                </motion.div>
                <motion.span
                  animate={{ y: [0, -6, 0], rotate: [-4, 4, -4] }}
                  transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -top-2 -left-2 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#064E3B] dark:bg-[#10B981] text-white dark:text-[#071510] shadow-lg"
                >
                  <Code2 className="h-5 w-5" />
                </motion.span>
                <motion.div
                  animate={{ y: [0, 6, 0] }}
                  transition={{ duration: 4.8, delay: 0.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -bottom-2 -right-2 flex items-center gap-2 rounded-full border border-[#064E3B]/12 dark:border-emerald-400/24 bg-white/94 dark:bg-[#141C19]/94 px-3.5 py-1.5 shadow-[0_12px_28px_-10px_rgba(6,78,59,0.25)] backdrop-blur-xl"
                >
                  <span className="h-2 w-2 rounded-full bg-[#10B981] shadow-[0_0_8px_#10B981]" />
                  <span className="text-[11px] font-bold text-[#0B1914] dark:text-[#ECFDF5] whitespace-nowrap">
                    Open to Internships
                  </span>
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Right Stacked Quick Fact Cards */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-3 space-y-3.5"
            >
              {[
                { icon: GraduationCap, label: 'Education', value: PROFILE.degree },
                { icon: Building2, label: 'College', value: `${PROFILE.college} (${PROFILE.university})` },
                { icon: MapPin, label: 'Location', value: PROFILE.location },
                { icon: Sparkles, label: 'Focus', value: 'Full-Stack • IoT • AI / ML' },
              ].map((fact, idx) => {
                const Icon = fact.icon
                return (
                  <motion.div
                    key={fact.label}
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.45, delay: 0.25 + idx * 0.08 }}
                    whileHover={{ x: 4, scale: 1.01 }}
                    className="flex items-center gap-3.5 rounded-[20px] border border-[#064E3B]/10 dark:border-emerald-400/15 bg-white/90 dark:bg-[#141C19]/90 p-4 shadow-[0_10px_26px_-18px_rgba(6,78,59,0.2)] backdrop-blur-md transition-colors hover:border-[#059669]/40"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/12 dark:bg-emerald-500/18 text-[#059669] dark:text-[#34D399]">
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#6A8078] dark:text-[#8DA59B]">
                        {fact.label}
                      </p>
                      <p className="text-[13.5px] font-bold text-[#0B1914] dark:text-[#F1F8F5] leading-snug">
                        {fact.value}
                      </p>
                    </div>
                  </motion.div>
                )
              })}
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Mindset & Values ("More Than Just Code") */}
      <section className="relative px-4 sm:px-6 lg:px-10 py-18 sm:py-24 bg-white/65 dark:bg-[#101815]/70 border-y border-[#064E3B]/8 dark:border-emerald-400/10">
        <div className="mx-auto max-w-7xl">
          <motion.div {...reveal} className="mb-10 sm:mb-12">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#059669]/22 bg-emerald-500/10 dark:bg-emerald-500/15 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.15em] text-[#059669] dark:text-[#34D399] mb-3">
              Mindset &amp; Values
            </span>
            <h2 className="font-editorial text-[clamp(2.2rem,4.4vw,3.5rem)] font-semibold tracking-tight text-[#0B1914] dark:text-[#F1F8F5]">
              More Than Just{' '}
              <span className="italic font-medium text-[#059669] dark:text-[#10B981]">
                Code
              </span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ABOUT_PAGE_VALUES.map((item, idx) => {
              const Icon = VALUE_ICONS[item.iconName] || Compass
              return (
                <motion.article
                  key={item.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.06 }}
                  whileHover={{ y: -5 }}
                  className="rounded-[24px] border border-[#064E3B]/10 dark:border-emerald-400/15 bg-white dark:bg-[#141C19] p-6 sm:p-7 shadow-[0_12px_30px_-20px_rgba(6,78,59,0.2)] transition-all hover:border-[#059669]/45"
                >
                  <span className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500/12 dark:bg-emerald-500/18 text-[#059669] dark:text-[#34D399]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="text-[18px] font-bold tracking-tight text-[#0B1914] dark:text-[#F1F8F5]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#435A52] dark:text-[#A9BCB4]">
                    {item.description}
                  </p>
                </motion.article>
              )
            })}
          </div>
        </div>
      </section>

      {/* 3. Core Interests ("What Excites Me") */}
      <section className="relative px-4 sm:px-6 lg:px-10 py-18 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <motion.div
            {...reveal}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12"
          >
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#059669]/22 bg-emerald-500/10 dark:bg-emerald-500/15 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.15em] text-[#059669] dark:text-[#34D399] mb-3">
                Core Interests
              </span>
              <h2 className="font-editorial text-[clamp(2.2rem,4.4vw,3.5rem)] font-semibold tracking-tight text-[#0B1914] dark:text-[#F1F8F5]">
                What Excites{' '}
                <span className="italic font-medium text-[#059669] dark:text-[#10B981]">
                  Me
                </span>
              </h2>
            </div>
            <p className="max-w-sm text-[14.5px] leading-relaxed text-[#435A52] dark:text-[#A9BCB4]">
              Four complementary pillars guiding my coursework, hands-on projects, and technical curiosity.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {ABOUT_PAGE_INTERESTS.map((pillar, idx) => {
              const Icon = INTEREST_ICONS[pillar.iconName] || Code2
              return (
                <motion.article
                  key={pillar.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.06 }}
                  whileHover={{ y: -4 }}
                  className="group rounded-[26px] border border-[#064E3B]/10 dark:border-emerald-400/15 bg-white dark:bg-[#141C19] p-7 sm:p-8 shadow-[0_14px_34px_-22px_rgba(6,78,59,0.22)] transition-all hover:border-[#059669]/45"
                >
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#059669] dark:text-[#10B981]">
                        {pillar.eyebrow}
                      </p>
                      <h3 className="font-editorial text-[26px] sm:text-[28px] font-semibold tracking-tight text-[#0B1914] dark:text-[#F1F8F5] mt-1">
                        {pillar.title}
                      </h3>
                    </div>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/12 dark:bg-emerald-500/18 text-[#059669] dark:text-[#34D399] transition-colors group-hover:bg-[#059669] group-hover:text-white dark:group-hover:bg-[#10B981] dark:group-hover:text-[#071510]">
                      <Icon className="h-5 w-5" />
                    </span>
                  </div>

                  <p className="text-[14.5px] leading-relaxed text-[#435A52] dark:text-[#A9BCB4] mb-5">
                    {pillar.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {pillar.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#059669]/18 bg-emerald-50/80 dark:bg-emerald-950/60 px-3 py-1 text-[11.5px] font-semibold text-[#064E3B] dark:text-emerald-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.article>
              )
            })}
          </div>
        </div>
      </section>

      {/* 4. Interactive Engineering Process ("How I Approach Technology") */}
      <section className="relative px-4 sm:px-6 lg:px-10 py-18 sm:py-24 bg-white/65 dark:bg-[#101815]/70 border-y border-[#064E3B]/8 dark:border-emerald-400/10">
        <div className="mx-auto max-w-7xl">
          <motion.div {...reveal} className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#059669]/22 bg-emerald-500/10 dark:bg-emerald-500/15 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.15em] text-[#059669] dark:text-[#34D399] mb-3">
              Engineering Process
            </span>
            <h2 className="font-editorial text-[clamp(2.2rem,4.4vw,3.5rem)] font-semibold tracking-tight text-[#0B1914] dark:text-[#F1F8F5]">
              How I Approach{' '}
              <span className="italic font-medium text-[#059669] dark:text-[#10B981]">
                Technology
              </span>
            </h2>
            <p className="mt-2.5 text-[14.5px] text-[#435A52] dark:text-[#A9BCB4]">
              Click any phase to inspect how I move from problem discovery to reliable execution.
            </p>
          </motion.div>

          <div className="relative">
            {/* Connecting horizontal line (desktop) */}
            <div
              aria-hidden="true"
              className="pointer-events-none hidden lg:block absolute top-[46px] inset-x-10 h-[2px] bg-[#059669]/20 dark:bg-emerald-400/20"
            />

            <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {ABOUT_PROCESS_STEPS.map((step, idx) => {
                const isActive = idx === activeStep
                return (
                  <button
                    key={step.number}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    data-cursor="button"
                    data-cursor-label={step.title}
                    className={`relative text-left rounded-[24px] border p-6 transition-all duration-300 ${
                      isActive
                        ? 'border-[#059669] bg-white dark:bg-[#141C19] shadow-[0_20px_44px_-18px_rgba(5,150,105,0.35)] -translate-y-1'
                        : 'border-[#064E3B]/10 dark:border-emerald-400/14 bg-white/85 dark:bg-[#141C19]/80 hover:border-[#059669]/40'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-full font-mono text-[13px] font-bold transition-colors ${
                          isActive
                            ? 'bg-[#064E3B] dark:bg-[#10B981] text-white dark:text-[#071510]'
                            : 'border border-[#064E3B]/14 dark:border-emerald-400/20 bg-[#F4F9F6] dark:bg-[#0D1311] text-[#064E3B] dark:text-emerald-200'
                        }`}
                      >
                        {step.number}
                      </span>
                      <span className="rounded-full bg-emerald-500/10 dark:bg-emerald-500/16 px-2.5 py-1 text-[10.5px] font-bold text-[#059669] dark:text-[#34D399]">
                        {step.badge}
                      </span>
                    </div>

                    <h3 className="text-[19px] font-bold tracking-tight text-[#0B1914] dark:text-[#F1F8F5]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#435A52] dark:text-[#A9BCB4]">
                      {step.short}
                    </p>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Selected Step Detail Banner */}
          <div className="mt-7 flex justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep.number}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="w-full max-w-3xl rounded-2xl border border-[#059669]/22 bg-white dark:bg-[#141C19] px-6 py-4 text-center shadow-[0_12px_30px_-18px_rgba(6,78,59,0.2)]"
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#059669] dark:text-[#10B981]">
                  STEP {currentStep.number} — {currentStep.title.toUpperCase()}
                </p>
                <p className="mt-1.5 text-[14.5px] text-[#3B524A] dark:text-[#C5DAD1]">
                  {currentStep.detail}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 5. Journey Timeline & Outside the Editor */}
      <section className="relative px-4 sm:px-6 lg:px-10 py-18 sm:py-24">
        <div className="mx-auto max-w-7xl space-y-16">
          {/* Timeline */}
          <motion.div {...reveal}>
            <div className="mb-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#059669]/22 bg-emerald-500/10 dark:bg-emerald-500/15 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.15em] text-[#059669] dark:text-[#34D399] mb-3">
                The Journey
              </span>
              <h2 className="font-editorial text-[clamp(2rem,4vw,3.1rem)] font-semibold tracking-tight text-[#0B1914] dark:text-[#F1F8F5]">
                Key Milestones
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {ABOUT_TIMELINE.map((item) => (
                <div
                  key={item.title}
                  className="rounded-[24px] border border-[#064E3B]/10 dark:border-emerald-400/15 bg-white dark:bg-[#141C19] p-6 shadow-[0_10px_28px_-18px_rgba(6,78,59,0.18)]"
                >
                  <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#059669] dark:text-[#10B981]">
                    {item.period}
                  </p>
                  <h3 className="text-[18px] font-bold text-[#0B1914] dark:text-[#F1F8F5] mt-1">
                    {item.title}
                  </h3>
                  <p className="text-[12.5px] font-semibold text-[#566E65] dark:text-[#8DA59B] mt-0.5">
                    {item.org}
                  </p>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#435A52] dark:text-[#A9BCB4]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Outside the Editor */}
          <motion.div {...reveal}>
            <div className="mb-7">
              <h2 className="font-editorial text-[clamp(2rem,4vw,3rem)] font-semibold tracking-tight text-[#0B1914] dark:text-[#F1F8F5]">
                Outside the{' '}
                <span className="italic font-medium text-[#059669] dark:text-[#10B981]">
                  Editor
                </span>
              </h2>
              <p className="mt-1.5 text-[14.5px] text-[#435A52] dark:text-[#A9BCB4]">
                Things that keep curiosity sharp beyond technical coursework.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {ABOUT_OUTSIDE_INTERESTS.map((item) => {
                const Icon = OUTSIDE_ICONS[item.iconName] || Compass
                return (
                  <div
                    key={item.title}
                    className="flex items-center gap-3.5 rounded-[20px] border border-[#064E3B]/10 dark:border-emerald-400/15 bg-white dark:bg-[#141C19] p-4 shadow-[0_10px_24px_-18px_rgba(6,78,59,0.2)] transition-all hover:border-[#059669]/40"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/12 dark:bg-emerald-500/18 text-[#059669] dark:text-[#34D399]">
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <p className="text-[14.5px] font-bold text-[#0B1914] dark:text-[#F1F8F5]">
                        {item.title}
                      </p>
                      <p className="text-[12px] text-[#526B62] dark:text-[#96AEA5] leading-snug">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* 6. Bottom CTA Card ("Always Learning. Always Building.") */}
      <section className="relative px-4 sm:px-6 lg:px-10 pt-4">
        <motion.div
          {...reveal}
          className="mx-auto max-w-5xl rounded-[34px] border border-[#064E3B]/12 dark:border-emerald-400/20 bg-white dark:bg-[#141C19] p-8 sm:p-14 text-center shadow-[0_24px_60px_-26px_rgba(6,78,59,0.24)]"
        >
          <span className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/12 dark:bg-emerald-500/18 text-[#059669] dark:text-[#34D399]">
            <Code2 className="h-6 w-6" />
          </span>

          <h2 className="font-editorial text-[clamp(2rem,4.5vw,3.3rem)] font-bold tracking-tight text-[#0B1914] dark:text-[#F1F8F5]">
            Always Learning.{' '}
            <span className="italic font-medium text-[#059669] dark:text-[#10B981]">
              Always Building.
            </span>
          </h2>
          <p className="mt-3 max-w-xl mx-auto text-[15px] leading-relaxed text-[#435A52] dark:text-[#A9BCB4]">
            Every project, experiment, and learning milestone is another step toward becoming a stronger engineer.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <MagneticButton
              onClick={() => (onOpenWork ? onOpenWork() : onNavigateSection('work'))}
              cursorLabel="Projects"
              cursorVariant="button"
              className="group inline-flex items-center gap-2 rounded-full bg-[#059669] hover:bg-[#047857] dark:bg-[#10B981] dark:hover:bg-[#34D399] px-7 py-3.5 text-[14.5px] font-bold text-white dark:text-[#071510] shadow-[0_14px_30px_-10px_rgba(5,150,105,0.65)] transition-colors"
            >
              <span>Explore My Projects</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </MagneticButton>

            <MagneticButton
              onClick={() => (onOpenSkills ? onOpenSkills() : onNavigateSection('skills'))}
              cursorLabel="Skills"
              cursorVariant="button"
              className="inline-flex items-center gap-2 rounded-full border border-[#064E3B]/20 dark:border-emerald-400/28 bg-[#F4F9F6] dark:bg-[#0D1311] hover:border-[#059669] px-6 py-3.5 text-[14.5px] font-bold text-[#064E3B] dark:text-emerald-200 transition-colors"
            >
              <span>View Technical Skills</span>
            </MagneticButton>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[12.5px] font-semibold text-[#566E65] dark:text-[#8DA59B]">
            <button
              type="button"
              onClick={() => onNavigateSection('contact')}
              className="hover:text-[#059669] dark:hover:text-[#10B981] transition-colors"
            >
              Contact {PROFILE.firstName} {PROFILE.lastName}
            </button>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#059669] dark:hover:text-[#10B981] transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#059669] dark:hover:text-[#10B981] transition-colors"
            >
              GitHub ({PROFILE.githubHandle})
            </a>
          </div>
        </motion.div>
      </section>
    </motion.div>
  )
}
