import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, GraduationCap } from 'lucide-react'
import { PROFILE, STATS } from '../data/portfolioData'
import MagneticButton from './MagneticButton'

function AnimatedCounter({ value, suffix = '', raw = false }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.5 })
  const [display, setDisplay] = useState(raw ? value - 20 : 0)

  useEffect(() => {
    if (!isInView) return
    const start = raw ? value - 20 : 0
    const duration = 1200
    const startTime = performance.now()

    let raf
    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.round(start + (value - start) * eased))
      if (progress < 1) {
        raf = requestAnimationFrame(tick)
      }
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [isInView, value, raw])

  return (
    <span ref={ref}>
      {display}
      {suffix && (
        <span className="text-[#059669] dark:text-[#10B981] ml-0.5">{suffix}</span>
      )}
    </span>
  )
}

export default function AboutSection({ onMoreAbout }) {
  return (
    <section
      id="about"
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-10 overflow-hidden"
    >
      {/* Ambient background orb */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/4 -translate-y-1/2 h-[420px] w-[420px] rounded-full bg-emerald-400/10 dark:bg-emerald-500/12 blur-[120px]"
      />

      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-16">
        {/* Left: Circular Emerald Orb Frame with Portrait + Floating Badge */}
        <motion.div
          initial={{ opacity: 0, x: -32, scale: 0.94 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 flex justify-center"
        >
          <div className="relative flex items-center justify-center">
            {/* Soft radial glowing halo */}
            <div
              aria-hidden="true"
              className="absolute -inset-6 sm:-inset-8 rounded-full bg-gradient-to-tr from-[#059669]/35 via-[#10B981]/25 to-emerald-200/20 dark:from-[#10B981]/30 dark:via-[#059669]/20 blur-[48px] animate-orb-pulse"
            />

            {/* Orbit dashed ring */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 54, ease: 'linear', repeat: Infinity }}
              className="absolute -inset-4 sm:-inset-5 rounded-full border border-dashed border-[#059669]/30 dark:border-emerald-400/28 pointer-events-none"
            />

            {/* Circular Portrait Container */}
            <div className="relative h-[280px] w-[280px] sm:h-[350px] sm:w-[350px] lg:h-[385px] lg:w-[385px] rounded-full p-2.5 bg-gradient-to-br from-[#10B981] via-[#059669] to-[#064E3B] shadow-[0_28px_65px_-20px_rgba(5,150,105,0.48)]">
              <div className="h-full w-full overflow-hidden rounded-full bg-[#064E3B] ring-2 ring-white/40 dark:ring-emerald-200/25">
                <img
                  src="/images/about-portrait.jpg"
                  alt="Fakruddin Khan portrait"
                  className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>

            {/* Floating Available Pill (top right) */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-1 -right-2 sm:top-4 sm:-right-6 flex items-center gap-2 rounded-full border border-[#064E3B]/12 dark:border-emerald-400/24 bg-white/92 dark:bg-[#141C19]/92 px-3.5 py-2 shadow-[0_12px_28px_-10px_rgba(6,78,59,0.22)] backdrop-blur-xl"
            >
              <span className="h-2 w-2 rounded-full bg-[#10B981] shadow-[0_0_8px_#10B981]" />
              <span className="text-[11.5px] font-bold text-[#0B1914] dark:text-[#ECFDF5] whitespace-nowrap">
                Open to Internships
              </span>
            </motion.div>

            {/* Floating College Badge (bottom left) */}
            <motion.div
              animate={{ y: [0, 7, 0] }}
              transition={{ duration: 5.2, delay: 0.6, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-3 -left-2 sm:bottom-3 sm:-left-6 flex items-center gap-2.5 rounded-2xl border border-[#064E3B]/12 dark:border-emerald-400/24 bg-white/94 dark:bg-[#141C19]/94 px-4 py-2.5 shadow-[0_16px_34px_-12px_rgba(6,78,59,0.26)] backdrop-blur-xl"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#059669]/12 dark:bg-[#10B981]/18 text-[#059669] dark:text-[#34D399]">
                <GraduationCap className="h-4 w-4" />
              </span>
              <div className="leading-tight">
                <p className="text-[11.5px] font-bold text-[#0B1914] dark:text-[#F1F8F5] whitespace-nowrap">
                  {PROFILE.college}
                </p>
                <p className="text-[10.5px] font-medium text-[#566E65] dark:text-[#8DA59B]">
                  B.Tech Computer Engg. • {PROFILE.university}
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Right: Editorial Heading, Bio, Animated Counters & CTA */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#059669] dark:text-[#10B981] mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-[#059669] dark:bg-[#10B981]" />
            <span>About Me</span>
          </div>

          <h2 className="font-editorial text-[clamp(2.2rem,4.5vw,3.65rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-[#0B1914] dark:text-[#F1F8F5]">
            From curiosity to real-world systems —{' '}
            <span className="italic font-medium text-[#059669] dark:text-[#10B981]">
              one build at a time.
            </span>
          </h2>

          <p className="mt-5 text-[15.5px] leading-[1.72] text-[#435A52] dark:text-[#A9BCB4] max-w-2xl">
            I&apos;m <strong className="font-semibold text-[#0B1914] dark:text-white">Fakruddin Khan</strong>, a B.Tech Computer Engineering student at{' '}
            <span className="font-medium text-[#064E3B] dark:text-emerald-300">
              Sanjivani College of Engineering (SPPU)
            </span>
            , passionate about building software, embedded hardware, and full-stack platforms. Whether it&apos;s optimizing EV charging loads with FastAPI and QAOA, wiring live aquarium sensors to an ESP32, or engineering database-driven booking systems with MySQL triggers and stored procedures — I love turning complex ideas into clean, dependable products.
          </p>

          {/* Animated Counter Stats Row */}
          <div className="mt-9 grid grid-cols-2 sm:grid-cols-4 gap-6 border-y border-[#064E3B]/10 dark:border-emerald-400/14 py-7">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <p className="font-editorial text-[34px] sm:text-[40px] font-semibold leading-none tracking-tight text-[#0B1914] dark:text-[#F1F8F5]">
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    raw={stat.raw}
                  />
                </p>
                <p className="mt-2 text-[12px] font-medium text-[#566E65] dark:text-[#8DA59B]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <MagneticButton
              onClick={onMoreAbout}
              cursorLabel="Explore"
              cursorVariant="button"
              className="group inline-flex items-center gap-2 rounded-full border border-[#064E3B]/20 dark:border-emerald-400/28 bg-white dark:bg-[#141C19] hover:border-[#059669] hover:bg-[#059669] hover:text-white dark:hover:bg-[#10B981] dark:hover:text-[#071510] px-6 py-3 text-[13.5px] font-semibold text-[#0B1914] dark:text-[#ECFDF5] shadow-sm transition-all duration-300"
            >
              <span>More about me</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </MagneticButton>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
