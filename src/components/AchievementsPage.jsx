import { useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BadgeCheck,
  BookOpen,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Code2,
  Copy,
  ExternalLink,
  Eye,
  GraduationCap,
  Medal,
  Presentation,
  Search,
  Sparkles,
  Trophy,
  Wrench,
  X,
} from 'lucide-react'
import {
  ACHIEVEMENT_CATEGORIES,
  ACHIEVEMENT_SEMESTERS,
  ACHIEVEMENTS_CERTIFICATES,
  PROFILE,
} from '../data/portfolioData'
import MagneticButton from './MagneticButton'

const CATEGORY_ICON = {
  All: Sparkles,
  Achievements: Trophy,
  Hackathons: Code2,
  Courses: BookOpen,
  Events: Presentation,
  Workshops: Wrench,
}

const CATEGORY_STYLE = {
  Achievements:
    'bg-amber-500/14 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300 border-amber-500/30',
  Hackathons:
    'bg-violet-500/12 text-violet-700 dark:bg-violet-500/20 dark:text-violet-300 border-violet-500/28',
  Courses:
    'bg-emerald-500/12 text-[#065F46] dark:bg-emerald-500/20 dark:text-emerald-300 border-[#059669]/25',
  Events:
    'bg-sky-500/12 text-sky-700 dark:bg-sky-500/20 dark:text-sky-300 border-sky-500/28',
  Workshops:
    'bg-teal-500/12 text-teal-700 dark:bg-teal-500/20 dark:text-teal-300 border-teal-500/28',
}

const reveal = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
}

