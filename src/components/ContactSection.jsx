import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Mail,
  MapPin,
  Copy,
  Check,
  ArrowUpRight,
  Clock,
} from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './SocialIcons'
import { PROFILE } from '../data/portfolioData'

const CONTACT_CARDS = [
  {
    id: 'email',
    label: 'Email',
    value: PROFILE.email,
    copyValue: PROFILE.email,
    href: `mailto:${PROFILE.email}`,
    icon: Mail,
    badge: 'Direct',
  },
  {
    id: 'github',
    label: 'GitHub',
    value: `github.com/${PROFILE.githubHandle}`,
    copyValue: PROFILE.githubUrl,
    href: PROFILE.githubUrl,
    icon: GithubIcon,
    badge: 'Code',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'Connect with Fakruddin',
    copyValue: PROFILE.linkedinUrl,
    href: PROFILE.linkedinUrl,
    icon: LinkedinIcon,
    badge: 'Network',
  },
  {
    id: 'location',
    label: 'Location',
    value: PROFILE.location,
    copyValue: PROFILE.location,
    href: null,
    icon: MapPin,
    badge: 'IST (UTC+5:30)',
  },
]

export default function ContactSection({ onNotify }) {
  const [copiedId, setCopiedId] = useState(null)

  const handleCopy = async (card) => {
    try {
      await navigator.clipboard.writeText(card.copyValue)
      setCopiedId(card.id)
      onNotify?.(`Copied ${card.label}: ${card.copyValue}`)
      setTimeout(() => setCopiedId((prev) => (prev === card.id ? null : prev)), 2000)
    } catch {
      onNotify?.(`${card.label}: ${card.copyValue}`)
    }
  }

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-10 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-10">
        {/* Left: Editorial Heading & Copy-to-Clipboard Info Cards */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#059669] dark:text-[#10B981] mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-[#059669] dark:bg-[#10B981]" />
            <span>Say Hello</span>
          </div>

          <h2 className="font-editorial text-[clamp(2.45rem,5.1vw,4.2rem)] font-semibold leading-[1.01] tracking-[-0.028em] text-[#0B1914] dark:text-[#F1F8F5] max-w-xl">
            Let&apos;s make your next project{' '}
            <span className="italic font-medium text-[#059669] dark:text-[#10B981]">
              unforgettable
            </span>
          </h2>

          <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-[#435A52] dark:text-[#A9BCB4]">
            Tell me a little about your project, internship role, or collaboration idea. Tap any card below to copy instantly.
          </p>

          {/* 2x2 Copy-to-Clipboard Info Grid */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CONTACT_CARDS.map((card) => {
              const Icon = card.icon
              const isCopied = copiedId === card.id
              return (
                <motion.div
                  key={card.id}
                  whileHover={{ y: -3 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                  className="group relative rounded-[22px] border border-[#064E3B]/10 dark:border-emerald-400/15 bg-white dark:bg-[#141C19] p-5 shadow-[0_8px_28px_-18px_rgba(6,78,59,0.18)] dark:shadow-none transition-all duration-300 hover:border-[#059669]/45 dark:hover:border-emerald-400/45"
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 dark:bg-emerald-500/15 text-[#059669] dark:text-[#34D399]">
                      <Icon className="h-4 w-4" />
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => handleCopy(card)}
                        aria-label={`Copy ${card.label}`}
                        data-cursor="button"
                        data-cursor-label={isCopied ? 'Copied' : 'Copy'}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-[#064E3B]/12 dark:border-emerald-400/18 bg-[#F4F9F6] dark:bg-[#0D1311] text-[#355247] dark:text-emerald-200 transition-colors hover:border-[#059669] hover:bg-[#059669] hover:text-white dark:hover:bg-[#10B981] dark:hover:text-[#071510]"
                      >
                        {isCopied ? (
                          <Check className="h-3.5 w-3.5" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                      {card.href && (
                        <a
                          href={card.href}
                          target={card.href.startsWith('http') ? '_blank' : undefined}
                          rel={card.href.startsWith('http') ? 'noreferrer' : undefined}
                          aria-label={`Open ${card.label}`}
                          data-cursor="link"
                          data-cursor-label="Open"
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-[#064E3B]/12 dark:border-emerald-400/18 bg-[#F4F9F6] dark:bg-[#0D1311] text-[#355247] dark:text-emerald-200 transition-colors hover:border-[#059669] hover:bg-[#059669] hover:text-white dark:hover:bg-[#10B981] dark:hover:text-[#071510]"
                        >
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>

                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#6A8078] dark:text-[#768D84]">
                    {card.label} •{' '}
                    <span className="text-[#059669] dark:text-[#10B981]">
                      {isCopied ? 'Copied!' : card.badge}
                    </span>
                  </p>
                  <button
                    onClick={() => handleCopy(card)}
                    className="mt-1 block w-full text-left text-[14px] sm:text-[14.5px] font-bold text-[#0B1914] dark:text-[#F1F8F5] truncate hover:text-[#059669] dark:hover:text-[#34D399] transition-colors"
                  >
                    {card.value}
                  </button>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* Right: Cutout Portrait + Floating "Replies within a day" Badge */}
        <motion.div
          initial={{ opacity: 0, x: 28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 relative flex items-end justify-center pt-6 lg:pt-0"
        >
          {/* Soft emerald backdrop circle */}
          <motion.div
            aria-hidden="true"
            animate={{ scale: [1, 1.08, 1], opacity: [0.85, 1, 0.85] }}
            transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-6 left-1/2 -translate-x-1/2 h-[290px] w-[290px] sm:h-[360px] sm:w-[360px] rounded-full bg-gradient-to-t from-emerald-500/20 via-emerald-400/14 to-transparent dark:from-emerald-500/24 dark:via-emerald-500/10 blur-[36px]"
          />

          <div className="relative flex flex-col items-center">
            <motion.img
              src="/images/contact-avatar.png"
              alt="Fakruddin Khan available to chat"
              animate={{
                y: [0, -7, 0],
                rotate: [0.6, -0.8, 0.6],
                scale: [1, 1.012, 1],
              }}
              transition={{
                duration: 5.8,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{ transformOrigin: 'bottom center' }}
              className="relative z-10 h-[320px] sm:h-[400px] lg:h-[430px] w-auto object-contain select-none drop-shadow-[0_24px_38px_rgba(6,78,59,0.22)] dark:drop-shadow-[0_24px_45px_rgba(0,0,0,0.6)] will-change-transform"
            />

            {/* Floating "Replies within a day" Badge */}
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-20 -mt-10 sm:-mt-14 self-start sm:ml-[-18px] flex items-center gap-3 rounded-2xl border border-[#064E3B]/12 dark:border-emerald-400/24 bg-white/95 dark:bg-[#141C19]/95 px-5 py-3 shadow-[0_18px_40px_-14px_rgba(6,78,59,0.28)] backdrop-blur-xl"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/12 dark:bg-emerald-500/20 text-[#059669] dark:text-[#34D399]">
                <Clock className="h-4 w-4" />
              </span>
              <div className="leading-tight">
                <p className="text-[13px] font-bold text-[#0B1914] dark:text-[#F1F8F5] whitespace-nowrap">
                  {PROFILE.responseNote}
                </p>
                <p className="text-[11px] font-medium text-[#6A8078] dark:text-[#8DA59B]">
                  {PROFILE.responseSubnote}
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
