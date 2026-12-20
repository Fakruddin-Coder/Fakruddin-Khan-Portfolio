import { motion } from 'framer-motion'
import {
  Code2,
  Database,
  Cpu,
  BrainCircuit,
  Terminal,
  Sparkles,
} from 'lucide-react'
import { SKILLS } from '../data/portfolioData'

const ICONS = {
  Code2,
  Database,
  Cpu,
  BrainCircuit,
  Terminal,
  Sparkles,
}

const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14"
        >
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#059669] dark:text-[#10B981] mb-3">
              <span className="h-1.5 w-1.5 rounded-full bg-[#059669] dark:bg-[#10B981]" />
              <span>What I Do</span>
            </div>
            <h2 className="font-editorial text-[clamp(2.25rem,4.6vw,3.75rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-[#0B1914] dark:text-[#F1F8F5]">
              Engineering across the{' '}
              <span className="italic font-medium text-[#059669] dark:text-[#10B981]">
                full stack.
              </span>
            </h2>
          </div>

          <p className="max-w-sm text-[14.5px] leading-relaxed text-[#435A52] dark:text-[#A9BCB4]">
            From database triggers and microcontroller firmware to responsive dashboards and quantum optimization models.
          </p>
        </motion.div>

        {/* 3x2 Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
        >
          {SKILLS.map((skill) => {
            const Icon = ICONS[skill.iconName] || Code2
            return (
              <motion.article
                key={skill.number}
                variants={cardVariants}
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                data-cursor="link"
                data-cursor-label=""
                className="group relative overflow-hidden rounded-[26px] border border-[#064E3B]/10 dark:border-emerald-400/14 bg-white dark:bg-[#141C19] p-7 sm:p-8 shadow-[0_8px_30px_-18px_rgba(6,78,59,0.16)] dark:shadow-none transition-all duration-300 hover:border-[#059669]/45 dark:hover:border-emerald-400/45 hover:shadow-[0_24px_48px_-20px_rgba(5,150,105,0.28)]"
              >
                {/* Hover Emerald Radial Glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-20 -right-20 h-44 w-44 rounded-full bg-emerald-400/0 blur-3xl transition-all duration-500 group-hover:bg-emerald-400/18 dark:group-hover:bg-emerald-500/20"
                />

                {/* Top row: Icon badge + Number corner */}
                <div className="relative flex items-start justify-between mb-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#059669]/22 dark:border-emerald-400/24 bg-emerald-50/80 dark:bg-emerald-950/60 text-[#059669] dark:text-[#34D399] transition-all duration-300 group-hover:bg-[#059669] group-hover:text-white dark:group-hover:bg-[#10B981] dark:group-hover:text-[#071510] group-hover:scale-105 group-hover:shadow-[0_8px_22px_-6px_rgba(5,150,105,0.55)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-[12px] font-semibold tracking-wider text-[#064E3B]/35 dark:text-emerald-300/35 group-hover:text-[#059669] dark:group-hover:text-[#10B981] transition-colors">
                    {skill.number}
                  </span>
                </div>

                {/* Title & Description */}
                <h3 className="relative text-[20px] font-bold tracking-tight text-[#0B1914] dark:text-[#F1F8F5] mb-2.5">
                  {skill.title}
                </h3>
                <p className="relative text-[14px] leading-relaxed text-[#435A52] dark:text-[#A9BCB4] mb-6">
                  {skill.description}
                </p>

                {/* Micro Tech Pills */}
                <div className="relative flex flex-wrap gap-1.5 mt-auto">
                  {skill.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#064E3B]/10 dark:border-emerald-400/15 bg-[#F4F9F6] dark:bg-[#0D1311] px-2.5 py-1 text-[11px] font-semibold text-[#064E3B] dark:text-emerald-200/90"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
