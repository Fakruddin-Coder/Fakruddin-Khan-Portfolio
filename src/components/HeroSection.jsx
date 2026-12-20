import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowRight, Download, Mail } from 'lucide-react'
import { HERO_BADGES, PROFILE, TYPING_ROLES } from '../data/portfolioData'
import { GithubIcon, LinkedinIcon } from './SocialIcons'
import MagneticButton from './MagneticButton'

function TypewriterRole({ roles }) {
  const [roleIndex, setRoleIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = roles[roleIndex]
    let timer

    if (!deleting && text === current) {
      timer = window.setTimeout(() => setDeleting(true), 1600)
    } else if (deleting && text === '') {
      timer = window.setTimeout(() => {
        setDeleting(false)
        setRoleIndex((prev) => (prev + 1) % roles.length)
      }, 280)
    } else {
      const speed = deleting ? 45 : 85
      timer = window.setTimeout(() => {
        setText(
          deleting
            ? current.slice(0, text.length - 1)
            : current.slice(0, text.length + 1)
        )
      }, speed)
    }

    return () => window.clearTimeout(timer)
  }, [text, deleting, roleIndex, roles])

  return (
    <span className="inline-flex items-center font-bold text-[#059669] dark:text-[#10B981] text-[18px] sm:text-[20px] xl:text-[22px] leading-snug min-h-[1.7rem]">
      <span>{text}</span>
      <motion.span
        aria-hidden="true"
        animate={{ opacity: [1, 0, 1] }}
        transition={{ duration: 0.85, repeat: Infinity, ease: 'linear' }}
        className="ml-0.5 inline-block h-[1.15em] w-[2.5px] rounded-full bg-[#059669] dark:bg-[#10B981]"
      />
    </span>
  )
}

/* Balanced orbital positions resting neatly on the delicate outer ring */
const ORBIT_BADGE_POSITIONS = [
  'top-[41%] left-[21%] xl:left-[26%]',      // Badge 0: mid-left ring
  'top-[39%] right-[21%] xl:right-[26%]',    // Badge 1: mid-right ring
  'top-[60%] left-[23%] xl:left-[27%]',      // Badge 2: lower-left ring
  'top-[58%] right-[21%] xl:right-[25%]',    // Badge 3: lower-right ring
  'top-[74%] right-[30%] xl:right-[33%]',    // Badge 4: bottom-right ring
]

