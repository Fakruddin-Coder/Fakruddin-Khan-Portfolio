import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowRight,
  Award,
  Briefcase,
  ChevronDown,
  Code2,
  GraduationCap,
  Menu,
  Moon,
  Sun,
  X,
} from 'lucide-react'
import { PROFILE } from '../data/portfolioData'
import MagneticButton from './MagneticButton'

const EXPLORE_ITEMS = [
  { id: 'technical-skills', label: 'Technical Skills', icon: Code2 },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'achievements-certificates', label: 'Achievements & Certificates', icon: Award },
  { id: 'experience', label: 'Experience', icon: Briefcase },
]

const DESKTOP_LINKS_BEFORE = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'about', label: 'About', href: '#about' },
]

const CONTACT_LINK = { id: 'contact', label: 'Contact', href: '#contact' }

export default function Navbar({ isDark, toggleTheme, activeSection, onNavigate, onSelectExplore, onLetstalk }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [exploreOpen, setExploreOpen] = useState(false)
  const [mobileExploreOpen, setMobileExploreOpen] = useState(false)
  const dropdownRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close Explore dropdown on outside click or Escape key
  useEffect(() => {
    if (!exploreOpen) return
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setExploreOpen(false)
      }
    }
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setExploreOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [exploreOpen])

  const scrollTo = (id) => {
    setMobileOpen(false)
    setExploreOpen(false)
    if (onNavigate) {
      onNavigate(id)
      return
    }
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const handleExploreItemClick = (itemId) => {
    setExploreOpen(false)
    setMobileExploreOpen(false)
    setMobileOpen(false)
    if (onSelectExplore) {
      onSelectExplore(itemId)
    }
  }

  const renderDesktopNavLink = (item) => {
    const isActive = activeSection === item.id
    return (
      <a
        key={item.id}
        href={item.href}
        onClick={(e) => {
          e.preventDefault()
          scrollTo(item.id)
        }}
        data-cursor="nav"
        data-cursor-label=""
        className={`relative rounded-full px-4 py-1.5 text-[13px] font-semibold transition-colors duration-250 whitespace-nowrap ${
          isActive
            ? 'text-white dark:text-[#0B1914]'
            : 'text-[#3B524A] dark:text-[#A9BCB4] hover:text-[#064E3B] dark:hover:text-white'
        }`}
      >
        {isActive && (
          <motion.span
            layoutId="nav-active-pill"
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            className="absolute inset-0 z-0 rounded-full bg-[#064E3B] dark:bg-[#10B981] shadow-[0_4px_14px_-2px_rgba(5,150,105,0.45)]"
          />
        )}
        <span className="relative z-10">{item.label}</span>
      </a>
    )
  }

  return (
    <>
      <motion.header
        initial={{ y: -28, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50 px-4 sm:px-6 lg:px-10 pt-4 sm:pt-5 pointer-events-none"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          {/* Left Monogram Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault()
              scrollTo('home')
            }}
            data-cursor="nav"
            data-cursor-label="Home"
            className={`pointer-events-auto flex items-center gap-2.5 rounded-full py-1.5 pl-1.5 pr-4 transition-all duration-300 ${
              scrolled
                ? 'bg-white/80 dark:bg-[#141C19]/80 backdrop-blur-xl border border-emerald-950/10 dark:border-emerald-400/15 shadow-sm'
                : 'bg-transparent'
            }`}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#059669] to-[#064E3B] text-xs font-extrabold tracking-tight text-white shadow-[0_6px_20px_-4px_rgba(5,150,105,0.55)]">
              {PROFILE.monogram}
            </span>
            <span className="font-editorial text-[19px] font-semibold tracking-tight text-[#0B1914] dark:text-[#F1F8F5]">
              {PROFILE.brand}
            </span>
          </a>

          {/* Center Pill Navigation (Desktop): Home | Work | About | Explore ▼ | Contact */}
          <nav
            aria-label="Primary navigation"
            className="pointer-events-auto relative isolate hidden md:flex items-center gap-1 rounded-full border border-[#064E3B]/10 dark:border-emerald-400/15 bg-white/82 dark:bg-[#141C19]/84 p-1.5 shadow-[0_12px_36px_-12px_rgba(6,78,59,0.16)] dark:shadow-[0_12px_36px_-12px_rgba(0,0,0,0.55)] backdrop-blur-xl"
          >
            {DESKTOP_LINKS_BEFORE.map(renderDesktopNavLink)}

            {/* Explore Dropdown Trigger & Panel */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setExploreOpen(true)}
              onMouseLeave={() => setExploreOpen(false)}
            >
              <button
                type="button"
                onClick={() => setExploreOpen((prev) => !prev)}
                aria-haspopup="menu"
                aria-expanded={exploreOpen}
                data-cursor="nav"
                data-cursor-label=""
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[13px] font-semibold transition-colors duration-250 whitespace-nowrap ${
                  activeSection === 'explore'
                    ? 'bg-[#064E3B] text-white dark:bg-[#10B981] dark:text-[#0B1914] shadow-[0_4px_14px_-2px_rgba(5,150,105,0.45)]'
                    : exploreOpen
                      ? 'text-[#059669] dark:text-[#34D399] bg-emerald-500/10 dark:bg-emerald-500/15'
                      : 'text-[#3B524A] dark:text-[#A9BCB4] hover:text-[#064E3B] dark:hover:text-white'
                }`}
              >
                <span>Explore</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-250 ${
                    exploreOpen
                      ? activeSection === 'explore'
                        ? 'rotate-180'
                        : 'rotate-180 text-[#059669] dark:text-[#34D399]'
                      : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {exploreOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.96 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    role="menu"
                    aria-label="Explore menu"
                    className="absolute left-1/2 top-full -translate-x-1/2 pt-3 w-[280px] z-50"
                  >
                    <div className="overflow-hidden rounded-[22px] border border-[#064E3B]/12 dark:border-emerald-400/20 bg-white/95 dark:bg-[#111916]/96 p-2 shadow-[0_22px_52px_-16px_rgba(6,78,59,0.28)] dark:shadow-[0_24px_56px_-14px_rgba(0,0,0,0.72)] backdrop-blur-2xl">
                      {EXPLORE_ITEMS.map((item) => {
                        const Icon = item.icon
                        return (
                          <button
                            key={item.id}
                            type="button"
                            role="menuitem"
                            onClick={() => handleExploreItemClick(item.id)}
                            data-cursor="nav"
                            data-cursor-label=""
                            className="group flex w-full items-center gap-3 rounded-2xl px-3.5 py-2.5 text-left transition-all duration-200 hover:bg-emerald-500/10 dark:hover:bg-emerald-500/14"
                          >
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#059669]/18 dark:border-emerald-400/20 bg-[#F4F9F6] dark:bg-[#0D1311] text-[#059669] dark:text-[#34D399] transition-all duration-200 group-hover:bg-[#059669] group-hover:text-white dark:group-hover:bg-[#10B981] dark:group-hover:text-[#071510]">
                              <Icon className="h-4 w-4" />
                            </span>
                            <span className="text-[13px] font-semibold text-[#183028] dark:text-[#E2F2EC] group-hover:text-[#059669] dark:group-hover:text-[#34D399] transition-colors">
                              {item.label}
                            </span>
                          </button>
                        )
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {renderDesktopNavLink(CONTACT_LINK)}
          </nav>

          {/* Right Controls: Theme Toggle + CTA + Mobile Menu */}
          <div className="pointer-events-auto flex items-center gap-2.5">
            <MagneticButton
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              cursorLabel={isDark ? 'Light' : 'Dark'}
              cursorVariant="button"
              strength={0.35}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#064E3B]/12 dark:border-emerald-400/20 bg-white/85 dark:bg-[#141C19]/85 text-[#064E3B] dark:text-emerald-300 shadow-sm backdrop-blur-xl transition-colors hover:border-[#059669]/50 hover:bg-emerald-50 dark:hover:bg-[#1A2822]"
            >
              <AnimatePresence mode="wait" initial={false}>
                {isDark ? (
                  <motion.span
                    key="sun"
                    initial={{ rotate: -60, opacity: 0, scale: 0.6 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 60, opacity: 0, scale: 0.6 }}
                    transition={{ duration: 0.22 }}
                  >
                    <Sun className="h-4 w-4" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="moon"
                    initial={{ rotate: 60, opacity: 0, scale: 0.6 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: -60, opacity: 0, scale: 0.6 }}
                    transition={{ duration: 0.22 }}
                  >
                    <Moon className="h-4 w-4" />
                  </motion.span>
                )}
              </AnimatePresence>
            </MagneticButton>

            <MagneticButton
              onClick={onLetstalk}
              cursorLabel="Hire me"
              cursorVariant="button"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#059669] hover:bg-[#047857] dark:bg-[#10B981] dark:hover:bg-[#34D399] px-5 py-2.5 text-[13px] font-semibold text-white dark:text-[#071510] shadow-[0_10px_28px_-8px_rgba(5,150,105,0.65)] transition-colors"
            >
              <span>Let&apos;s talk</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </MagneticButton>

            <button
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#064E3B]/12 dark:border-emerald-400/20 bg-white/85 dark:bg-[#141C19]/85 text-[#064E3B] dark:text-emerald-300 backdrop-blur-xl md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-4 top-20 z-40 rounded-3xl border border-[#064E3B]/12 dark:border-emerald-400/20 bg-white/95 dark:bg-[#141C19]/95 p-5 shadow-2xl backdrop-blur-2xl md:hidden"
          >
            <div className="flex flex-col gap-2">
              {DESKTOP_LINKS_BEFORE.map((item) => {
                const isActive = activeSection === item.id
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollTo(item.id)}
                    className={`flex items-center justify-between rounded-2xl px-4 py-3 text-left text-[15px] font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#064E3B] text-white dark:bg-[#10B981] dark:text-[#071510]'
                        : 'text-[#284037] dark:text-[#D1E4DC] hover:bg-emerald-50 dark:hover:bg-emerald-950/50'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="h-1.5 w-1.5 rounded-full bg-emerald-300 dark:bg-[#071510]" />}
                  </button>
                )
              })}

              {/* Mobile Explore Accordion */}
              <div>
                <button
                  type="button"
                  onClick={() => setMobileExploreOpen((prev) => !prev)}
                  aria-expanded={mobileExploreOpen}
                  className="flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left text-[15px] font-semibold text-[#284037] dark:text-[#D1E4DC] hover:bg-emerald-50 dark:hover:bg-emerald-950/50 transition-colors"
                >
                  <span>Explore</span>
                  <ChevronDown
                    className={`h-4 w-4 text-[#059669] dark:text-[#34D399] transition-transform duration-200 ${
                      mobileExploreOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {mobileExploreOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden pl-3"
                    >
                      <div className="mt-1 space-y-1 border-l-2 border-[#059669]/25 pl-3 pb-1">
                        {EXPLORE_ITEMS.map((item) => {
                          const Icon = item.icon
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => handleExploreItemClick(item.id)}
                              className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-[13.5px] font-semibold text-[#355247] dark:text-[#B9CEC5] hover:bg-emerald-500/10 hover:text-[#059669] dark:hover:text-[#34D399] transition-colors"
                            >
                              <Icon className="h-4 w-4 text-[#059669] dark:text-[#34D399]" />
                              <span>{item.label}</span>
                            </button>
                          )
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Mobile Contact */}
              <button
                onClick={() => scrollTo(CONTACT_LINK.id)}
                className={`flex items-center justify-between rounded-2xl px-4 py-3 text-left text-[15px] font-semibold transition-colors ${
                  activeSection === CONTACT_LINK.id
                    ? 'bg-[#064E3B] text-white dark:bg-[#10B981] dark:text-[#071510]'
                    : 'text-[#284037] dark:text-[#D1E4DC] hover:bg-emerald-50 dark:hover:bg-emerald-950/50'
                }`}
              >
                <span>{CONTACT_LINK.label}</span>
                {activeSection === CONTACT_LINK.id && (
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-300 dark:bg-[#071510]" />
                )}
              </button>

              <button
                onClick={() => {
                  setMobileOpen(false)
                  onLetstalk()
                }}
                className="mt-2 flex items-center justify-center gap-2 rounded-full bg-[#059669] dark:bg-[#10B981] px-5 py-3 text-sm font-semibold text-white dark:text-[#071510]"
              >
                <span>Let&apos;s talk</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
