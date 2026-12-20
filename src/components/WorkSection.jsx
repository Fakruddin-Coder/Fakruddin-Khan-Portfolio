import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Calculator,
  CheckSquare,
  Code2,
  Compass,
  GraduationCap,
  Home,
  Scale,
  Star,
  Thermometer,
  TrendingUp,
  Trophy,
  Users,
  Waves,
} from 'lucide-react'
import { ALL_SELECTED_WORK, WORK_FILTERS } from '../data/portfolioData'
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

const HOME_ONE_PER_TYPE = [
  'autoprice-ai',         // AI / ML
  'turf-booking-system',  // Full-Stack (Featured)
  'taskflow',             // Frontend Development
  'aquanova',             // IoT (Featured)
]

export default function WorkSection({ onSelectProject, onExploreAll }) {
  const [activeFilter, setActiveFilter] = useState('All')

  const filteredProjects =
    activeFilter === 'All'
      ? HOME_ONE_PER_TYPE.map((id) => ALL_SELECTED_WORK.find((p) => p.id === id)).filter(Boolean)
      : ALL_SELECTED_WORK.filter((project) => project.category === activeFilter).slice(0, 4)

  const getCount = (filter) =>
    filter === 'All'
      ? ALL_SELECTED_WORK.length
      : ALL_SELECTED_WORK.filter((p) => p.category === filter).length

  return (
    <section
      id="work"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-10 bg-white/60 dark:bg-[#101815]/60 border-y border-[#064E3B]/8 dark:border-emerald-400/10"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header Split Row */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12"
        >
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#059669] dark:text-[#10B981] mb-3">
              <span className="h-1.5 w-1.5 rounded-full bg-[#059669] dark:bg-[#10B981]" />
              <span>Selected Work</span>
            </div>
            <h2 className="font-editorial text-[clamp(2.35rem,4.9vw,3.9rem)] font-semibold leading-[1.03] tracking-[-0.025em] text-[#0B1914] dark:text-[#F1F8F5] max-w-xl">
              Projects that solve{' '}
              <span className="italic font-medium text-[#059669] dark:text-[#10B981]">
                real problems
              </span>
            </h2>
          </div>

          <p className="max-w-sm text-[14.5px] leading-relaxed text-[#435A52] dark:text-[#A9BCB4]">
            A curated mix of AI/ML builds, full-stack web platforms, IoT hardware, and practical software tools. Tap any card to explore.
          </p>
        </motion.div>

        {/* Single-Source-of-Truth Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {WORK_FILTERS.map((filter) => {
            const isActive = activeFilter === filter
            return (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                data-cursor="button"
                data-cursor-label=""
                className={`relative inline-flex items-center gap-2 rounded-full px-4 sm:px-5 py-2 text-[13px] font-semibold transition-all duration-250 border ${
                  isActive
                    ? 'border-[#059669] bg-gradient-to-r from-[#059669] to-[#047857] dark:from-[#10B981] dark:to-[#34D399] dark:border-[#10B981] text-white dark:text-[#071510] shadow-[0_10px_24px_-8px_rgba(5,150,105,0.65)]'
                    : 'border-[#064E3B]/14 dark:border-emerald-400/18 bg-white/80 dark:bg-[#141C19]/80 text-[#2E463E] dark:text-[#B9CEC5] hover:border-[#059669]/45 hover:text-[#064E3B] dark:hover:text-white'
                }`}
              >
                <span>{filter}</span>
                <span
                  className={`text-[11px] font-mono ${
                    isActive
                      ? 'text-emerald-100 dark:text-[#064E3B]/80'
                      : 'text-[#6A8078] dark:text-[#768D84]'
                  }`}
                >
                  {getCount(filter)}
                </span>
              </button>
            )
          })}
        </div>

        {/* 4-Column Tall Showcase Card Grid (All 11 Projects from Single Source of Truth) */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const Icon = CARD_ICONS[project.iconName] || Code2
              const hasImage = Boolean(project.image)
              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 24, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{
                    duration: 0.4,
                    delay: (idx % 4) * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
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
                  className="group relative flex flex-col overflow-hidden rounded-[26px] border border-[#064E3B]/12 dark:border-emerald-400/18 bg-[#0D1311] aspect-[3/4.05] shadow-[0_18px_42px_-22px_rgba(6,78,59,0.35)] dark:shadow-[0_18px_42px_-22px_rgba(0,0,0,0.65)] transition-all duration-400 hover:-translate-y-1.5 hover:border-[#10B981]/60 focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                >
                  {/* Background Artwork or Matching Emerald Geometric Cover */}
                  {hasImage ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-[#064E3B] via-[#059669]/90 to-[#0B1F17]">
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 opacity-20"
                        style={{
                          backgroundImage:
                            'radial-gradient(#D1FAE5 1px, transparent 1px)',
                          backgroundSize: '20px 20px',
                        }}
                      />
                      <div className="absolute top-[24%] left-1/2 -translate-x-1/2 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/25 bg-white/12 text-emerald-50 backdrop-blur-md transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                        <Icon className="h-8 w-8" />
                      </div>
                    </div>
                  )}

                  {/* Crisp Editorial Gradient Scrim */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#06130E] via-[#06130E]/45 to-[#06130E]/20 transition-opacity duration-300 group-hover:via-[#06130E]/55"
                  />

                  {/* Subtle Emerald Ring on Hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ring-1 ring-inset ring-emerald-400/40 rounded-[26px]"
                  />

                  {/* Top Meta Row: Exact Category Label + Separate Optional Featured Badge */}
                  <div className="relative z-10 flex items-center justify-between gap-2 p-4 sm:p-5">
                    <span className="inline-flex items-center rounded-full border border-white/18 bg-black/45 px-2.5 py-1 text-[10px] font-bold tracking-[0.12em] uppercase text-emerald-100 backdrop-blur-md">
                      {project.category}
                    </span>

                    {project.featured ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#059669]/92 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm backdrop-blur-md">
                        <Star className="h-2.5 w-2.5 fill-current" />
                        Featured
                      </span>
                    ) : (
                      <span className="inline-flex items-center rounded-full border border-white/18 bg-black/45 px-2.5 py-1 text-[10px] font-mono text-white/85 backdrop-blur-md">
                        {project.year}
                      </span>
                    )}
                  </div>

                  {/* Bottom Card Details */}
                  <div className="relative z-10 mt-auto p-5 pt-0">
                    <div className="flex items-end justify-between gap-3">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-300 mb-1">
                          {project.subtitle}
                        </p>
                        <h3 className="font-editorial text-[24px] sm:text-[26px] font-semibold leading-[1.08] text-white">
                          {project.title}
                        </h3>
                      </div>

                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/12 text-white backdrop-blur-md transition-all duration-300 group-hover:bg-[#10B981] group-hover:border-[#10B981] group-hover:text-[#071510] group-hover:rotate-12">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>

                    <p className="mt-2.5 text-[12.5px] leading-relaxed text-emerald-50/82 line-clamp-2">
                      {project.shortDesc}
                    </p>

                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/15 bg-white/10 px-2 py-0.5 text-[10px] font-medium text-white/90 backdrop-blur-sm"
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

        {/* Explore More Button -> Opens Dedicated Full Work Page (including Prototypes & Labs) */}
        {onExploreAll && (
          <div className="mt-12 flex justify-center">
            <MagneticButton
              onClick={onExploreAll}
              cursorLabel="All Work"
              cursorVariant="button"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#059669] hover:bg-[#047857] dark:bg-[#10B981] dark:hover:bg-[#34D399] px-7 py-3.5 text-[14.5px] font-bold text-white dark:text-[#071510] shadow-[0_14px_30px_-10px_rgba(5,150,105,0.65)] transition-colors"
            >
              <span>Explore All Projects ({ALL_SELECTED_WORK.length})</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </MagneticButton>
          </div>
        )}
      </div>
    </section>
  )
}