export default function AchievementsPage({
  onBackHome,
  onOpenSkills,
  onOpenEducation,
  onOpenWork,
  onNotify,
}) {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedSemester, setSelectedSemester] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [activeId, setActiveId] = useState(null)

  const highlights = useMemo(
    () => ACHIEVEMENTS_CERTIFICATES.filter((c) => c.featured),
    []
  )

  const categoryCounts = useMemo(() => {
    const counts = { All: ACHIEVEMENTS_CERTIFICATES.length }
    for (const c of ACHIEVEMENTS_CERTIFICATES) {
      counts[c.category] = (counts[c.category] || 0) + 1
    }
    return counts
  }, [])

  const filteredCerts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return ACHIEVEMENTS_CERTIFICATES.filter((cert) => {
      const matchesCat =
        selectedCategory === 'All' || cert.category === selectedCategory
      const matchesSem =
        selectedSemester === 'All' || cert.semester === selectedSemester
      const matchesSearch =
        !q ||
        cert.title.toLowerCase().includes(q) ||
        cert.issuer.toLowerCase().includes(q) ||
        cert.category.toLowerCase().includes(q) ||
        cert.semester.toLowerCase().includes(q) ||
        cert.badge.toLowerCase().includes(q) ||
        cert.description.toLowerCase().includes(q) ||
        (cert.credentialId && cert.credentialId.toLowerCase().includes(q)) ||
        (cert.tags || []).some((t) => t.toLowerCase().includes(q))
      return matchesCat && matchesSem && matchesSearch
    })
  }, [selectedCategory, selectedSemester, searchQuery])

  const activeIndex = useMemo(() => {
    if (!activeId) return -1
    const inFiltered = filteredCerts.findIndex((c) => c.id === activeId)
    return inFiltered
  }, [activeId, filteredCerts])

  const activeCert = useMemo(() => {
    if (!activeId) return null
    return ACHIEVEMENTS_CERTIFICATES.find((c) => c.id === activeId) || null
  }, [activeId])

  const modalList = activeIndex >= 0 ? filteredCerts : ACHIEVEMENTS_CERTIFICATES
  const modalIdx = activeCert
    ? modalList.findIndex((c) => c.id === activeCert.id)
    : -1

  const showPrev = () => {
    if (modalList.length <= 1) return
    const next = (modalIdx - 1 + modalList.length) % modalList.length
    setActiveId(modalList[next].id)
  }

  const showNext = () => {
    if (modalList.length <= 1) return
    const next = (modalIdx + 1) % modalList.length
    setActiveId(modalList[next].id)
  }

  // Keyboard navigation + body scroll lock for Lightbox Modal
  useEffect(() => {
    if (!activeCert) return
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveId(null)
      if (e.key === 'ArrowLeft') showPrev()
      if (e.key === 'ArrowRight') showNext()
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  })

  const handleCopyId = async (idText) => {
    try {
      await navigator.clipboard.writeText(idText)
      onNotify?.(`Copied Credential ID: ${idText}`)
    } catch {
      onNotify?.(`Credential ID: ${idText}`)
    }
  }

  const resetFilters = () => {
    setSelectedCategory('All')
    setSelectedSemester('All')
    setSearchQuery('')
  }

  const hasActiveFilters =
    selectedCategory !== 'All' ||
    selectedSemester !== 'All' ||
    searchQuery.trim().length > 0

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
              <Award className="h-3.5 w-3.5" />
              <span>{PROFILE.firstName} {PROFILE.lastName} • Verified Records</span>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-2xl"
            >
              <h1 className="font-editorial text-[clamp(2.85rem,6vw,4.75rem)] font-bold leading-[0.99] tracking-[-0.03em] text-[#0B1914] dark:text-[#F1F8F5]">
                Achievements &amp;{' '}
                <span className="italic font-medium text-[#059669] dark:text-[#10B981] underline decoration-[#10B981]/60 decoration-[3px] underline-offset-[10px]">
                  Certifications
                </span>
              </h1>
              <p className="mt-5 text-[16px] sm:text-[17.5px] leading-relaxed text-[#435A52] dark:text-[#A9BCB4]">
                A curated archive of my national competitions, hackathons, NPTEL certifications, workshops, and continuous learning milestones from Semester 2 through Semester 5.
              </p>
            </motion.div>

            {/* Floating Summary Card */}
            <motion.button
              type="button"
              onClick={() =>
                document
                  .getElementById('certificates-gallery')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
              initial={{ opacity: 0, x: 24, scale: 0.94 }}
              animate={{ opacity: 1, x: 0, scale: 1, y: [0, -5, 0] }}
              transition={{
                opacity: { duration: 0.65, delay: 0.1 },
                x: { duration: 0.65, delay: 0.1 },
                scale: { duration: 0.65, delay: 0.1 },
                y: { duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.5 },
              }}
              whileHover={{ scale: 1.03, y: -7 }}
              whileTap={{ scale: 0.97 }}
              data-cursor="button"
              data-cursor-label="Browse"
              className="self-start lg:self-center inline-flex items-center gap-4 rounded-[26px] border border-[#064E3B]/14 dark:border-emerald-400/24 bg-white/94 dark:bg-[#141C19]/94 px-6 py-5 text-left shadow-[0_20px_44px_-20px_rgba(5,150,105,0.28)] backdrop-blur-xl hover:border-[#059669]/60 transition-colors"
            >
              <span className="flex h-13 w-13 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500/18 to-teal-500/12 dark:from-emerald-500/25 dark:to-teal-500/18 text-[#059669] dark:text-[#34D399] border border-[#059669]/20">
                <Trophy className="h-6 w-6" />
              </span>
              <div>
                <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#6A8078] dark:text-[#8DA59B]">
                  Verified Archive
                </p>
                <p className="text-[21px] font-bold text-[#0B1914] dark:text-[#F1F8F5] leading-tight">
                  {ACHIEVEMENTS_CERTIFICATES.length} Credentials
                </p>
                <p className="text-[12px] font-semibold text-[#059669] dark:text-[#34D399]">
                  Sem 2 – Sem 5 • Click any card to view
                </p>
              </div>
            </motion.button>
          </div>
        </div>
      </section>

      {/* 2. Quick Highlights Strip */}
      <section className="relative px-4 sm:px-6 lg:px-10 pb-14">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center gap-2 mb-5">
            <Medal className="h-4 w-4 text-[#059669] dark:text-[#10B981]" />
            <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#059669] dark:text-[#10B981]">
              Standout Milestones
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {highlights.map((item, idx) => (
              <motion.button
                key={item.id}
                type="button"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
                whileHover={{ y: -4 }}
                onClick={() => setActiveId(item.id)}
                data-cursor="card"
                data-cursor-label="Inspect"
                className="group relative flex flex-col justify-between overflow-hidden rounded-[26px] border border-[#064E3B]/10 dark:border-emerald-400/18 bg-gradient-to-br from-white via-[#F6FCF9] to-emerald-50/55 dark:from-[#141C19] dark:via-[#121A17] dark:to-[#0F1B16] p-6 text-left shadow-[0_14px_34px_-22px_rgba(6,78,59,0.24)] transition-all hover:border-[#059669]/55"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#064E3B] dark:bg-[#10B981] px-3 py-1 text-[10.5px] font-bold text-white dark:text-[#071510]">
                      <BadgeCheck className="h-3 w-3" />
                      {item.badge}
                    </span>
                    <span className="text-[11px] font-bold text-[#5D756D] dark:text-[#96AEA5]">
                      {item.semester}
                    </span>
                  </div>
                  <h2 className="font-editorial text-[21px] font-bold leading-snug text-[#0B1914] dark:text-[#F1F8F5] group-hover:text-[#059669] dark:group-hover:text-[#34D399] transition-colors">
                    {item.shortTitle}
                  </h2>
                  <p className="mt-1 text-[13px] font-semibold text-[#435A52] dark:text-[#A9BCB4]">
                    {item.issuer}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between text-[12px] font-semibold text-[#059669] dark:text-[#34D399]">
                  <span>{item.date}</span>
                  <span className="inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                    View certificate
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Filter Toolbar & Certificate Grid */}
      <section
        id="certificates-gallery"
        className="relative px-4 sm:px-6 lg:px-10 py-14 sm:py-16 bg-white/55 dark:bg-[#101815]/65 border-y border-[#064E3B]/8 dark:border-emerald-400/10 scroll-mt-24"
      >
        <div className="mx-auto max-w-7xl">
          {/* Header & Search */}
          <motion.div
            {...reveal}
            className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-6"
          >
            <div>
              <h2 className="font-editorial text-[clamp(2rem,4vw,2.9rem)] font-semibold tracking-tight text-[#0B1914] dark:text-[#F1F8F5]">
                Certificate{' '}
                <span className="italic font-medium text-[#059669] dark:text-[#10B981]">
                  Gallery
                </span>
              </h2>
              <p className="mt-1 text-[14px] text-[#435A52] dark:text-[#A9BCB4]">
                Showing {filteredCerts.length} of {ACHIEVEMENTS_CERTIFICATES.length} credentials. Filter by category, semester, or search directly.
              </p>
            </div>

            <div className="relative w-full md:w-76">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6A8078]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search title, issuer, ID..."
                aria-label="Search certificates"
                className="w-full rounded-full border border-[#064E3B]/14 dark:border-emerald-400/20 bg-white dark:bg-[#141C19] py-2.5 pl-10 pr-9 text-[13px] font-medium text-[#0B1914] dark:text-[#F1F8F5] placeholder:text-[#7C938B] focus:border-[#059669] focus:outline-none focus:ring-2 focus:ring-[#10B981]/25 transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6A8078] hover:text-[#059669]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </motion.div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 mb-4">
            {ACHIEVEMENT_CATEGORIES.map((cat) => {
              const Icon = CATEGORY_ICON[cat] || Award
              const isActive = selectedCategory === cat
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  data-cursor="button"
                  data-cursor-label=""
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[12.5px] font-semibold border transition-all duration-200 ${
                    isActive
                      ? 'border-[#059669] bg-[#059669] dark:border-[#10B981] dark:bg-[#10B981] text-white dark:text-[#071510] shadow-[0_8px_20px_-6px_rgba(5,150,105,0.55)]'
                      : 'border-[#064E3B]/12 dark:border-emerald-400/18 bg-white/90 dark:bg-[#141C19]/90 text-[#344F45] dark:text-[#B9CEC5] hover:border-[#059669]/45 hover:text-[#059669] dark:hover:text-[#34D399]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{cat}</span>
                  <span
                    className={`text-[11px] font-mono ${
                      isActive
                        ? 'text-emerald-100 dark:text-[#064E3B]/80'
                        : 'text-[#6A8078]'
                    }`}
                  >
                    {categoryCounts[cat] || 0}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Semester Filter Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-7 mb-8 border-b border-[#064E3B]/10 dark:border-emerald-400/14">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11.5px] font-bold text-[#6A8078] dark:text-[#8DA59B] mr-1">
                Semester:
              </span>
              {ACHIEVEMENT_SEMESTERS.map((sem) => {
                const active = selectedSemester === sem
                return (
                  <button
                    key={sem}
                    type="button"
                    onClick={() => setSelectedSemester(sem)}
                    className={`rounded-full px-3 py-1 text-[11.5px] font-semibold border transition-colors ${
                      active
                        ? 'border-[#059669]/45 bg-emerald-500/14 dark:bg-emerald-500/20 text-[#064E3B] dark:text-emerald-200'
                        : 'border-[#064E3B]/10 dark:border-emerald-400/14 bg-white/75 dark:bg-[#141C19]/75 text-[#435A52] dark:text-[#9CB3AA] hover:border-[#059669]/35'
                    }`}
                  >
                    {sem === 'All' ? 'All Semesters' : sem}
                  </button>
                )
              })}
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-[12px] font-bold text-[#059669] dark:text-[#34D399] hover:underline"
              >
                Reset filters
              </button>
            )}
          </div>

          {/* Certificate Grid */}
          {filteredCerts.length === 0 ? (
            <div className="rounded-[28px] border border-dashed border-[#059669]/30 bg-white/75 dark:bg-[#141C19]/75 p-12 text-center">
              <p className="font-editorial text-2xl text-[#0B1914] dark:text-[#F1F8F5]">
                No matching certificates
              </p>
              <p className="mt-1.5 text-[14px] text-[#5D756D] dark:text-[#96AEA5]">
                Try clearing a filter or searching another keyword.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 rounded-full bg-[#059669] dark:bg-[#10B981] px-5 py-2 text-xs font-bold text-white dark:text-[#071510]"
              >
                Show all {ACHIEVEMENTS_CERTIFICATES.length} credentials
              </button>
            </div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              <AnimatePresence mode="popLayout">
                {filteredCerts.map((cert, idx) => (
                  <motion.article
                    key={cert.id}
                    layout
                    initial={{ opacity: 0, y: 20, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{
                      duration: 0.38,
                      delay: Math.min(idx * 0.035, 0.25),
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    whileHover={{ y: -5 }}
                    className="group flex flex-col overflow-hidden rounded-[26px] border border-[#064E3B]/10 dark:border-emerald-400/15 bg-white dark:bg-[#141C19] shadow-[0_14px_34px_-22px_rgba(6,78,59,0.22)] transition-all duration-300 hover:border-[#059669]/45 hover:shadow-[0_24px_48px_-24px_rgba(5,150,105,0.28)]"
                  >
                    {/* Preview Frame */}
                    <button
                      type="button"
                      onClick={() => setActiveId(cert.id)}
                      data-cursor="card"
                      data-cursor-label="Preview"
                      className="relative aspect-[4/3] w-full overflow-hidden bg-[#F7FAF8] dark:bg-[#0D1311] border-b border-[#064E3B]/8 dark:border-emerald-400/12 p-3 text-left"
                    >
                      <div className="relative h-full w-full overflow-hidden rounded-[16px] bg-white shadow-sm ring-1 ring-black/5">
                        <img
                          src={cert.image}
                          alt={cert.title}
                          loading="lazy"
                          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.04]"
                        />
                        {/* Hover Scrim */}
                        <div className="absolute inset-0 flex items-center justify-center bg-[#064E3B]/0 transition-colors duration-300 group-hover:bg-[#064E3B]/28">
                          <span className="inline-flex translate-y-2 items-center gap-1.5 rounded-full bg-white/95 px-4 py-2 text-[12px] font-bold text-[#064E3B] opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                            <Eye className="h-3.5 w-3.5" />
                            Inspect Certificate
                          </span>
                        </div>
                      </div>

                      {/* Top Badges */}
                      <span
                        className={`absolute left-5 top-5 rounded-full border px-2.5 py-0.5 text-[10.5px] font-bold backdrop-blur-md shadow-sm ${
                          CATEGORY_STYLE[cert.category] || CATEGORY_STYLE.Courses
                        }`}
                      >
                        {cert.category}
                      </span>
                      <span className="absolute right-5 top-5 rounded-full border border-[#064E3B]/12 bg-white/92 dark:bg-[#141C19]/92 px-2.5 py-0.5 text-[10.5px] font-bold text-[#064E3B] dark:text-emerald-200 backdrop-blur-md shadow-sm">
                        {cert.semester}
                      </span>
                    </button>

                    {/* Content Body */}
                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <div className="flex flex-wrap items-center gap-2 mb-2.5">
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 dark:bg-emerald-500/16 px-2.5 py-0.5 text-[10.5px] font-bold text-[#059669] dark:text-[#34D399]">
                          <BadgeCheck className="h-3 w-3" />
                          {cert.badge}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11.5px] font-medium text-[#6A8078] dark:text-[#8DA59B]">
                          <Calendar className="h-3 w-3" />
                          {cert.date}
                        </span>
                      </div>

                      <h3 className="text-[16.5px] font-bold leading-snug text-[#0B1914] dark:text-[#F1F8F5] group-hover:text-[#059669] dark:group-hover:text-[#34D399] transition-colors">
                        {cert.title}
                      </h3>
                      <p className="mt-1 text-[13px] font-semibold text-[#435A52] dark:text-[#A9BCB4]">
                        {cert.issuer}
                      </p>

                      <p className="mt-2.5 line-clamp-2 text-[13px] leading-relaxed text-[#5D756D] dark:text-[#96AEA5]">
                        {cert.description}
                      </p>

                      <div className="mt-auto pt-5 flex items-center justify-between gap-2 border-t border-[#064E3B]/8 dark:border-emerald-400/12 mt-5">
                        <button
                          type="button"
                          onClick={() => setActiveId(cert.id)}
                          data-cursor="button"
                          data-cursor-label="Open"
                          className="inline-flex items-center gap-1.5 text-[12.5px] font-bold text-[#059669] dark:text-[#34D399] hover:text-[#064E3B] dark:hover:text-emerald-200 transition-colors"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          <span>Full Preview</span>
                        </button>

                        <a
                          href={cert.driveUrl}
                          target="_blank"
                          rel="noreferrer"
                          data-cursor="link"
                          data-cursor-label="Drive"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#064E3B]/14 dark:border-emerald-400/20 px-3 py-1.5 text-[11.5px] font-bold text-[#344F45] dark:text-[#B9CEC5] hover:border-[#059669] hover:text-[#059669] dark:hover:text-[#34D399] transition-colors"
                        >
                          <span>Drive PDF</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>

      {/* 4. Stats Overview */}
      <section className="relative px-4 sm:px-6 lg:px-10 py-14">
        <div className="mx-auto max-w-7xl grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Total Credentials', value: `${ACHIEVEMENTS_CERTIFICATES.length}`, icon: Award },
            { label: 'National & Honor Awards', value: `${categoryCounts.Achievements || 0}`, icon: Trophy },
            { label: 'Hackathons', value: `${categoryCounts.Hackathons || 0}`, icon: Code2 },
            { label: 'Courses & Skill Certs', value: `${categoryCounts.Courses || 0}`, icon: GraduationCap },
          ].map((stat, idx) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="flex items-center gap-4 rounded-[22px] border border-[#064E3B]/10 dark:border-emerald-400/14 bg-white dark:bg-[#141C19] p-5 shadow-[0_10px_26px_-18px_rgba(6,78,59,0.2)]"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/12 dark:bg-emerald-500/18 text-[#059669] dark:text-[#34D399]">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-editorial text-[26px] font-bold leading-none text-[#0B1914] dark:text-[#F1F8F5]">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-[12px] font-medium text-[#5D756D] dark:text-[#96AEA5]">
                    {stat.label}
                  </p>
                </div>
              </motion.div>
            )
          })}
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
              Continue Exploring My Journey
            </h3>
            <p className="mt-1 text-[14px] text-[#435A52] dark:text-[#A9BCB4]">
              Check out my technical stack, academic progression, or live engineering projects.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <MagneticButton
              onClick={onOpenEducation}
              cursorLabel="Education"
              cursorVariant="button"
              className="group inline-flex items-center gap-2 rounded-full border border-[#059669]/28 bg-emerald-500/10 dark:bg-emerald-500/16 hover:bg-[#059669] hover:text-white dark:hover:bg-[#10B981] dark:hover:text-[#071510] px-5 py-2.5 text-[13.5px] font-bold text-[#064E3B] dark:text-emerald-200 transition-colors"
            >
              <span>Education</span>
            </MagneticButton>
            <MagneticButton
              onClick={onOpenSkills}
              cursorLabel="Skills"
              cursorVariant="button"
              className="group inline-flex items-center gap-2 rounded-full border border-[#064E3B]/16 dark:border-emerald-400/20 bg-white dark:bg-[#0D1311] hover:border-[#059669] px-5 py-2.5 text-[13.5px] font-bold text-[#0B1914] dark:text-[#ECFDF5] transition-colors"
            >
              <span>Technical Skills</span>
            </MagneticButton>
            <MagneticButton
              onClick={onOpenWork}
              cursorLabel="Projects"
              cursorVariant="button"
              className="inline-flex items-center gap-2 rounded-full bg-[#059669] hover:bg-[#047857] dark:bg-[#10B981] dark:hover:bg-[#34D399] px-5 py-2.5 text-[13.5px] font-bold text-white dark:text-[#071510] transition-colors"
            >
              <span>My Projects</span>
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>
          </div>
        </motion.div>
      </section>

      {/* Lightbox Certificate Preview Modal */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setActiveId(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activeCert.title}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-[#07130F]/82 p-4 sm:p-6 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-6xl max-h-[90vh] flex-col lg:flex-row overflow-hidden rounded-[28px] border border-emerald-400/20 bg-white dark:bg-[#111916] shadow-2xl"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setActiveId(null)}
                aria-label="Close certificate preview"
                className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[#064E3B]/15 dark:border-emerald-400/25 bg-white/95 dark:bg-[#182420]/95 text-[#0B1914] dark:text-[#ECFDF5] shadow-md hover:bg-[#059669] hover:text-white transition-colors"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Left: High-Res Image Viewer with Prev/Next */}
              <div className="relative flex-1 bg-[#F2F7F4] dark:bg-[#0B110F] flex items-center justify-center p-4 sm:p-6 min-h-[280px] lg:min-h-[540px]">
                <img
                  src={activeCert.image}
                  alt={activeCert.title}
                  className="max-h-[62vh] lg:max-h-[78vh] w-auto max-w-full rounded-xl bg-white object-contain shadow-lg ring-1 ring-black/5"
                />

                {modalList.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label="Previous certificate"
                      className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-[#064E3B]/15 bg-white/92 dark:bg-[#141C19]/92 text-[#064E3B] dark:text-emerald-200 shadow-lg hover:bg-[#059669] hover:text-white transition-colors"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next certificate"
                      className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-[#064E3B]/15 bg-white/92 dark:bg-[#141C19]/92 text-[#064E3B] dark:text-emerald-200 shadow-lg hover:bg-[#059669] hover:text-white transition-colors"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                    <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-[#064E3B]/85 dark:bg-[#141C19]/90 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
                      {modalIdx + 1} / {modalList.length}
                    </span>
                  </>
                )}
              </div>

              {/* Right: Certificate Metadata Panel */}
              <div className="w-full lg:w-[370px] shrink-0 overflow-y-auto p-6 sm:p-7 flex flex-col justify-between gap-6 border-t lg:border-t-0 lg:border-l border-[#064E3B]/10 dark:border-emerald-400/14">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-3 pr-8">
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[10.5px] font-bold ${
                        CATEGORY_STYLE[activeCert.category] || CATEGORY_STYLE.Courses
                      }`}
                    >
                      {activeCert.category}
                    </span>
                    <span className="rounded-full bg-[#F4F9F6] dark:bg-[#0D1311] px-2.5 py-0.5 text-[10.5px] font-bold text-[#064E3B] dark:text-emerald-300 border border-[#064E3B]/10 dark:border-emerald-400/15">
                      {activeCert.semester}
                    </span>
                  </div>

                  <h3 className="font-editorial text-[24px] font-bold leading-tight text-[#0B1914] dark:text-[#F1F8F5]">
                    {activeCert.title}
                  </h3>
                  <p className="mt-1.5 text-[14px] font-bold text-[#059669] dark:text-[#34D399]">
                    {activeCert.issuer}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-3 text-[12.5px] text-[#435A52] dark:text-[#A9BCB4]">
                    <span className="inline-flex items-center gap-1.5 font-medium">
                      <Calendar className="h-3.5 w-3.5 text-[#059669]" />
                      {activeCert.date}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/12 dark:bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-bold text-[#064E3B] dark:text-emerald-200">
                      <BadgeCheck className="h-3 w-3" />
                      {activeCert.badge}
                    </span>
                  </div>

                  <p className="mt-4 text-[13.5px] leading-relaxed text-[#435A52] dark:text-[#A9BCB4]">
                    {activeCert.description}
                  </p>

                  {activeCert.signatory && (
                    <div className="mt-4 rounded-2xl bg-[#F4F9F6] dark:bg-[#0D1311] border border-[#064E3B]/8 dark:border-emerald-400/14 p-3.5">
                      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#6A8078] dark:text-[#8DA59B]">
                        Authorized By
                      </p>
                      <p className="mt-1 text-[12.5px] font-semibold text-[#0B1914] dark:text-[#ECFDF5]">
                        {activeCert.signatory}
                      </p>
                    </div>
                  )}

                  {activeCert.credentialId && (
                    <div className="mt-3 rounded-2xl bg-[#F4F9F6] dark:bg-[#0D1311] border border-[#064E3B]/8 dark:border-emerald-400/14 p-3.5 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#6A8078] dark:text-[#8DA59B]">
                          Credential / Roll ID
                        </p>
                        <p className="mt-0.5 font-mono text-[12px] font-bold text-[#0B1914] dark:text-[#ECFDF5] truncate">
                          {activeCert.credentialId}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopyId(activeCert.credentialId)}
                        aria-label="Copy credential ID"
                        className="shrink-0 flex h-8 w-8 items-center justify-center rounded-xl border border-[#059669]/25 text-[#059669] dark:text-[#34D399] hover:bg-[#059669] hover:text-white transition-colors"
                      >
                        <Copy className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}

                  {activeCert.tags && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {activeCert.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[#064E3B]/10 dark:border-emerald-400/16 bg-white dark:bg-[#141C19] px-2.5 py-1 text-[11px] font-semibold text-[#435A52] dark:text-[#A9BCB4]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col gap-2.5 pt-2">
                  <a
                    href={activeCert.driveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#059669] hover:bg-[#047857] dark:bg-[#10B981] dark:hover:bg-[#34D399] px-5 py-3 text-[13px] font-bold text-white dark:text-[#071510] shadow-[0_12px_26px_-10px_rgba(5,150,105,0.65)] transition-colors"
                  >
                    <span>Open Original PDF in Drive</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>

                  {activeCert.verifyUrl && (
                    <a
                      href={activeCert.verifyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#064E3B]/18 dark:border-emerald-400/24 px-5 py-2.5 text-[12.5px] font-bold text-[#064E3B] dark:text-emerald-200 hover:border-[#059669] transition-colors"
                    >
                      <span>Verify Credential Online</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
