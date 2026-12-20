import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { GithubIcon } from './SocialIcons'
import { PROFILE } from '../data/portfolioData'
import MagneticButton from './MagneticButton'

export default function ContactBanner({ onStartProject }) {
  return (
    <section className="px-4 sm:px-6 lg:px-10 py-6 sm:py-10">
      <motion.div
        initial={{ opacity: 0, y: 32, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto max-w-7xl overflow-hidden rounded-[34px] sm:rounded-[40px] bg-gradient-to-br from-[#064E3B] via-[#059669] to-[#10B981] text-white shadow-[0_32px_70px_-24px_rgba(5,150,105,0.5)]"
      >
        {/* Decorative ambient glow circles */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-emerald-200/20 blur-[80px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 right-1/4 h-80 w-80 rounded-full bg-teal-300/25 blur-[90px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: 'radial-gradient(#FFFFFF 1px, transparent 1px)',
            backgroundSize: '22px 22px',
          }}
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-6 px-7 pt-10 pb-0 sm:px-12 sm:pt-12 lg:px-16 lg:py-0 lg:min-h-[340px]">
          {/* Left Copy & Buttons */}
          <div className="lg:col-span-7 lg:py-14">
            <h2 className="font-editorial text-[clamp(2.25rem,4.6vw,3.95rem)] font-semibold leading-[1.03] tracking-[-0.025em] text-white max-w-xl">
              Let&apos;s build something amazing{' '}
              <span className="italic font-medium text-emerald-100">
                together
              </span>
            </h2>
            <p className="mt-4 max-w-lg text-[15px] sm:text-[16px] leading-relaxed text-emerald-50/90">
              Have an idea for a full-stack web app, IoT hardware build, or AI/ML prototype? Tell me what you&apos;re working on — let&apos;s bring it to life.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <MagneticButton
                onClick={onStartProject}
                cursorLabel="Let's go"
                cursorVariant="button"
                className="group inline-flex items-center gap-2 rounded-full bg-white hover:bg-emerald-50 px-6 py-3 text-[13.5px] font-bold text-[#064E3B] shadow-[0_14px_30px_-10px_rgba(6,78,59,0.45)] transition-colors"
              >
                <span>Start a project</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </MagneticButton>

              <MagneticButton
                as="a"
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                cursorLabel="Explore"
                cursorVariant="button"
                className="inline-flex items-center gap-2 rounded-full border border-white/38 bg-white/12 hover:bg-white/22 px-6 py-3 text-[13.5px] font-semibold text-white backdrop-blur-md transition-colors"
              >
                <GithubIcon className="h-4 w-4" />
                <span>GitHub / LinkedIn</span>
              </MagneticButton>
            </div>
          </div>

          {/* Right Cutout Portrait */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end self-end">
            <motion.div
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex items-end justify-center"
            >
              <motion.img
                src="/images/contact-avatar.png"
                alt="Fakruddin Khan waving hello"
                animate={{
                  y: [0, -6, 0],
                  rotate: [-0.6, 0.8, -0.6],
                  scale: [1, 1.012, 1],
                }}
                transition={{
                  duration: 5.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                style={{ transformOrigin: 'bottom center' }}
                className="h-[250px] sm:h-[300px] lg:h-[345px] w-auto object-contain object-bottom select-none drop-shadow-[0_18px_36px_rgba(6,40,28,0.45)] will-change-transform"
              />
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
