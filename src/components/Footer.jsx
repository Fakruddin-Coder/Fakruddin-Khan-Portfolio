import { ArrowUp, Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './SocialIcons'
import { NAV_ITEMS, PROFILE } from '../data/portfolioData'
import MagneticButton from './MagneticButton'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer({ onNavigate }) {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="border-t border-[#064E3B]/10 dark:border-emerald-400/12 bg-white/60 dark:bg-[#0A100E] px-4 sm:px-6 lg:px-10 py-10">
      <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#059669] to-[#064E3B] text-xs font-extrabold text-white">
            {PROFILE.monogram}
          </span>
          <div>
            <p className="font-editorial text-[17px] font-semibold text-[#0B1914] dark:text-[#F1F8F5] leading-tight">
              {PROFILE.firstName} {PROFILE.lastName}
            </p>
            <p className="text-[11.5px] text-[#6A8078] dark:text-[#768D84]">
              © {CURRENT_YEAR} • Built with React, Tailwind &amp; Framer Motion.
            </p>
          </div>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-5 text-[13px] font-medium text-[#435A52] dark:text-[#A9BCB4]">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault()
                  onNavigate(item.id)
                }
              }}
              data-cursor="link"
              data-cursor-label=""
              className="hover:text-[#059669] dark:hover:text-[#10B981] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            data-cursor="link"
            data-cursor-label="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#064E3B]/12 dark:border-emerald-400/18 text-[#064E3B] dark:text-emerald-300 hover:bg-[#059669] hover:text-white dark:hover:bg-[#10B981] dark:hover:text-[#071510] transition-colors"
          >
            <GithubIcon className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            data-cursor="link"
            data-cursor-label="LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#064E3B]/12 dark:border-emerald-400/18 text-[#064E3B] dark:text-emerald-300 hover:bg-[#059669] hover:text-white dark:hover:bg-[#10B981] dark:hover:text-[#071510] transition-colors"
          >
            <LinkedinIcon className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email"
            data-cursor="link"
            data-cursor-label="Email"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#064E3B]/12 dark:border-emerald-400/18 text-[#064E3B] dark:text-emerald-300 hover:bg-[#059669] hover:text-white dark:hover:bg-[#10B981] dark:hover:text-[#071510] transition-colors"
          >
            <Mail className="h-4 w-4" />
          </a>

          <MagneticButton
            onClick={scrollToTop}
            aria-label="Back to top"
            cursorLabel="Top"
            cursorVariant="button"
            className="ml-1 flex h-9 w-9 items-center justify-center rounded-full bg-[#064E3B] dark:bg-[#10B981] text-white dark:text-[#071510] shadow-sm hover:bg-[#059669] dark:hover:bg-[#34D399] transition-colors"
          >
            <ArrowUp className="h-4 w-4" />
          </MagneticButton>
        </div>
      </div>
    </footer>
  )
}
