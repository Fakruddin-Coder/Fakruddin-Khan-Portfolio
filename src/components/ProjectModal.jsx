import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, CheckCircle2, ArrowUpRight, Layers } from 'lucide-react'
import { GithubIcon } from './SocialIcons'
import MagneticButton from './MagneticButton'

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKey)
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#06130E]/75 p-4 sm:p-6 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90svh] w-full max-w-4xl overflow-y-auto rounded-[30px] border border-emerald-400/25 bg-[#F4F9F6] dark:bg-[#121A17] shadow-[0_32px_90px_-15px_rgba(0,0,0,0.6)]"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              aria-label="Close project details"
              data-cursor="button"
              data-cursor-label="Close"
              className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/55 text-white backdrop-blur-md transition-colors hover:bg-[#059669] hover:border-[#059669]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              {/* Left Cover Visual */}
              <div className="relative md:col-span-5 min-h-[240px] md:min-h-full overflow-hidden bg-gradient-to-br from-[#064E3B] via-[#059669] to-[#10B981]">
                {project.image ? (
                  <>
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#06130E]/85 via-transparent to-[#06130E]/20" />
                  </>
                ) : (
                  <div className="flex h-full min-h-[240px] flex-col items-center justify-center p-8 text-center text-white">
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 opacity-20"
                      style={{
                        backgroundImage: 'radial-gradient(#FFFFFF 1px, transparent 1px)',
                        backgroundSize: '20px 20px',
                      }}
                    />
                    <p className="relative font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-100">
                      {project.accentLabel || project.category}
                    </p>
                    <p className="relative font-editorial text-[34px] font-bold leading-tight mt-2">
                      {project.title}
                    </p>
                  </div>
                )}
                <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#059669] px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-white shadow-sm">
                    {project.category}
                  </span>
                  <span className="rounded-full border border-white/20 bg-black/45 px-3 py-1 text-[11px] font-mono text-white backdrop-blur-md">
                    {project.year}
                  </span>
                </div>
              </div>

              {/* Right Content */}
              <div className="md:col-span-7 p-6 sm:p-8 flex flex-col">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#059669] dark:text-[#10B981]">
                  {project.subtitle}
                </p>
                <h3
                  id="project-modal-title"
                  className="font-editorial text-[32px] sm:text-[38px] font-semibold leading-[1.08] tracking-tight text-[#0B1914] dark:text-[#F1F8F5] mt-1"
                >
                  {project.title}
                </h3>

                <p className="mt-4 text-[14.5px] leading-relaxed text-[#435A52] dark:text-[#A9BCB4]">
                  {project.fullDesc}
                </p>

                {/* Engineering Highlights */}
                <div className="mt-6">
                  <h4 className="flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#064E3B] dark:text-emerald-300 mb-3">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#059669] dark:text-[#10B981]" />
                    <span>Key Highlights</span>
                  </h4>
                  <ul className="space-y-2.5">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-[#2C443B] dark:text-[#C5DAD1]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#10B981]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack Pills */}
                <div className="mt-6">
                  <h4 className="flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#064E3B] dark:text-emerald-300 mb-3">
                    <Layers className="h-3.5 w-3.5 text-[#059669] dark:text-[#10B981]" />
                    <span>Tech Stack</span>
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[#059669]/22 dark:border-emerald-400/24 bg-white dark:bg-[#0D1311] px-3 py-1 text-[12px] font-semibold text-[#064E3B] dark:text-emerald-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-8 pt-5 border-t border-[#064E3B]/10 dark:border-emerald-400/14 flex flex-wrap items-center gap-3">
                  <MagneticButton
                    as="a"
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    cursorLabel="GitHub"
                    cursorVariant="button"
                    className="inline-flex items-center gap-2 rounded-full bg-[#059669] hover:bg-[#047857] dark:bg-[#10B981] dark:hover:bg-[#34D399] px-6 py-2.5 text-[13.5px] font-semibold text-white dark:text-[#071510] shadow-[0_12px_26px_-8px_rgba(5,150,105,0.65)] transition-colors"
                  >
                    <GithubIcon className="h-4 w-4" />
                    <span>View on GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </MagneticButton>

                  <button
                    onClick={onClose}
                    data-cursor="button"
                    data-cursor-label=""
                    className="inline-flex items-center rounded-full border border-[#064E3B]/20 dark:border-emerald-400/25 px-5 py-2.5 text-[13.5px] font-semibold text-[#064E3B] dark:text-emerald-200 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 transition-colors"
                  >
                    Back to portfolio
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
