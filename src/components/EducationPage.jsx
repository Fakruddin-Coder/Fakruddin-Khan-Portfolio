import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  BrainCircuit,
  Building2,
  Calendar,
  Code2,
  Cpu,
  Database,
  GitFork,
  GraduationCap,
  MapPin,
  Network,
  User,
  Wifi,
} from 'lucide-react'
import {
  CORE_CS_INTERESTS,
  DEGREE_PROGRESSION,
  EDUCATION_RECORDS,
  PROFILE,
} from '../data/portfolioData'
import MagneticButton from './MagneticButton'

const CS_ICONS = {
  GitFork,
  Database,
  Network,
  BrainCircuit,
  Cpu,
  BarChart3,
  Code2,
  Wifi,
}

const reveal = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
}

export default function EducationPage({
  onBackHome,
  onOpenSkills,
  onOpenWork,
}) {
  const [activeStepIdx, setActiveStepIdx] = useState(2) // Third Year default
  const btech = EDUCATION_RECORDS[0]
  const priorRecords = EDUCATION_RECORDS.slice(1)
  const activeStep = DEGREE_PROGRESSION[activeStepIdx]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="relative min-h-screen pt-28 sm:pt-32 pb-20 editorial-grain"
    >
      {/* Ambient Emerald Glows */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        <motion.div
          animate={{ scale: [1, 1.07, 1], opacity: [0.85, 1, 0.85] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-20 right-[-6%] h-[420px] w-[420px] rounded-full bg-emerald-400/14 dark:bg-emerald-500/14 blur-[120px]"
        />
        <div className="absolute top-[48%] left-[-8%] h-[340px] w-[340px] rounded-full bg-teal-300/12 dark:bg-emerald-700/12 blur-[110px]" />
      </div>

      {/* 1. Hero Header */}
      <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-14">
        <div className="mx-auto max-w-7xl">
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
              <GraduationCap className="h-3.5 w-3.5" />
              <span>Academic Journey</span>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-2xl"
            >
              <h1 className="font-editorial text-[clamp(3rem,6.4vw,4.9rem)] font-bold leading-[0.98] tracking-[-0.03em] text-[#0B1914] dark:text-[#F1F8F5]">
                My{' '}
                <span className="italic font-medium text-[#059669] dark:text-[#10B981] underline decoration-[#10B981]/60 decoration-[3px] underline-offset-[10px]">
                  Education
                </span>
              </h1>
              <p className="mt-5 text-[16.5px] sm:text-[18px] leading-relaxed text-[#435A52] dark:text-[#A9BCB4]">
                My academic journey in computer engineering, technology, and continuous learning.
              </p>
            </motion.div>

            {/* Floating Current Stage Card */}
            <motion.div
              initial={{ opacity: 0, x: 24, scale: 0.94 }}
              animate={{ opacity: 1, x: 0, scale: 1, y: [0, -5, 0] }}
              transition={{
                opacity: { duration: 0.65, delay: 0.1 },
                x: { duration: 0.65, delay: 0.1 },
                scale: { duration: 0.65, delay: 0.1 },
                y: { duration: 4.6, repeat: Infinity, ease: 'easeInOut', delay: 0.5 },
              }}
              className="self-start lg:self-center inline-flex items-center gap-4 rounded-[26px] border border-[#064E3B]/12 dark:border-emerald-400/22 bg-white/94 dark:bg-[#141C19]/94 px-6 py-5 shadow-[0_18px_42px_-20px_rgba(5,150,105,0.26)] backdrop-blur-xl"
            >
              <span className="flex h-13 w-13 items-center justify-center rounded-2xl bg-emerald-500/14 dark:bg-emerald-500/20 text-[#059669] dark:text-[#34D399]">
                <GraduationCap className="h-6 w-6" />
              </span>
              <div>
                <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#6A8078] dark:text-[#8DA59B]">
                  Current Stage
                </p>
                <p className="text-[19px] font-bold text-[#0B1914] dark:text-[#F1F8F5] leading-tight">
                  B.Tech Undergraduate
                </p>
                <p className="text-[12.5px] font-semibold text-[#059669] dark:text-[#34D399]">
                  CGPA: 9.26 • 2024–2028
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Primary College Card + Academic Snapshot Sidebar */}
      <section className="relative px-4 sm:px-6 lg:px-10 pb-20">
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Featured B.Tech Card */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="lg:col-span-8 relative overflow-hidden rounded-[30px] border border-[#064E3B]/10 dark:border-emerald-400/16 bg-gradient-to-br from-white via-[#F5FCF8] to-emerald-50/45 dark:from-[#141C19] dark:via-[#121A17] dark:to-[#0F1B16] p-7 sm:p-10 shadow-[0_20px_50px_-26px_rgba(6,78,59,0.22)]"
          >
            <div className="flex flex-col sm:flex-row sm:items-start gap-5 sm:gap-6">
              {/* SCOE Emblem */}
              <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-[#064E3B] to-[#059669] text-white shadow-[0_12px_26px_-8px_rgba(5,150,105,0.55)]">
                <span className="text-[13px] font-extrabold tracking-wide leading-none">
                  {btech.code}
                </span>
                <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-emerald-100">
                  EDU
                </span>
              </div>

              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/12 dark:bg-emerald-500/20 px-3 py-1 text-[11px] font-bold text-[#059669] dark:text-[#34D399]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                    {btech.status}
                  </span>
                  <span className="rounded-full border border-[#064E3B]/12 dark:border-emerald-400/18 bg-white dark:bg-[#0D1311] px-3 py-1 text-[11px] font-semibold text-[#435A52] dark:text-[#A9BCB4]">
                    {btech.badge}
                  </span>
                  <span className="rounded-full bg-[#064E3B] dark:bg-[#10B981] px-3 py-1 text-[11px] font-bold text-white dark:text-[#071510]">
                    {btech.score}
                  </span>
                </div>

                <h2 className="font-editorial text-[28px] sm:text-[36px] font-bold tracking-tight text-[#0B1914] dark:text-[#F1F8F5] leading-[1.08]">
                  Sanjivani College of Engineering
                </h2>
                <p className="mt-1.5 text-[15.5px] font-bold text-[#059669] dark:text-[#34D399]">
                  {btech.degree}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] font-medium text-[#435A52] dark:text-[#A9BCB4]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-[#059669] dark:text-[#10B981]" />
                    {btech.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-4 w-4 text-[#059669] dark:text-[#10B981]" />
                    Duration: {btech.period}
                  </span>
                </div>

                <p className="mt-3 inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#064E3B] dark:text-emerald-300">
                  <Award className="h-4 w-4 text-[#059669] dark:text-[#10B981]" />
                  <span>Academic Performance: {btech.score} (2024–2028)</span>
                </p>

                <p className="mt-4 text-[14.5px] leading-[1.72] text-[#435A52] dark:text-[#A9BCB4]">
                  {btech.summary}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <MagneticButton
                    onClick={onOpenSkills}
                    cursorLabel="Skills"
                    cursorVariant="button"
                    className="group inline-flex items-center gap-2 rounded-full border border-[#059669]/28 bg-emerald-500/10 dark:bg-emerald-500/16 hover:bg-[#059669] hover:text-white dark:hover:bg-[#10B981] dark:hover:text-[#071510] px-5 py-2.5 text-[13px] font-bold text-[#064E3B] dark:text-emerald-200 transition-colors"
                  >
                    <span>Explore Technical Skills</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </MagneticButton>

                  <MagneticButton
                    onClick={onOpenWork}
                    cursorLabel="Work"
                    cursorVariant="button"
                    className="group inline-flex items-center gap-2 rounded-full border border-[#064E3B]/14 dark:border-emerald-400/20 bg-white dark:bg-[#0D1311] hover:border-[#059669] px-5 py-2.5 text-[13px] font-bold text-[#0B1914] dark:text-[#ECFDF5] transition-colors"
                  >
                    <span>View My Projects</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </MagneticButton>
                </div>
              </div>
            </div>
          </motion.article>

          {/* Right: Academic Snapshot + Prior Records (MHT-CET, HSC, SSC) */}
          <motion.aside
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16 }}
            className="lg:col-span-4 rounded-[30px] border border-[#064E3B]/10 dark:border-emerald-400/16 bg-white dark:bg-[#141C19] p-7 shadow-[0_20px_50px_-26px_rgba(6,78,59,0.2)] flex flex-col justify-between gap-6"
          >
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#059669] dark:text-[#10B981] mb-5">
                Academic Snapshot
              </p>

              <div className="space-y-4">
                {[
                  { icon: User, label: 'Student', value: `${PROFILE.firstName} ${PROFILE.lastName}` },
                  { icon: GraduationCap, label: 'Degree & Branch', value: 'B.Tech — Computer Engineering' },
                  { icon: Building2, label: 'Institution', value: 'Sanjivani College of Engineering, Kopargaon' },
                  { icon: BookOpen, label: 'Current CGPA', value: '9.26 (2024–2028)' },
                ].map((row) => {
                  const Icon = row.icon
                  return (
                    <div key={row.label} className="flex items-start gap-3">
                      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#059669] dark:text-[#34D399]" />
                      <div>
                        <p className="text-[11.5px] font-medium text-[#6A8078] dark:text-[#8DA59B]">
                          {row.label}
                        </p>
                        <p className="text-[13.5px] font-bold text-[#0B1914] dark:text-[#F1F8F5] leading-snug">
                          {row.value}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Prior Academic & Entrance Records */}
            <div className="border-t border-[#064E3B]/10 dark:border-emerald-400/14 pt-5">
              <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#059669] dark:text-[#10B981] mb-3">
                Entrance &amp; Prior Academic Records
              </p>
              <div className="space-y-2.5">
                {priorRecords.map((rec) => (
                  <div
                    key={rec.id}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-[#064E3B]/8 dark:border-emerald-400/14 bg-[#F4F9F6] dark:bg-[#0D1311] px-3.5 py-2.5"
                  >
                    <div className="min-w-0">
                      <p className="text-[12.5px] font-bold text-[#0B1914] dark:text-[#F1F8F5] truncate">
                        {rec.degree}
                      </p>
                      <p className="text-[11px] text-[#5D756D] dark:text-[#96AEA5] truncate">
                        {rec.institution}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full bg-emerald-500/14 dark:bg-emerald-500/20 px-2.5 py-1 text-[11.5px] font-extrabold text-[#064E3B] dark:text-emerald-200 whitespace-nowrap">
                      {rec.score}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.aside>
        </div>
      </section>

      {/* 3. Interactive Degree Progression Timeline */}
      <section className="relative px-4 sm:px-6 lg:px-10 py-18 sm:py-22 bg-white/65 dark:bg-[#101815]/70 border-y border-[#064E3B]/8 dark:border-emerald-400/10">
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Summary */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#059669]/22 bg-emerald-500/10 dark:bg-emerald-500/15 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.15em] text-[#059669] dark:text-[#34D399] mb-3">
              Degree Progression
            </span>
            <h2 className="font-editorial text-[clamp(2.2rem,4.4vw,3.4rem)] font-semibold tracking-tight text-[#0B1914] dark:text-[#F1F8F5]">
              Academic{' '}
              <span className="italic font-medium text-[#059669] dark:text-[#10B981]">
                Journey
              </span>
            </h2>
            <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#435A52] dark:text-[#A9BCB4]">
              Progression through my B.Tech Computer Engineering degree. Select any milestone to inspect the focus for that stage.
            </p>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24 }}
                className="mt-7 rounded-[24px] border border-[#059669]/22 bg-white dark:bg-[#141C19] p-6 shadow-[0_14px_34px_-20px_rgba(6,78,59,0.22)]"
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#059669] dark:text-[#10B981]">
                  {activeStep.stage}
                </p>
                <h3 className="text-[18px] font-bold text-[#0B1914] dark:text-[#F1F8F5] mt-1">
                  {activeStep.focus}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#435A52] dark:text-[#A9BCB4]">
                  {activeStep.detail}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Vertical Interactive Timeline */}
          <div className="lg:col-span-7 relative pl-7 space-y-5 before:absolute before:left-[9px] before:top-4 before:bottom-4 before:w-[2px] before:bg-[#059669]/22 dark:before:bg-emerald-400/20">
            {DEGREE_PROGRESSION.map((step, idx) => {
              const isActive = idx === activeStepIdx
              return (
                <motion.button
                  key={step.id}
                  type="button"
                  onClick={() => setActiveStepIdx(idx)}
                  whileHover={{ x: 4 }}
                  data-cursor="button"
                  data-cursor-label=""
                  className={`relative block w-full text-left rounded-[24px] border p-6 transition-all duration-300 ${
                    isActive
                      ? 'border-[#059669] bg-white dark:bg-[#141C19] shadow-[0_20px_44px_-20px_rgba(5,150,105,0.32)]'
                      : 'border-[#064E3B]/10 dark:border-emerald-400/14 bg-white/85 dark:bg-[#141C19]/80 hover:border-[#059669]/40'
                  }`}
                >
                  {/* Timeline Dot */}
                  <span
                    className={`absolute -left-[25px] top-7 h-4 w-4 rounded-full border-2 transition-all ${
                      isActive
                        ? 'border-[#059669] bg-[#10B981] scale-115 shadow-[0_0_12px_rgba(16,185,129,0.7)]'
                        : 'border-[#059669]/45 bg-[#064E3B] dark:bg-[#141C19]'
                    }`}
                  />

                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <h3 className="text-[18px] font-bold tracking-tight text-[#0B1914] dark:text-[#F1F8F5]">
                      {step.title}
                    </h3>
                    <span
                      className={`rounded-full px-3 py-1 text-[10.5px] font-bold whitespace-nowrap ${
                        isActive
                          ? 'bg-emerald-500/14 dark:bg-emerald-500/20 text-[#059669] dark:text-[#34D399]'
                          : 'bg-[#F4F9F6] dark:bg-[#0D1311] text-[#526B62] dark:text-[#96AEA5]'
                      }`}
                    >
                      {step.status}
                    </span>
                  </div>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#435A52] dark:text-[#A9BCB4]">
                    {step.short}
                  </p>
                </motion.button>
              )
            })}
          </div>
        </div>
      </section>

      {/* 4. Areas of Interest (Core CS Domains) */}
      <section className="relative px-4 sm:px-6 lg:px-10 py-18 sm:py-22">
        <div className="mx-auto max-w-7xl">
          <motion.div
            {...reveal}
            className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10"
          >
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#059669]/22 bg-emerald-500/10 dark:bg-emerald-500/15 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.15em] text-[#059669] dark:text-[#34D399] mb-3">
                Core CS Domains
              </span>
              <h2 className="font-editorial text-[clamp(2rem,4.2vw,3.3rem)] font-semibold tracking-tight text-[#0B1914] dark:text-[#F1F8F5]">
                Areas of{' '}
                <span className="italic font-medium text-[#059669] dark:text-[#10B981]">
                  Interest
                </span>
              </h2>
            </div>
            <p className="max-w-xs text-[14px] text-[#435A52] dark:text-[#A9BCB4]">
              Academic and technical subjects I actively explore alongside my degree.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CORE_CS_INTERESTS.map((area, idx) => {
              const Icon = CS_ICONS[area.iconName] || Code2
              return (
                <motion.div
                  key={area.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: (idx % 4) * 0.05 }}
                  whileHover={{ y: -4 }}
                  className="group flex items-center gap-3.5 rounded-[20px] border border-[#064E3B]/10 dark:border-emerald-400/14 bg-white dark:bg-[#141C19] p-5 shadow-[0_10px_26px_-18px_rgba(6,78,59,0.2)] transition-all hover:border-[#059669]/45"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/12 dark:bg-emerald-500/18 text-[#059669] dark:text-[#34D399] transition-colors group-hover:bg-[#059669] group-hover:text-white dark:group-hover:bg-[#10B981] dark:group-hover:text-[#071510]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <p className="text-[14px] font-bold text-[#0B1914] dark:text-[#F1F8F5] leading-snug">
                    {area.title}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 5. Bottom Compact Banner */}
      <section className="relative px-4 sm:px-6 lg:px-10 pt-2">
        <motion.div
          {...reveal}
          className="mx-auto max-w-7xl flex flex-col md:flex-row md:items-center justify-between gap-6 rounded-[28px] border border-[#064E3B]/12 dark:border-emerald-400/20 bg-white dark:bg-[#141C19] px-7 py-7 sm:px-10 shadow-[0_18px_46px_-24px_rgba(6,78,59,0.2)]"
        >
          <div>
            <h3 className="text-[20px] sm:text-[22px] font-bold tracking-tight text-[#0B1914] dark:text-[#F1F8F5]">
              Independent Technical Stack &amp; Projects
            </h3>
            <p className="mt-1 text-[14px] text-[#435A52] dark:text-[#A9BCB4]">
              Explore practical tools, full-stack builds, IoT systems, and AI/ML projects alongside my academic coursework.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <MagneticButton
              onClick={onOpenSkills}
              cursorLabel="Skills"
              cursorVariant="button"
              className="group inline-flex items-center gap-2 rounded-full border border-[#059669]/28 bg-emerald-500/10 dark:bg-emerald-500/16 hover:bg-[#059669] hover:text-white dark:hover:bg-[#10B981] dark:hover:text-[#071510] px-5 py-2.5 text-[13.5px] font-bold text-[#064E3B] dark:text-emerald-200 transition-colors"
            >
              <span>Technical Skills</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </MagneticButton>
            <MagneticButton
              onClick={onOpenWork}
              cursorLabel="Projects"
              cursorVariant="button"
              className="inline-flex items-center gap-2 rounded-full bg-[#059669] hover:bg-[#047857] dark:bg-[#10B981] dark:hover:bg-[#34D399] px-5 py-2.5 text-[13.5px] font-bold text-white dark:text-[#071510] transition-colors"
            >
              <span>My Projects</span>
            </MagneticButton>
          </div>
        </motion.div>
      </section>
    </motion.div>
  )
}
