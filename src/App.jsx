import { useEffect, useState, useCallback, useRef } from 'react'
import { MotionConfig, AnimatePresence, motion } from 'framer-motion'
import { Check } from 'lucide-react'
import CustomCursor from './components/CustomCursor'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import MarqueeTicker from './components/MarqueeTicker'
import SkillsSection from './components/SkillsSection'
import SkillsPage from './components/SkillsPage'
import EducationPage from './components/EducationPage'
import AchievementsPage from './components/AchievementsPage'
import ExperiencePage from './components/ExperiencePage'
import WorkSection from './components/WorkSection'
import WorkPage from './components/WorkPage'
import ProjectModal from './components/ProjectModal'
import ResumeModal from './components/ResumeModal'
import AboutSection from './components/AboutSection'
import AboutPage from './components/AboutPage'
import ContactBanner from './components/ContactBanner'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'

const getInitialView = () => {
  if (typeof window === 'undefined') return 'home'
  if (window.location.hash === '#about-me') return 'about-page'
  if (window.location.hash === '#work-page') return 'work-page'
  if (window.location.hash === '#skills-page') return 'skills-page'
  if (window.location.hash === '#education-page') return 'education-page'
  if (window.location.hash === '#achievements-page') return 'achievements-page'
  if (window.location.hash === '#experience-page') return 'experience-page'
  return 'home'
}

