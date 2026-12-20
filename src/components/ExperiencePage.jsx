import { motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Briefcase,
  Compass,
  Layers,
  ListChecks,
  MessageSquare,
  Puzzle,
  RefreshCw,
  Sparkles,
  TrendingUp,
  Users,
} from 'lucide-react'
import {
  ALL_SELECTED_WORK,
  EXPERIENCE_GROWTH_HABITS,
  EXPERIENCE_PROJECT_HIGHLIGHTS,
  EXPERIENCE_TIMELINE_MILESTONES,
  PROFILE,
  PROJECTS,
} from '../data/portfolioData'
import MagneticButton from './MagneticButton'

const HABIT_ICONS = {
  Puzzle,
  BookOpen,
  Users,
  MessageSquare,
  RefreshCw,
  TrendingUp,
}

const reveal = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.14 },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
}

export default function ExperiencePage({
  onBackHome,
  onOpenWork,
  onOpenSkills,
  onOpenAbout,
  onOpenEducation,
  onOpenAchievements,
  onNavigateSection,
  onSelectProject,
}) {
  const openProjectById = (item) => {
    const pool = item.source === 'projects' ? PROJECTS : ALL_SELECTED_WORK
    const found =
      pool.find((p) => p.id === item.projectId) ||
      ALL_SELECTED_WORK.find((p) => p.id === item.projectId) ||
      PROJECTS.find((p) => p.id === item.projectId)
    if (found && onSelectProject) {
      onSelectProject(found)
    } else {
      onOpenWork?.()
    }
  }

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
          transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-24 right-[-6%] h-[420px] w-[420px] rounded-full bg-emerald-400/15 dark:bg-emerald-500/14 blur-[120px]"
        />
        <div className="absolute top-[42%] left-[-8%] h-[360px] w-[360px] rounded-full bg-teal-300/12 dark:bg-emerald-700/12 blur-[110px]" />
      </div>

      {/* 1. Hero Header */}
      <section className="relative px-4 sm:px-6 lg:px-10 pb-14 sm:pb-16">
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
              <Briefcase className="h-3.5 w-3.5" />
              <span>Experience</span>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-2xl"
            >
              <h1 className="font-editorial text-[clamp(2.9rem,6.2vw,4.8rem)] font-bold leading-[0.98] tracking-[-0.03em] text-[#0B1914] dark:text-[#F1F8F5]">
                Professional{' '}
                <span className="italic font-medium text-[#059669] dark:text-[#10B981] underline decoration-[#10B981]/60 decoration-[3px] underline-offset-[10px]">
                  Experience
                </span>
              </h1>
              <p className="mt-5 text-[16.5px] sm:text-[18px] leading-relaxed text-[#435A52] dark:text-[#A9BCB4]">
                Practical exposure, technical activities, and hands-on engineering experiences shaping my professional journey.
              </p>
            </motion.div>

            {/* Floating Engineering Focus Card */}
            <motion.div
              initial={{ opacity: 0, x: 24, scale: 0.94 }}
              animate={{ opacity: 1, x: 0, scale: 1, y: [0, -5, 0] }}
              transition={{
                opacity: { duration: 0.65, delay: 0.1 },
                x: { duration: 0.65, delay: 0.1 },
                scale: { duration: 0.65, delay: 0.1 },
                y: { duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.5 },
              }}
              className="self-start lg:self-center inline-flex items-center gap-4 rounded-[26px] border border-[#064E3B]/12 dark:border-emerald-400/22 bg-white/94 dark:bg-[#141C19]/94 px-6 py-5 shadow-[0_18px_42px_-20px_rgba(5,150,105,0.26)] backdrop-blur-xl"
            >
              <span className="flex h-13 w-13 items-center justify-center rounded-2xl bg-emerald-500/14 dark:bg-emerald-500/20 text-[#059669] dark:text-[#34D399] border border-[#059669]/20">
                <ListChecks className="h-6 w-6" />
              </span>
              <div>
                <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#6A8078] dark:text-[#8DA59B]">
                  Engineering Focus
                </p>
                <p className="text-[19px] font-bold text-[#0B1914] dark:text-[#F1F8F5] leading-tight">
                  Built Systems &amp; AI/ML
                </p>
                <p className="text-[12.5px] font-semibold text-[#059669] dark:text-[#34D399]">
                  Available for internships
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Career Timeline / Early Career Foundation Card */}
      <section className="relative px-4 sm:px-6 lg:px-10 py-14 sm:py-16 bg-white/55 dark:bg-[#101815]/65 border-y border-[#064E3B]/8 dark:border-emerald-400/10">
        <div className="mx-auto max-w-7xl">
          <motion.div {...reveal} className="mb-8">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#059669]/22 bg-emerald-500/10 dark:bg-emerald-500/15 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#059669] dark:text-[#34D399] mb-3">
              Career Timeline
            </span>
            <h2 className="font-editorial text-[clamp(2.1rem,4.2vw,3.1rem)] font-semibold tracking-tight text-[#0B1914] dark:text-[#F1F8F5]">
              Professional Experience{' '}
              <span className="italic font-medium text-[#059669] dark:text-[#10B981]">
                Timeline
              </span>
            </h2>
          </motion.div>

          {/* Primary Featured Foundation Card */}
          <motion.article
            {...reveal}
            className="rounded-[30px] border border-[#064E3B]/10 dark:border-emerald-400/16 bg-white dark:bg-[#141C19] p-7 sm:p-10 shadow-[0_20px_50px_-26px_rgba(6,78,59,0.22)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-8">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#059669]/22 bg-emerald-500/10 dark:bg-emerald-500/18 px-3.5 py-1 text-[11.5px] font-bold text-[#059669] dark:text-[#34D399]">
                <Compass className="h-3.5 w-3.5" />
                Early Career Foundation
              </span>

              <h3 className="mt-4 font-editorial text-[26px] sm:text-[32px] font-bold leading-[1.12] text-[#0B1914] dark:text-[#F1F8F5]">
                Hands-On Full-Stack, IoT &amp; AI/ML Software Engineering
              </h3>

              <p className="mt-4 text-[15px] leading-[1.72] text-[#435A52] dark:text-[#A9BCB4] max-w-2xl">
                Focused on building practical, deployable engineering systems—from smart-grid EV optimizers and real-time ESP32 telemetry dashboards to transactional MySQL booking platforms and ML regression pipelines. Actively seeking Full-Stack, Software Engineering, AI/ML, and Data Analytics internship opportunities.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <MagneticButton
                  onClick={onOpenWork}
                  cursorLabel="Projects"
                  cursorVariant="button"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#064E3B] hover:bg-[#059669] dark:bg-[#10B981] dark:hover:bg-[#34D399] px-6 py-3 text-[13.5px] font-bold text-white dark:text-[#071510] shadow-[0_12px_26px_-10px_rgba(5,150,105,0.55)] transition-colors"
                >
                  <span>Explore Projects</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </MagneticButton>

                <MagneticButton
                  onClick={onOpenSkills}
                  cursorLabel="Skills"
                  cursorVariant="button"
                  className="inline-flex items-center gap-2 rounded-full border border-[#064E3B]/16 dark:border-emerald-400/22 bg-white dark:bg-[#0D1311] hover:border-[#059669] px-6 py-3 text-[13.5px] font-bold text-[#0B1914] dark:text-[#ECFDF5] transition-colors"
                >
                  <span>View Technical Skills</span>
                </MagneticButton>
              </div>
            </div>

            {/* Right Availability & Focus Box */}
            <div className="lg:col-span-4 rounded-[24px] border border-dashed border-[#059669]/35 bg-[#F4FBF7] dark:bg-[#0E1814] p-6 sm:p-7">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#059669] dark:text-[#34D399]">
                Availability &amp; Focus
              </p>
              <p className="mt-3 text-[14px] leading-[1.68] text-[#355046] dark:text-[#B9CEC5]">
                B.Tech Computer Engineering student (CGPA 9.26) open to AI/ML, IoT, Data Science, and Full-Stack Software Engineering internships &amp; collaborative builds.
              </p>
              <button
                type="button"
                onClick={() => onNavigateSection?.('contact')}
                data-cursor="button"
                data-cursor-label="Contact"
                className="group mt-5 inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#064E3B] dark:text-[#34D399] hover:text-[#059669] transition-colors"
              >
                <span>Discuss an opportunity</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </motion.article>

          {/* Practical Experience Milestones Strip */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
            {EXPERIENCE_TIMELINE_MILESTONES.map((ms, idx) => (
              <motion.article
                key={ms.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                whileHover={{ y: -4 }}
                className="flex flex-col rounded-[24px] border border-[#064E3B]/10 dark:border-emerald-400/14 bg-white dark:bg-[#141C19] p-6 shadow-[0_12px_28px_-20px_rgba(6,78,59,0.2)] transition-all hover:border-[#059669]/40"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="rounded-full bg-emerald-500/12 dark:bg-emerald-500/18 px-3 py-1 text-[10.5px] font-bold text-[#059669] dark:text-[#34D399]">
                    {ms.badge}
                  </span>
                  <span className="text-[11px] font-bold text-[#6A8078] dark:text-[#8DA59B]">
                    {ms.period}
                  </span>
                </div>
                <h4 className="text-[17px] font-bold leading-snug text-[#0B1914] dark:text-[#F1F8F5]">
                  {ms.title}
                </h4>
                <p className="mt-1 text-[12.5px] font-semibold text-[#059669] dark:text-[#34D399]">
                  {ms.org}
                </p>
                <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#526B62] dark:text-[#9CB3AA]">
                  {ms.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Hands-On Project Engineering */}
      <section className="relative px-4 sm:px-6 lg:px-10 py-18 sm:py-22">
        <div className="mx-auto max-w-7xl">
          <motion.div
            {...reveal}
            className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10"
          >
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#059669]/22 bg-emerald-500/10 dark:bg-emerald-500/15 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#059669] dark:text-[#34D399] mb-3">
                <Layers className="h-3.5 w-3.5" />
                Project-Based Exposure
              </span>
              <h2 className="font-editorial text-[clamp(2.1rem,4.2vw,3.1rem)] font-semibold tracking-tight text-[#0B1914] dark:text-[#F1F8F5]">
                Hands-On Project{' '}
                <span className="italic font-medium text-[#059669] dark:text-[#10B981]">
                  Engineering
                </span>
              </h2>
              <p className="mt-2 max-w-xl text-[15px] text-[#435A52] dark:text-[#A9BCB4]">
                Built systems across smart-grid AI/quantum optimization, real-time IoT hardware telemetry, transactional databases, and full-stack web applications.
              </p>
            </div>

            <button
              type="button"
              onClick={onOpenWork}
              data-cursor="button"
              data-cursor-label="All Projects"
              className="group inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#059669] dark:text-[#34D399] hover:gap-2.5 transition-all shrink-0"
            >
              <span>Explore all projects</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {EXPERIENCE_PROJECT_HIGHLIGHTS.map((item, idx) => (
              <motion.article
                key={item.projectId}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: (idx % 2) * 0.08 }}
                whileHover={{ y: -4 }}
                className="group flex flex-col justify-between rounded-[26px] border border-[#064E3B]/10 dark:border-emerald-400/15 bg-white dark:bg-[#141C19] p-7 sm:p-8 shadow-[0_14px_34px_-22px_rgba(6,78,59,0.22)] transition-all hover:border-[#059669]/45 hover:shadow-[0_24px_48px_-24px_rgba(5,150,105,0.28)]"
              >
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#6A8078] dark:text-[#8DA59B]">
                    {item.eyebrow}
                  </p>
                  <h3 className="mt-2 font-editorial text-[23px] sm:text-[25px] font-bold leading-snug text-[#0B1914] dark:text-[#F1F8F5] group-hover:text-[#059669] dark:group-hover:text-[#34D399] transition-colors">
                    {item.title}
                  </h3>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[#059669]/18 bg-emerald-500/10 dark:bg-emerald-500/16 px-3 py-1 text-[11.5px] font-semibold text-[#065F46] dark:text-emerald-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-7 pt-4 border-t border-[#064E3B]/8 dark:border-emerald-400/12">
                  <button
                    type="button"
                    onClick={() => openProjectById(item)}
                    data-cursor="card"
                    data-cursor-label="Case Study"
                    className="group/btn inline-flex items-center gap-2 text-[13.5px] font-bold text-[#0B1914] dark:text-[#ECFDF5] hover:text-[#059669] dark:hover:text-[#34D399] transition-colors"
                  >
                    <Layers className="h-4 w-4 text-[#059669] dark:text-[#34D399]" />
                    <span>{item.cta}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-1" />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Growing Through Experience (6 Habits Grid) */}
      <section className="relative px-4 sm:px-6 lg:px-10 py-18 sm:py-22 bg-white/60 dark:bg-[#101815]/68 border-y border-[#064E3B]/8 dark:border-emerald-400/10">
        <div className="mx-auto max-w-7xl">
          <motion.div {...reveal} className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#059669]/22 bg-emerald-500/10 dark:bg-emerald-500/15 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#059669] dark:text-[#34D399] mb-3">
              <Sparkles className="h-3.5 w-3.5" />
              Professional Development
            </span>
            <h2 className="font-editorial text-[clamp(2.1rem,4.2vw,3.2rem)] font-semibold tracking-tight text-[#0B1914] dark:text-[#F1F8F5]">
              Growing Through{' '}
              <span className="italic font-medium text-[#059669] dark:text-[#10B981]">
                Experience
              </span>
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#435A52] dark:text-[#A9BCB4]">
              Core professional development habits I practice across projects, competitions, and collaborative study.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {EXPERIENCE_GROWTH_HABITS.map((habit, idx) => {
              const Icon = HABIT_ICONS[habit.iconName] || Puzzle
              return (
                <motion.div
                  key={habit.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.42, delay: (idx % 3) * 0.06 }}
                  whileHover={{ y: -4 }}
                  className="group flex items-start gap-4 rounded-[24px] border border-[#064E3B]/10 dark:border-emerald-400/14 bg-white dark:bg-[#141C19] p-6 shadow-[0_12px_28px_-20px_rgba(6,78,59,0.2)] transition-all hover:border-[#059669]/45"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/12 dark:bg-emerald-500/18 text-[#059669] dark:text-[#34D399] transition-colors group-hover:bg-[#059669] group-hover:text-white dark:group-hover:bg-[#10B981] dark:group-hover:text-[#071510]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-[17px] font-bold text-[#0B1914] dark:text-[#F1F8F5]">
                      {habit.title}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#526B62] dark:text-[#9CB3AA]">
                      {habit.description}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 5. Open to New Opportunities CTA Banner */}
      <section className="relative px-4 sm:px-6 lg:px-10 pt-16 sm:pt-20">
        <motion.div
          {...reveal}
          className="mx-auto max-w-4xl rounded-[32px] border border-[#064E3B]/12 dark:border-emerald-400/20 bg-white dark:bg-[#141C19] px-7 py-12 sm:px-12 sm:py-14 text-center shadow-[0_22px_54px_-26px_rgba(6,78,59,0.24)]"
        >
          <h2 className="font-editorial text-[clamp(2rem,4vw,3rem)] font-bold tracking-tight text-[#0B1914] dark:text-[#F1F8F5]">
            Open to New{' '}
            <span className="italic font-medium text-[#059669] dark:text-[#10B981]">
              Opportunities
            </span>
          </h2>
          <p className="mt-3 max-w-xl mx-auto text-[15px] leading-relaxed text-[#435A52] dark:text-[#A9BCB4]">
            I&apos;m interested in meaningful opportunities where I can learn, contribute, and develop practical technology solutions.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <MagneticButton
              onClick={onOpenWork}
              cursorLabel="Projects"
              cursorVariant="button"
              className="group inline-flex items-center gap-2 rounded-full bg-[#064E3B] hover:bg-[#059669] dark:bg-[#10B981] dark:hover:bg-[#34D399] px-7 py-3.5 text-[14px] font-bold text-white dark:text-[#071510] shadow-[0_14px_30px_-10px_rgba(5,150,105,0.6)] transition-colors"
            >
              <span>View My Projects</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </MagneticButton>

            <MagneticButton
              onClick={() => onNavigateSection?.('contact')}
              cursorLabel="Say hi"
              cursorVariant="button"
              className="inline-flex items-center gap-2 rounded-full border border-[#064E3B]/18 dark:border-emerald-400/24 bg-white dark:bg-[#0D1311] hover:border-[#059669] px-7 py-3.5 text-[14px] font-bold text-[#0B1914] dark:text-[#ECFDF5] transition-colors"
            >
              <span>Contact Me</span>
            </MagneticButton>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[12.5px] font-semibold text-[#526B62] dark:text-[#9CB3AA]">
            <button
              type="button"
              onClick={onOpenAbout}
              className="hover:text-[#059669] dark:hover:text-[#34D399] transition-colors"
            >
              About {PROFILE.firstName} {PROFILE.lastName}
            </button>
            <button
              type="button"
              onClick={onOpenSkills}
              className="hover:text-[#059669] dark:hover:text-[#34D399] transition-colors"
            >
              Technical Skills
            </button>
            <button
              type="button"
              onClick={onOpenEducation}
              className="hover:text-[#059669] dark:hover:text-[#34D399] transition-colors"
            >
              Education &amp; Coursework
            </button>
            <button
              type="button"
              onClick={onOpenAchievements}
              className="hover:text-[#059669] dark:hover:text-[#34D399] transition-colors"
            >
              Achievements &amp; Certificates
            </button>
          </div>
        </motion.div>
      </section>
    </motion.div>
  )
}
