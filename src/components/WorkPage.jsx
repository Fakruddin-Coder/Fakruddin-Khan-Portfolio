import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Calculator,
  CheckSquare,
  ChevronDown,
  ChevronUp,
  Code2,
  Compass,
  FlaskConical,
  GraduationCap,
  Home,
  Scale,
  Search,
  Star,
  Terminal,
  Thermometer,
  TrendingUp,
  Trophy,
  Users,
  Waves,
  X,
} from 'lucide-react'
import {
  ACADEMIC_LABS,
  ALL_SELECTED_WORK,
  PROFILE,
  PROTOTYPE_CONCEPTS,
  WORK_FILTERS,
} from '../data/portfolioData'
import MagneticButton from './MagneticButton'

const CARD_ICONS = {
  Waves,
  TrendingUp,
  Thermometer,
  GraduationCap,
  BookOpen,
  Calculator,
  Home,
  Compass,
  Scale,
  CheckSquare,
  Users,
  Trophy,
}

const reveal = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
}

export default function WorkPage({
  onBackHome,
  onSelectProject,
  onNavigateSection,
  onOpenAbout,
  onOpenSkills,
}) {
  const [activeFilter, setActiveFilter] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [showPrototypes, setShowPrototypes] = useState(true)

  const filteredSelected = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return ALL_SELECTED_WORK.filter((project) => {
      const matchesFilter =
        activeFilter === 'All' || project.category === activeFilter
      const matchesSearch =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.shortDesc.toLowerCase().includes(q) ||
        project.category.toLowerCase().includes(q) ||
        project.techStack.some((t) => t.toLowerCase().includes(q))
      return matchesFilter && matchesSearch
    })
  }, [activeFilter, searchQuery])

  const getCount = (filter) =>
    filter === 'All'
      ? ALL_SELECTED_WORK.length
      : ALL_SELECTED_WORK.filter((p) => p.category === filter).length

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
        <div className="absolute -top-24 left-[15%] h-[420px] w-[420px] rounded-full bg-emerald-400/12 dark:bg-emerald-500/14 blur-[120px]" />
        <div className="absolute bottom-[15%] right-[-8%] h-[380px] w-[380px] rounded-full bg-teal-300/12 dark:bg-emerald-700/12 blur-[110px]" />
      </div>

      {/* Hero Header */}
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

            <div className="flex flex-wrap items-center gap-2 text-[11.5px] font-bold">
              <span className="rounded-full border border-[#059669]/22 bg-emerald-500/10 dark:bg-emerald-500/15 px-3 py-1 text-[#064E3B] dark:text-emerald-300">
                {ALL_SELECTED_WORK.length} Selected
              </span>
              <span className="rounded-full border border-[#064E3B]/12 dark:border-emerald-400/18 bg-white/80 dark:bg-[#141C19]/80 px-3 py-1 text-[#435A52] dark:text-[#A9BCB4]">
                {PROTOTYPE_CONCEPTS.length} Prototypes
              </span>
              <span className="rounded-full border border-[#064E3B]/12 dark:border-emerald-400/18 bg-white/80 dark:bg-[#141C19]/80 px-3 py-1 text-[#435A52] dark:text-[#A9BCB4]">
                {ACADEMIC_LABS.length} Labs
              </span>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <h1 className="font-editorial text-[clamp(3rem,6.5vw,5rem)] font-bold leading-[0.98] tracking-[-0.03em] text-[#0B1914] dark:text-[#F1F8F5]">
              My{' '}
              <span className="italic font-medium text-[#059669] dark:text-[#10B981] underline decoration-[#10B981]/60 decoration-[3px] underline-offset-[10px]">
                Work
              </span>
            </h1>
            <p className="mt-5 text-[16.5px] sm:text-[18px] leading-relaxed text-[#435A52] dark:text-[#A9BCB4]">
              Building, experimenting, and learning through technology — from full-stack platforms and AI/ML models to IoT hardware, prototypes, and academic labs.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 01 — Selected Work */}
      <section className="relative px-4 sm:px-6 lg:px-10 pb-20">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 pb-5 border-b border-[#064E3B]/10 dark:border-emerald-400/14">
            <div>
              <p className="font-mono text-[11.5px] font-bold uppercase tracking-[0.2em] text-[#059669] dark:text-[#10B981] mb-2">
                01 — Selected Work
              </p>
              <h2 className="font-editorial text-[clamp(2rem,4vw,3.1rem)] font-semibold tracking-tight text-[#0B1914] dark:text-[#F1F8F5]">
                Core Builds &amp;{' '}
                <span className="italic font-medium text-[#059669] dark:text-[#10B981]">
                  Applications
                </span>
              </h2>
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6A8078]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects or tech..."
                aria-label="Search projects"
                className="w-full rounded-full border border-[#064E3B]/14 dark:border-emerald-400/20 bg-white/90 dark:bg-[#141C19]/90 py-2.5 pl-10 pr-9 text-[13px] font-medium text-[#0B1914] dark:text-[#F1F8F5] placeholder:text-[#7C938B] focus:border-[#059669] focus:outline-none focus:ring-2 focus:ring-[#10B981]/25 transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6A8078] hover:text-[#059669]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Animated Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 mb-9">
            {WORK_FILTERS.map((filter) => {
              const isActive = activeFilter === filter
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  data-cursor="button"
                  data-cursor-label=""
                  className={`relative inline-flex items-center gap-2 rounded-full px-4 sm:px-5 py-2 text-[13px] font-semibold border transition-all ${
                    isActive
                      ? 'border-[#059669] bg-gradient-to-r from-[#059669] to-[#064E3B] dark:from-[#10B981] dark:to-[#34D399] dark:border-[#10B981] text-white dark:text-[#071510] shadow-[0_10px_24px_-8px_rgba(5,150,105,0.65)]'
                      : 'border-[#064E3B]/14 dark:border-emerald-400/18 bg-white/85 dark:bg-[#141C19]/85 text-[#2E463E] dark:text-[#B9CEC5] hover:border-[#059669]/45'
                  }`}
                >
                  <span>{filter}</span>
                  <span
                    className={`text-[11px] font-mono ${
                      isActive ? 'text-emerald-100 dark:text-[#064E3B]/80' : 'text-[#6A8078]'
                    }`}
                  >
                    {getCount(filter)}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Selected Work Cards Grid */}
          {filteredSelected.length === 0 ? (
            <div className="rounded-[26px] border border-dashed border-[#059669]/30 bg-white/70 dark:bg-[#141C19]/70 p-12 text-center">
              <p className="font-editorial text-2xl text-[#0B1914] dark:text-[#F1F8F5]">
                No matching projects
              </p>
              <button
                onClick={() => {
                  setActiveFilter('All')
                  setSearchQuery('')
                }}
                className="mt-4 rounded-full bg-[#059669] dark:bg-[#10B981] px-5 py-2 text-xs font-bold text-white dark:text-[#071510]"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
            >
              <AnimatePresence mode="popLayout">
                {filteredSelected.map((project, idx) => {
                  const Icon = CARD_ICONS[project.iconName] || Code2
                  const hasImage = Boolean(project.image)
                  return (
                    <motion.article
                      key={project.id}
                      layout
                      initial={{ opacity: 0, y: 20, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.92 }}
                      transition={{ duration: 0.38, delay: idx * 0.03 }}
                      onClick={() => onSelectProject(project)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault()
                          onSelectProject(project)
                        }
                      }}
                      data-cursor="card"
                      data-cursor-label="View"
                      className="group relative flex flex-col overflow-hidden rounded-[26px] border border-[#064E3B]/12 dark:border-emerald-400/16 bg-white dark:bg-[#141C19] shadow-[0_14px_34px_-22px_rgba(6,78,59,0.22)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#059669]/55"
                    >
                      {/* Top Visual Header */}
                      <div className="relative h-44 w-full overflow-hidden bg-gradient-to-br from-[#064E3B] via-[#059669] to-[#10B981]">
                        {hasImage ? (
                          <>
                            <img
                              src={project.image}
                              alt={project.title}
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-108"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#06130E]/75 via-[#06130E]/20 to-transparent" />
                          </>
                        ) : (
                          <>
                            <div
                              aria-hidden="true"
                              className="absolute inset-0 opacity-20"
                              style={{
                                backgroundImage:
                                  'radial-gradient(#FFFFFF 1px, transparent 1px)',
                                backgroundSize: '18px 18px',
                              }}
                            />
                            <div className="absolute -bottom-10 -right-10 h-36 w-36 rounded-full bg-emerald-200/25 blur-2xl" />
                            <div className="relative flex h-full items-center justify-center">
                              <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/25 bg-white/15 text-white backdrop-blur-md transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                                <Icon className="h-8 w-8" />
                              </span>
                            </div>
                          </>
                        )}

                        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                          <span className="rounded-full border border-white/22 bg-black/40 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-emerald-50 backdrop-blur-md">
                            {project.category}
                          </span>
                          {project.featured && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#064E3B] shadow-sm">
                              <Star className="h-2.5 w-2.5 fill-current text-[#059669]" />
                              Featured
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Card Body */}
                      <div className="flex flex-1 flex-col p-6">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#059669] dark:text-[#10B981]">
                              {project.subtitle}
                            </p>
                            <h3 className="font-editorial text-[23px] font-semibold leading-snug text-[#0B1914] dark:text-[#F1F8F5] mt-0.5">
                              {project.title}
                            </h3>
                          </div>
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#064E3B]/12 dark:border-emerald-400/20 bg-[#F4F9F6] dark:bg-[#0D1311] text-[#059669] dark:text-[#34D399] transition-all group-hover:bg-[#059669] group-hover:text-white dark:group-hover:bg-[#10B981] dark:group-hover:text-[#071510]">
                            <ArrowUpRight className="h-4 w-4" />
                          </span>
                        </div>

                        <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#435A52] dark:text-[#A9BCB4] line-clamp-2">
                          {project.shortDesc}
                        </p>

                        <div className="mt-auto pt-4 flex flex-wrap gap-1.5">
                          {project.techStack.slice(0, 3).map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full border border-[#064E3B]/10 dark:border-emerald-400/15 bg-[#F4F9F6] dark:bg-[#0D1311] px-2.5 py-1 text-[11px] font-semibold text-[#064E3B] dark:text-emerald-200"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.article>
                  )
                })}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>

      {/* 02 — Early-Stage Concepts & Academic Prototypes (Collapsible Reference Panel) */}
      <section className="relative px-4 sm:px-6 lg:px-10 pb-20">
        <motion.div
          {...reveal}
          className="mx-auto max-w-7xl rounded-[32px] border border-[#064E3B]/10 dark:border-emerald-400/15 bg-white/90 dark:bg-[#141C19]/90 p-6 sm:p-9 shadow-[0_18px_46px_-26px_rgba(6,78,59,0.2)]"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="font-mono text-[11.5px] font-bold uppercase tracking-[0.2em] text-[#059669] dark:text-[#10B981] mb-1.5">
                02 — Early-Stage Concepts &amp; Academic Prototypes ({PROTOTYPE_CONCEPTS.length})
              </p>
              <h2 className="font-editorial text-[26px] sm:text-[32px] font-semibold tracking-tight text-[#0B1914] dark:text-[#F1F8F5]">
                Experimental builds, simulations &amp; design explorations
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setShowPrototypes((prev) => !prev)}
              data-cursor="button"
              data-cursor-label=""
              className="self-start sm:self-center inline-flex items-center gap-2 rounded-full border border-[#064E3B]/14 dark:border-emerald-400/20 bg-[#F4F9F6] dark:bg-[#0D1311] px-4 py-2 text-[12.5px] font-bold text-[#064E3B] dark:text-emerald-200 hover:border-[#059669] transition-colors whitespace-nowrap"
            >
              <span>{showPrototypes ? 'Hide Concepts' : 'Show Concepts'}</span>
              {showPrototypes ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </button>
          </div>

          <AnimatePresence initial={false}>
            {showPrototypes && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.32 }}
                className="overflow-hidden"
              >
                <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                  {PROTOTYPE_CONCEPTS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSelectProject(item)}
                      data-cursor="card"
                      data-cursor-label="Inspect"
                      className="group flex flex-col text-left rounded-[22px] border border-[#064E3B]/10 dark:border-emerald-400/14 bg-gradient-to-br from-[#F4F9F6] to-white dark:from-[#0F1714] dark:to-[#141C19] p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#059669]/45"
                    >
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="inline-flex items-center gap-1.5 text-[11.5px] font-bold text-[#059669] dark:text-[#34D399]">
                          <FlaskConical className="h-3.5 w-3.5" />
                          {item.subtitle}
                        </span>
                        <span className="rounded-full border border-[#064E3B]/12 dark:border-emerald-400/20 bg-white dark:bg-[#0D1311] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#435A52] dark:text-[#A9BCB4]">
                          {item.badge}
                        </span>
                      </div>

                      <h3 className="text-[17px] font-bold tracking-tight text-[#0B1914] dark:text-[#F1F8F5]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-[13px] leading-relaxed text-[#435A52] dark:text-[#A9BCB4] line-clamp-3">
                        {item.shortDesc}
                      </p>

                      <span className="mt-auto pt-4 inline-flex items-center gap-1.5 text-[12.5px] font-bold text-[#059669] dark:text-[#10B981]">
                        <span>Blueprint</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* 03 — Academic Labs & Practice (Compact Grid) */}
      <section className="relative px-4 sm:px-6 lg:px-10 pb-20">
        <div className="mx-auto max-w-7xl">
          <motion.div {...reveal} className="mb-8">
            <p className="font-mono text-[11.5px] font-bold uppercase tracking-[0.2em] text-[#059669] dark:text-[#10B981] mb-2">
              03 — Academic Labs &amp; Practice
            </p>
            <h2 className="font-editorial text-[clamp(2rem,4vw,3rem)] font-semibold tracking-tight text-[#0B1914] dark:text-[#F1F8F5]">
              Coursework &amp;{' '}
              <span className="italic font-medium text-[#059669] dark:text-[#10B981]">
                Practical Labs
              </span>
            </h2>
            <p className="mt-1.5 text-[14.5px] text-[#435A52] dark:text-[#A9BCB4]">
              Programming labs, database exercises, and core engineering practical implementations on GitHub.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ACADEMIC_LABS.map((lab) => (
              <a
                key={lab.code}
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                data-cursor="link"
                data-cursor-label="GitHub"
                className="group flex items-center justify-between gap-4 rounded-[20px] border border-[#064E3B]/10 dark:border-emerald-400/14 bg-white dark:bg-[#141C19] p-5 shadow-[0_8px_22px_-16px_rgba(6,78,59,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#059669]/45"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 dark:bg-emerald-500/16 text-[#059669] dark:text-[#34D399]">
                    <Terminal className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-mono text-[14px] font-bold text-[#0B1914] dark:text-[#F1F8F5] truncate">
                        {lab.code}
                      </h3>
                      <span className="rounded-full bg-[#F4F9F6] dark:bg-[#0D1311] px-2 py-0.5 text-[10px] font-bold text-[#064E3B] dark:text-emerald-200 whitespace-nowrap">
                        {lab.lang}
                      </span>
                    </div>
                    <p className="text-[12.5px] text-[#526B62] dark:text-[#96AEA5] truncate mt-0.5">
                      {lab.title} • {lab.focus}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#059669] dark:text-[#10B981] opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Card ("Have an Interesting Idea?") */}
      <section className="relative px-4 sm:px-6 lg:px-10 pt-2">
        <motion.div
          {...reveal}
          className="mx-auto max-w-5xl rounded-[34px] border border-[#064E3B]/12 dark:border-emerald-400/20 bg-white dark:bg-[#141C19] p-8 sm:p-14 text-center shadow-[0_24px_60px_-26px_rgba(6,78,59,0.22)]"
        >
          <h2 className="font-editorial text-[clamp(2rem,4.5vw,3.3rem)] font-bold tracking-tight text-[#0B1914] dark:text-[#F1F8F5]">
            Have an Interesting{' '}
            <span className="italic font-medium text-[#059669] dark:text-[#10B981]">
              Idea?
            </span>
          </h2>
          <p className="mt-3 max-w-xl mx-auto text-[15px] leading-relaxed text-[#435A52] dark:text-[#A9BCB4]">
            I&apos;m always interested in exploring new ideas and building meaningful technology solutions.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <MagneticButton
              onClick={() => onNavigateSection('contact')}
              cursorLabel="Hire me"
              cursorVariant="button"
              className="group inline-flex items-center gap-2 rounded-full bg-[#059669] hover:bg-[#047857] dark:bg-[#10B981] dark:hover:bg-[#34D399] px-7 py-3.5 text-[14.5px] font-bold text-white dark:text-[#071510] shadow-[0_14px_30px_-10px_rgba(5,150,105,0.65)] transition-colors"
            >
              <span>Contact Me</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </MagneticButton>

            <MagneticButton
              onClick={() => (onOpenSkills ? onOpenSkills() : onNavigateSection('skills'))}
              cursorLabel="Skills"
              cursorVariant="button"
              className="inline-flex items-center gap-2 rounded-full border border-[#064E3B]/20 dark:border-emerald-400/28 bg-[#F4F9F6] dark:bg-[#0D1311] hover:border-[#059669] px-6 py-3.5 text-[14.5px] font-bold text-[#064E3B] dark:text-emerald-200 transition-colors"
            >
              <span>Explore My Skills</span>
            </MagneticButton>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[12.5px] font-semibold text-[#566E65] dark:text-[#8DA59B]">
            <button
              type="button"
              onClick={onOpenAbout}
              className="hover:text-[#059669] dark:hover:text-[#10B981] transition-colors"
            >
              About {PROFILE.firstName} {PROFILE.lastName}
            </button>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#059669] dark:hover:text-[#10B981] transition-colors"
            >
              Repositories on GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#059669] dark:hover:text-[#10B981] transition-colors"
            >
              Connect on LinkedIn
            </a>
          </div>
        </motion.div>
      </section>
    </motion.div>
  )
}