export default function HeroSection({ onViewWork, onHireMe, onOpenResume }) {
  const sectionRef = useRef(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const smoothX = useSpring(mouseX, { stiffness: 90, damping: 20, mass: 0.6 })
  const smoothY = useSpring(mouseY, { stiffness: 90, damping: 20, mass: 0.6 })

  const orbX = useTransform(smoothX, [-1, 1], [-22, 22])
  const orbY = useTransform(smoothY, [-1, 1], [-16, 16])
  const avatarX = useTransform(smoothX, [-1, 1], [12, -12])
  const avatarY = useTransform(smoothY, [-1, 1], [8, -8])
  const avatarRotateY = useTransform(smoothX, [-1, 1], [-4, 4])
  const leftTextX = useTransform(smoothX, [-1, 1], [-10, 10])
  const rightTextX = useTransform(smoothX, [-1, 1], [10, -10])

  const handleMouseMove = (e) => {
    const rect = sectionRef.current?.getBoundingClientRect()
    if (!rect) return
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2
    mouseX.set(Math.max(-1, Math.min(1, nx)))
    mouseY.set(Math.max(-1, Math.min(1, ny)))
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full lg:h-[100svh] lg:min-h-[680px] lg:max-h-[960px] overflow-hidden editorial-grain flex flex-col justify-between pt-20 pb-8 lg:pt-0 lg:pb-0"
    >
      {/* Ambient Emerald Atmospheric Wash */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute top-[16%] left-1/2 -translate-x-1/2 h-[620px] w-[620px] lg:h-[780px] lg:w-[780px] rounded-full bg-emerald-400/14 dark:bg-emerald-500/16 blur-[120px]" />
        <div className="absolute -bottom-24 left-[-8%] h-[360px] w-[360px] rounded-full bg-teal-300/14 dark:bg-emerald-700/12 blur-[100px]" />
        <div className="absolute top-1/3 right-[-8%] h-[380px] w-[380px] rounded-full bg-emerald-300/15 dark:bg-emerald-600/12 blur-[110px]" />
      </div>

      {/* ============================
          DESKTOP STAGE (Exact Reference Proportions)
          Single connected 100svh frame:
          - Massive glowing circular orb centered at ~56% Y
          - Dominant bold serif name flanking the character's head
          - Tall 3D character rising from bottom edge through the orb
          - Balanced left intro block & right CTA/social cluster anchored at bottom
         ============================ */}
      <div className="relative mx-auto hidden lg:block h-full w-full max-w-[1520px] px-5 xl:px-8">
        {/* Centered Luminous Circular Emerald Orb */}
        <motion.div
          style={{ x: orbX, y: orbY }}
          initial={{ scale: 0.72, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
          className="pointer-events-none absolute top-[57%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-0"
        >
          {/* Soft outer aura */}
          <div className="absolute -inset-14 rounded-full bg-emerald-400/22 dark:bg-emerald-500/24 blur-[60px] animate-orb-pulse" />
          {/* Main crisp glowing circular orb */}
          <div className="relative h-[425px] w-[425px] xl:h-[455px] xl:w-[455px] rounded-full emerald-orb-glow animate-orb-pulse" />
          {/* Delicate thin hairline orbital ring with subtle nodes */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 60, ease: 'linear', repeat: Infinity }}
            className="absolute -inset-12 rounded-full border border-[#059669]/18 dark:border-emerald-400/20"
          >
            <span className="absolute top-[14%] right-[14%] h-2 w-2 rounded-full bg-[#059669]/45 dark:bg-[#10B981]/60" />
            <span className="absolute bottom-[18%] left-[12%] h-1.5 w-1.5 rounded-full bg-[#10B981]/50" />
          </motion.div>
        </motion.div>

        {/* Refined Split Editorial Headline Framing Both Sides of Character's Head */}
        <div
          className="pointer-events-none select-none absolute inset-x-6 xl:inset-x-10 top-[20%] xl:top-[21%] z-10 grid grid-cols-12 items-baseline"
        >
          <motion.h1
            style={{ x: leftTextX }}
            initial={{ opacity: 0, x: -48 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="col-span-5 text-right pr-3 xl:pr-5 font-editorial font-bold leading-[0.94] tracking-[-0.03em] text-[#0B1914] dark:text-[#F1F8F5]"
            data-headline="first"
          >
            <span className="text-[clamp(3.1rem,5.8vw,5.75rem)]">{PROFILE.firstName}</span>
          </motion.h1>

          {/* Open center gap framed neatly around the character's head */}
          <div className="col-span-2" aria-hidden="true" />

          <motion.span
            style={{ x: rightTextX }}
            initial={{ opacity: 0, x: 48 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
            className="col-span-5 text-left pl-3 xl:pl-5 font-editorial italic font-semibold leading-[0.94] tracking-[-0.02em] text-[#059669] dark:text-[#10B981]"
          >
            <span className="text-[clamp(3.25rem,6vw,6rem)]">{PROFILE.lastName}</span>
          </motion.span>
        </div>

        {/* Taller Central Cutout 3D Portrait Grounded on Realistic Floor Shadow */}
        <motion.div
          style={{
            x: avatarX,
            y: avatarY,
            rotateY: avatarRotateY,
            transformPerspective: 1000,
          }}
          initial={{ opacity: 0, y: 46, scale: 0.93 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.95, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute bottom-5 xl:bottom-7 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center justify-end"
        >
          {/* Subtle grounded breathing motion so feet stay firmly planted */}
          <motion.img
            src="/images/hero-avatar.png"
            alt="Fakruddin Khan — stylized 3D developer portrait"
            animate={{ scaleY: [1, 1.006, 1] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: 'bottom center' }}
            className="relative z-10 h-[clamp(450px,74svh,620px)] w-auto max-w-none object-contain select-none drop-shadow-[0_18px_30px_rgba(6,78,59,0.22)] dark:drop-shadow-[0_22px_40px_rgba(0,0,0,0.58)]"
          />

          {/* Realistic dual-layer elliptical ground contact shadow under shoes */}
          <div
            aria-hidden="true"
            className="relative z-0 -mt-4 flex flex-col items-center pointer-events-none"
          >
            {/* Tight dark contact core directly beneath sneakers */}
            <div className="h-3.5 w-[170px] xl:w-[195px] rounded-full bg-[#06291D]/45 dark:bg-black/75 blur-[6px]" />
            {/* Wide soft ambient floor shadow */}
            <div className="-mt-2.5 h-5.5 w-[245px] xl:w-[285px] rounded-full bg-[#064E3B]/26 dark:bg-black/55 blur-[14px]" />
          </div>
        </motion.div>

        {/* 5 Floating Frosted Skill Badges Orbiting the Orb */}
        {HERO_BADGES.map((badge, index) => (
          <FloatingBadge
            key={badge.label}
            badge={badge}
            positionClass={ORBIT_BADGE_POSITIONS[index]}
            index={index}
            smoothX={smoothX}
            smoothY={smoothY}
          />
        ))}

        {/* LEFT ZONE: Larger, Prominent Introduction Block pushed closer to outer edge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
          className="absolute bottom-9 xl:bottom-11 left-5 xl:left-8 z-30 w-[345px] xl:w-[430px] text-left"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/12 dark:bg-emerald-500/18 px-3.5 py-1.5 mb-3.5 border border-[#059669]/24">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#059669] dark:bg-[#10B981]" />
            </span>
            <span className="text-[11.5px] font-bold tracking-[0.15em] text-[#064E3B] dark:text-emerald-300 uppercase">
              {PROFILE.availability}
            </span>
          </div>

          <p className="text-[20px] xl:text-[23px] font-extrabold tracking-[-0.02em] leading-[1.2] text-[#0B1914] dark:text-[#F1F8F5]">
            {PROFILE.studentTitle}
          </p>

          <div className="mt-1.5">
            <TypewriterRole roles={TYPING_ROLES} />
          </div>

          <p className="mt-3 text-[15.5px] xl:text-[16.5px] leading-[1.6] text-[#3B524A] dark:text-[#AEC2BA]">
            {PROFILE.heroSubtitle}
          </p>
        </motion.div>

        {/* RIGHT ZONE: Larger CTA & Social Links Cluster pushed closer to outer edge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="absolute bottom-9 xl:bottom-11 right-5 xl:right-8 z-30 flex flex-col items-end gap-3.5 w-[355px] xl:w-[420px]"
        >
          <div className="flex flex-wrap items-center justify-end gap-3">
            <MagneticButton
              onClick={onViewWork}
              cursorLabel="View"
              cursorVariant="button"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#059669] hover:bg-[#047857] dark:bg-[#10B981] dark:hover:bg-[#34D399] px-7 py-3.5 text-[15.5px] font-bold text-white dark:text-[#071510] shadow-[0_16px_36px_-10px_rgba(5,150,105,0.7)] transition-colors whitespace-nowrap"
            >
              <span>View my work</span>
              <ArrowRight className="h-4.5 w-4.5 transition-transform group-hover:translate-x-0.5" />
            </MagneticButton>

            <MagneticButton
              onClick={onOpenResume}
              cursorLabel="Resume"
              cursorVariant="button"
              className="inline-flex items-center gap-2 rounded-full border border-[#064E3B]/24 dark:border-emerald-400/30 bg-white/90 dark:bg-[#141C19]/90 hover:border-[#059669] hover:bg-emerald-50 dark:hover:bg-[#1A2822] px-6.5 py-3.5 text-[15.5px] font-bold text-[#064E3B] dark:text-emerald-200 shadow-[0_10px_26px_-12px_rgba(6,78,59,0.22)] backdrop-blur-md transition-colors whitespace-nowrap"
            >
              <Download className="h-4 w-4" />
              <span>Resume</span>
            </MagneticButton>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2.5">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              data-cursor="link"
              data-cursor-label="GitHub"
              className="inline-flex items-center gap-2 rounded-full border border-[#064E3B]/15 dark:border-emerald-400/22 bg-white/92 dark:bg-[#141C19]/92 hover:border-[#059669]/60 hover:text-[#059669] dark:hover:text-[#34D399] px-5 py-2.5 text-[14px] font-semibold text-[#0B1914] dark:text-[#ECFDF5] shadow-[0_8px_22px_-10px_rgba(6,78,59,0.22)] backdrop-blur-md transition-all"
            >
              <GithubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              data-cursor="link"
              data-cursor-label="LinkedIn"
              className="inline-flex items-center gap-2 rounded-full border border-[#064E3B]/15 dark:border-emerald-400/22 bg-white/92 dark:bg-[#141C19]/92 hover:border-[#059669]/60 hover:text-[#059669] dark:hover:text-[#34D399] px-5 py-2.5 text-[14px] font-semibold text-[#0B1914] dark:text-[#ECFDF5] shadow-[0_8px_22px_-10px_rgba(6,78,59,0.22)] backdrop-blur-md transition-all"
            >
              <LinkedinIcon className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>

            <button
              type="button"
              onClick={onHireMe}
              data-cursor="button"
              data-cursor-label="Email"
              className="inline-flex items-center gap-2 rounded-full border border-[#064E3B]/15 dark:border-emerald-400/22 bg-white/92 dark:bg-[#141C19]/92 hover:border-[#059669]/60 hover:text-[#059669] dark:hover:text-[#34D399] px-5 py-2.5 text-[14px] font-semibold text-[#0B1914] dark:text-[#ECFDF5] shadow-[0_8px_22px_-10px_rgba(6,78,59,0.22)] backdrop-blur-md transition-all"
            >
              <Mail className="h-4 w-4" />
              <span>Contact</span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* ============================
          MOBILE / TABLET LAYOUT (< lg)
          Clean editorial vertical flow with zero overlap
         ============================ */}
      <div className="relative mx-auto flex w-full max-w-2xl flex-col items-center px-4 sm:px-6 lg:hidden">
        {/* Stacked Headline */}
        <div className="relative z-10 text-center pt-4 select-none">
          <h1 className="font-editorial text-[clamp(3rem,12vw,5rem)] font-bold leading-[0.9] tracking-[-0.03em] text-[#0B1914] dark:text-[#F1F8F5]">
            {PROFILE.firstName}{' '}
            <span className="italic font-semibold text-[#059669] dark:text-[#10B981]">
              {PROFILE.lastName}
            </span>
          </h1>
        </div>

        {/* Glowing Orb + Tall Character with Ground Shadow */}
        <div className="relative mt-2 flex w-full flex-col items-center justify-end h-[410px] sm:h-[475px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[270px] w-[270px] sm:h-[330px] sm:w-[330px] rounded-full emerald-orb-glow animate-orb-pulse"
          />
          <motion.img
            src="/images/hero-avatar.png"
            alt="Fakruddin Khan — stylized 3D developer portrait"
            animate={{ scaleY: [1, 1.006, 1] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: 'bottom center' }}
            className="relative z-10 h-[395px] sm:h-[460px] w-auto object-contain select-none drop-shadow-[0_16px_26px_rgba(6,78,59,0.22)]"
          />
          <div
            aria-hidden="true"
            className="relative z-0 -mt-4 flex flex-col items-center pointer-events-none"
          >
            <div className="h-2.5 w-[115px] sm:w-[135px] rounded-full bg-[#06291D]/45 dark:bg-black/75 blur-[5px]" />
            <div className="-mt-2 h-4.5 w-[165px] sm:w-[195px] rounded-full bg-[#064E3B]/25 dark:bg-black/50 blur-[11px]" />
          </div>
        </div>

        {/* Intro + Buttons Card */}
        <div className="relative z-20 mt-4 w-full rounded-3xl border border-[#064E3B]/10 dark:border-emerald-400/14 bg-white/80 dark:bg-[#141C19]/80 p-5 sm:p-6 backdrop-blur-md text-left">
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/12 dark:bg-emerald-500/18 px-3 py-1 mb-2.5 border border-[#059669]/22">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#059669] dark:bg-[#10B981]" />
            </span>
            <span className="text-[10.5px] font-bold tracking-[0.14em] text-[#064E3B] dark:text-emerald-300 uppercase">
              {PROFILE.availability}
            </span>
          </div>

          <p className="text-[19px] font-extrabold text-[#0B1914] dark:text-[#F1F8F5]">
            {PROFILE.studentTitle}
          </p>
          <div className="mt-1">
            <TypewriterRole roles={TYPING_ROLES} />
          </div>
          <p className="mt-2 text-[14.5px] leading-relaxed text-[#435A52] dark:text-[#A9BCB4]">
            {PROFILE.heroSubtitle}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              onClick={onViewWork}
              className="inline-flex items-center gap-2 rounded-full bg-[#059669] dark:bg-[#10B981] px-6 py-3 text-[14px] font-bold text-white dark:text-[#071510]"
            >
              <span>View my work</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 rounded-full border border-[#064E3B]/24 dark:border-emerald-400/28 bg-white dark:bg-[#0D1311] px-5 py-3 text-[14px] font-bold text-[#064E3B] dark:text-emerald-200"
            >
              <Download className="h-4 w-4" />
              <span>Resume</span>
            </button>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#064E3B]/14 dark:border-emerald-400/20 bg-white dark:bg-[#0D1311] px-4 py-2 text-[12.5px] font-semibold text-[#0B1914] dark:text-[#ECFDF5]"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#064E3B]/14 dark:border-emerald-400/20 bg-white dark:bg-[#0D1311] px-4 py-2 text-[12.5px] font-semibold text-[#0B1914] dark:text-[#ECFDF5]"
            >
              <LinkedinIcon className="h-3.5 w-3.5" />
              <span>LinkedIn</span>
            </a>
            <button
              type="button"
              onClick={onHireMe}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#064E3B]/14 dark:border-emerald-400/20 bg-white dark:bg-[#0D1311] px-4 py-2 text-[12.5px] font-semibold text-[#0B1914] dark:text-[#ECFDF5]"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Contact</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

function FloatingBadge({ badge, positionClass, index, smoothX, smoothY }) {
  const bx = useTransform(smoothX, [-1, 1], [-badge.parallax, badge.parallax])
  const by = useTransform(smoothY, [-1, 1], [-badge.parallax * 0.65, badge.parallax * 0.65])
  const tilt = useTransform(smoothX, [-1, 1], [-4, 4])

  return (
    <motion.div
      style={{ x: bx, y: by, rotate: tilt }}
      initial={{ opacity: 0, scale: 0.75, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.45 + index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className={`pointer-events-none absolute z-30 ${positionClass}`}
    >
      <motion.div
        animate={{ y: [0, badge.floatY, 0] }}
        transition={{
          duration: 4.2 + index * 0.55,
          delay: badge.floatDelay,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="flex items-center gap-2 rounded-full border border-emerald-950/10 dark:border-emerald-400/22 bg-white/90 dark:bg-[#141C19]/90 px-3.5 py-1.5 text-[12px] font-semibold text-[#0B1914] dark:text-[#ECFDF5] shadow-[0_12px_28px_-8px_rgba(6,78,59,0.22)] dark:shadow-[0_12px_28px_-8px_rgba(0,0,0,0.5)] backdrop-blur-xl whitespace-nowrap"
      >
        <span className="h-2 w-2 rounded-full bg-[#10B981] shadow-[0_0_8px_rgba(16,185,129,0.9)]" />
        <span>{badge.label}</span>
      </motion.div>
    </motion.div>
  )
}
