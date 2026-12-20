import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Download, ExternalLink, FileText, X } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'

export default function ResumeModal({ isOpen, onClose, onNotify }) {
  useEffect(() => {
    if (!isOpen) return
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
  }, [isOpen, onClose])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Fakruddin Khan Resume"
          className="fixed inset-0 z-[130] flex items-center justify-center bg-[#07130F]/82 p-3 sm:p-6 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex w-full max-w-4xl max-h-[92vh] flex-col overflow-hidden rounded-[26px] border border-emerald-400/22 bg-white dark:bg-[#111916] shadow-2xl"
          >
            {/* Header Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#064E3B]/10 dark:border-emerald-400/14 bg-white/95 dark:bg-[#141C19]/95 px-4 sm:px-6 py-4 backdrop-blur-md">
              <div className="flex items-center gap-3 min-w-0">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/12 dark:bg-emerald-500/20 text-[#059669] dark:text-[#34D399]">
                  <FileText className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <h2 className="font-editorial text-[19px] sm:text-[21px] font-bold leading-tight text-[#0B1914] dark:text-[#F1F8F5] truncate">
                    {PROFILE.firstName} {PROFILE.lastName} — Resume
                  </h2>
                  <p className="text-[11.5px] font-medium text-[#6A8078] dark:text-[#8DA59B]">
                    PDF • Ready to view or download
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#064E3B]/18 dark:border-emerald-400/24 bg-white dark:bg-[#0D1311] px-3.5 py-2 text-[12px] font-bold text-[#064E3B] dark:text-emerald-200 hover:border-[#059669] hover:text-[#059669] dark:hover:text-[#34D399] transition-colors"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Open PDF</span>
                </a>

                <a
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeFileName}
                  onClick={() => onNotify?.('Downloading Fakruddin_Khan_Resume.pdf')}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#059669] hover:bg-[#047857] dark:bg-[#10B981] dark:hover:bg-[#34D399] px-4 py-2 text-[12px] font-bold text-white dark:text-[#071510] shadow-[0_8px_20px_-6px_rgba(5,150,105,0.6)] transition-colors"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download</span>
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="ml-1 flex h-9 w-9 items-center justify-center rounded-full border border-[#064E3B]/15 dark:border-emerald-400/22 bg-white dark:bg-[#182420] text-[#0B1914] dark:text-[#ECFDF5] hover:bg-[#059669] hover:text-white transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Scrollable High-Res Resume Preview */}
            <div className="flex-1 overflow-y-auto bg-[#EFF5F2] dark:bg-[#0B110F] p-3 sm:p-6">
              <div className="mx-auto max-w-[820px] overflow-hidden rounded-xl bg-white shadow-[0_18px_50px_-18px_rgba(6,78,59,0.28)] ring-1 ring-black/8">
                <img
                  src={PROFILE.resumePreviewUrl}
                  alt={`${PROFILE.firstName} ${PROFILE.lastName} Resume`}
                  className="block w-full h-auto"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
