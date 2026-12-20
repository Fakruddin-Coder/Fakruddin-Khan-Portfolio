import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, GraduationCap, MapPin, Code2, Cpu, Sparkles } from 'lucide-react'
import { ABOUT_TIMELINE, PROFILE } from '../data/portfolioData'

export default function AboutModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#06130E]/75 p-4 sm:p-6 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="about-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[88svh] w-full max-w-2xl overflow-y-auto rounded-[30px] border border-emerald-400/25 bg-[#F4F9F6] dark:bg-[#121A17] p-6 sm:p-9 shadow-[0_32px_90px_-15px_rgba(0,0,0,0.6)]"
          >
            <button
              onClick={onClose}
              aria-label="Close about details"
              data-cursor="button"
              data-cursor-label="Close"
              className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#064E3B]/15 dark:border-emerald-400/22 bg-white dark:bg-[#18231F] text-[#064E3B] dark:text-emerald-200 hover:bg-[#059669] hover:text-white transition-colors"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#059669] dark:text-[#10B981]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>The Journey</span>
            </div>

            <h3
              id="about-modal-title"
              className="font-editorial text-[30px] sm:text-[36px] font-semibold leading-[1.08] text-[#0B1914] dark:text-[#F1F8F5] mt-2"
            >
              Fakruddin{' '}
              <span className="italic font-medium text-[#059669] dark:text-[#10B981]">
                Khan
              </span>
            </h3>

            <div className="mt-3 flex flex-wrap items-center gap-3 text-[12.5px] font-medium text-[#435A52] dark:text-[#A9BCB4]">
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap className="h-3.5 w-3.5 text-[#059669] dark:text-[#10B981]" />
                {PROFILE.college} ({PROFILE.university})
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#059669] dark:text-[#10B981]" />
                {PROFILE.location}
              </span>
            </div>

            {/* Timeline */}
            <div className="mt-8 space-y-5 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-px before:bg-[#059669]/25">
              {ABOUT_TIMELINE.map((item) => (
                <div key={item.title} className="relative pl-9">
                  <span className="absolute left-0 top-1.5 h-6 w-6 rounded-full border-2 border-[#059669] bg-[#F4F9F6] dark:bg-[#121A17] flex items-center justify-center">
                    <span className="h-2 w-2 rounded-full bg-[#10B981]" />
                  </span>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#059669] dark:text-[#10B981]">
                    {item.period}
                  </p>
                  <h4 className="text-[16.5px] font-bold text-[#0B1914] dark:text-[#F1F8F5] mt-0.5">
                    {item.title}
                  </h4>
                  <p className="text-[12.5px] font-semibold text-[#566E65] dark:text-[#8DA59B]">
                    {item.org}
                  </p>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#435A52] dark:text-[#A9BCB4]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Focus Pillars */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-[#064E3B]/10 dark:border-emerald-400/15 bg-white dark:bg-[#18231F] p-4">
                <Code2 className="h-4 w-4 text-[#059669] dark:text-[#10B981] mb-2" />
                <p className="text-[13.5px] font-bold text-[#0B1914] dark:text-[#F1F8F5]">
                  Core Software Stack
                </p>
                <p className="mt-1 text-[12.5px] text-[#566E65] dark:text-[#9CB3AA]">
                  Python, FastAPI, Flask, Node.js, JavaScript, React, C++, Java, MySQL, PostgreSQL, MongoDB.
                </p>
              </div>
              <div className="rounded-2xl border border-[#064E3B]/10 dark:border-emerald-400/15 bg-white dark:bg-[#18231F] p-4">
                <Cpu className="h-4 w-4 text-[#059669] dark:text-[#10B981] mb-2" />
                <p className="text-[13.5px] font-bold text-[#0B1914] dark:text-[#F1F8F5]">
                  Hardware &amp; Emerging Tech
                </p>
                <p className="mt-1 text-[12.5px] text-[#566E65] dark:text-[#9CB3AA]">
                  Arduino Uno R3, ESP32, ESP8266, live sensor telemetry, ML forecasting, QAOA &amp; Leaflet.js.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