export default function App() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === 'undefined') return false
    const saved = localStorage.getItem('fk-theme')
    if (saved === 'dark') return true
    if (saved === 'light') return false
    return false
  })
  const [view, setView] = useState(getInitialView)
  const [activeSection, setActiveSection] = useState('home')
  const [selectedProject, setSelectedProject] = useState(null)
  const [resumeOpen, setResumeOpen] = useState(false)
  const [toast, setToast] = useState(null)
  const lockSpyUntilRef = useRef(0)

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', isDark)
    localStorage.setItem('fk-theme', isDark ? 'dark' : 'light')
  }, [isDark])

  // Sync browser Back/Forward with dedicated pages
  useEffect(() => {
    const onPopState = () => {
      const next = getInitialView()
      setView(next)
      if (next === 'about-page') {
        setActiveSection('about')
        window.scrollTo({ top: 0, behavior: 'auto' })
      } else if (next === 'work-page') {
        setActiveSection('work')
        window.scrollTo({ top: 0, behavior: 'auto' })
      } else if (next === 'skills-page') {
        setActiveSection('explore')
        window.scrollTo({ top: 0, behavior: 'auto' })
      } else if (next === 'education-page') {
        setActiveSection('explore')
        window.scrollTo({ top: 0, behavior: 'auto' })
      } else if (next === 'achievements-page') {
        setActiveSection('explore')
        window.scrollTo({ top: 0, behavior: 'auto' })
      } else if (next === 'experience-page') {
        setActiveSection('explore')
        window.scrollTo({ top: 0, behavior: 'auto' })
      }
    }
    window.addEventListener('popstate', onPopState)
    window.addEventListener('hashchange', onPopState)
    return () => {
      window.removeEventListener('popstate', onPopState)
      window.removeEventListener('hashchange', onPopState)
    }
  }, [])

  // Track active navigation section accurately on scroll when on Home view
  useEffect(() => {
    if (view !== 'home') {
      return
    }
    const sectionIds = ['home', 'work', 'about', 'contact']

    const updateActiveOnScroll = () => {
      if (Date.now() < lockSpyUntilRef.current) return

      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight
      const winHeight = window.innerHeight

      // Bottom of page always activates Contact
      if (scrollTop + winHeight >= docHeight - 80) {
        setActiveSection('contact')
        return
      }

      // Near top always activates Home
      if (scrollTop < 120) {
        setActiveSection('home')
        return
      }

      const probe = scrollTop + winHeight * 0.36
      let current = 'home'
      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= probe) {
          current = id
        }
      }
      setActiveSection(current)
    }

    updateActiveOnScroll()
    window.addEventListener('scroll', updateActiveOnScroll, { passive: true })
    window.addEventListener('resize', updateActiveOnScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', updateActiveOnScroll)
      window.removeEventListener('resize', updateActiveOnScroll)
    }
  }, [view])

  const showToast = useCallback((message) => {
    setToast(message)
    window.clearTimeout(window.__fkToastTimer)
    window.__fkToastTimer = window.setTimeout(() => setToast(null), 2600)
  }, [])

  const openAboutPage = useCallback(() => {
    setView('about-page')
    setActiveSection('about')
    if (window.location.hash !== '#about-me') {
      window.history.pushState(null, '', '#about-me')
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const openWorkPage = useCallback(() => {
    setView('work-page')
    setActiveSection('work')
    if (window.location.hash !== '#work-page') {
      window.history.pushState(null, '', '#work-page')
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const openSkillsPage = useCallback(() => {
    setView('skills-page')
    setActiveSection('explore')
    if (window.location.hash !== '#skills-page') {
      window.history.pushState(null, '', '#skills-page')
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const openEducationPage = useCallback(() => {
    setView('education-page')
    setActiveSection('explore')
    if (window.location.hash !== '#education-page') {
      window.history.pushState(null, '', '#education-page')
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const openAchievementsPage = useCallback(() => {
    setView('achievements-page')
    setActiveSection('explore')
    if (window.location.hash !== '#achievements-page') {
      window.history.pushState(null, '', '#achievements-page')
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const openExperiencePage = useCallback(() => {
    setView('experience-page')
    setActiveSection('explore')
    if (window.location.hash !== '#experience-page') {
      window.history.pushState(null, '', '#experience-page')
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const handleSelectExplore = useCallback(
    (itemId) => {
      if (itemId === 'technical-skills') {
        openSkillsPage()
      } else if (itemId === 'education') {
        openEducationPage()
      } else if (itemId === 'achievements-certificates') {
        openAchievementsPage()
      } else if (itemId === 'experience') {
        openExperiencePage()
      }
    },
    [openSkillsPage, openEducationPage, openAchievementsPage, openExperiencePage]
  )

  const navigateToSection = useCallback(
    (id) => {
      // Immediately move the active emerald pill and pause scroll-spy during smooth scroll
      lockSpyUntilRef.current = Date.now() + 850
      setActiveSection(id)

      if (view !== 'home') {
        setView('home')
        window.history.pushState(
          null,
          '',
          id === 'home' ? window.location.pathname : `#${id}`
        )
        window.setTimeout(() => {
          if (id === 'home') {
            window.scrollTo({ top: 0, behavior: 'smooth' })
          } else {
            document
              .getElementById(id)
              ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
          }
        }, 120)
        return
      }

      if (id === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      } else {
        document
          .getElementById(id)
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    },
    [view]
  )

  const navActive =
    view === 'about-page'
      ? 'about'
      : view === 'work-page'
        ? 'work'
        : view === 'skills-page' ||
            view === 'education-page' ||
            view === 'achievements-page' ||
            view === 'experience-page'
          ? 'explore'
          : activeSection

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#F4F9F6] dark:bg-[#0D1311] text-[#0B1914] dark:text-[#F1F8F5] transition-colors duration-500 selection:bg-emerald-400/30">
        <CustomCursor />

        <Navbar
          isDark={isDark}
          toggleTheme={() => setIsDark((prev) => !prev)}
          activeSection={navActive}
          onNavigate={navigateToSection}
          onSelectExplore={handleSelectExplore}
          onLetstalk={() => navigateToSection('contact')}
        />

        <AnimatePresence mode="wait">
          {view === 'about-page' ? (
            <main key="about-page">
              <AboutPage
                onBackHome={() => navigateToSection('home')}
                onOpenWork={openWorkPage}
                onOpenSkills={openSkillsPage}
                onNavigateSection={navigateToSection}
              />
            </main>
          ) : view === 'work-page' ? (
            <main key="work-page">
              <WorkPage
                onBackHome={() => navigateToSection('home')}
                onSelectProject={setSelectedProject}
                onNavigateSection={navigateToSection}
                onOpenAbout={openAboutPage}
                onOpenSkills={openSkillsPage}
              />
            </main>
          ) : view === 'experience-page' ? (
            <main key="experience-page">
              <ExperiencePage
                onBackHome={() => navigateToSection('home')}
                onOpenWork={openWorkPage}
                onOpenSkills={openSkillsPage}
                onOpenAbout={openAboutPage}
                onOpenEducation={openEducationPage}
                onOpenAchievements={openAchievementsPage}
                onNavigateSection={navigateToSection}
                onSelectProject={setSelectedProject}
              />
            </main>
          ) : view === 'achievements-page' ? (
            <main key="achievements-page">
              <AchievementsPage
                onBackHome={() => navigateToSection('home')}
                onOpenSkills={openSkillsPage}
                onOpenEducation={openEducationPage}
                onOpenWork={openWorkPage}
                onNotify={showToast}
              />
            </main>
          ) : view === 'education-page' ? (
            <main key="education-page">
              <EducationPage
                onBackHome={() => navigateToSection('home')}
                onOpenSkills={openSkillsPage}
                onOpenWork={openWorkPage}
              />
            </main>
          ) : view === 'skills-page' ? (
            <main key="skills-page">
              <SkillsPage
                onBackHome={() => navigateToSection('home')}
                onOpenWork={openWorkPage}
                onOpenAbout={openAboutPage}
                onNavigateSection={navigateToSection}
                onSelectProject={setSelectedProject}
              />
            </main>
          ) : (
            <main key="home-page">
              <HeroSection
                onViewWork={() => navigateToSection('work')}
                onHireMe={() => navigateToSection('contact')}
                onOpenResume={() => setResumeOpen(true)}
              />

              <MarqueeTicker />

              <SkillsSection />

              <WorkSection
                onSelectProject={setSelectedProject}
                onExploreAll={openWorkPage}
              />

              <AboutSection onMoreAbout={openAboutPage} />

              <ContactBanner onStartProject={() => navigateToSection('contact')} />

              <ContactSection onNotify={showToast} />
            </main>
          )}
        </AnimatePresence>

        <Footer />

        {/* Project Detail Modal */}
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        {/* Resume Preview & Download Modal */}
        <ResumeModal
          isOpen={resumeOpen}
          onClose={() => setResumeOpen(false)}
          onNotify={showToast}
        />

        {/* Copy-to-Clipboard Toast */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400, damping: 28 }}
              role="status"
              aria-live="polite"
              className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[150] inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-[#064E3B] dark:bg-[#10B981] px-5 py-2.5 text-[13px] font-semibold text-white dark:text-[#071510] shadow-[0_18px_40px_-10px_rgba(5,150,105,0.55)]"
            >
              <Check className="h-4 w-4" />
              <span>{toast}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  )
}
