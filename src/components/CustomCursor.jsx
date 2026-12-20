import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion'

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [pressed, setPressed] = useState(false)
  const [cursorState, setCursorState] = useState({ variant: 'default', label: '' })

  const rawX = useMotionValue(-100)
  const rawY = useMotionValue(-100)

  // Dot tracks tightly; outer ring trails softly
  const dotX = useSpring(rawX, { stiffness: 900, damping: 42, mass: 0.2 })
  const dotY = useSpring(rawY, { stiffness: 900, damping: 42, mass: 0.2 })

  const ringX = useSpring(rawX, { stiffness: 210, damping: 24, mass: 0.55 })
  const ringY = useSpring(rawY, { stiffness: 210, damping: 24, mass: 0.55 })

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine) and (hover: hover)')
    const checkPointer = () => {
      const ok = finePointer.matches && window.innerWidth >= 768
      setEnabled(ok)
      document.body.classList.toggle('has-custom-cursor', ok)
    }
    checkPointer()
    finePointer.addEventListener?.('change', checkPointer)
    window.addEventListener('resize', checkPointer)

    return () => {
      document.body.classList.remove('has-custom-cursor')
      finePointer.removeEventListener?.('change', checkPointer)
      window.removeEventListener('resize', checkPointer)
    }
  }, [])

  useEffect(() => {
    if (!enabled) return

    let currentTargetEl = null

    const handleMove = (e) => {
      setVisible(true)
      const target = e.target?.closest?.('[data-cursor], a, button, [role="button"]')

      if (target) {
        currentTargetEl = target
        const variant = target.getAttribute('data-cursor') || (target.tagName === 'A' ? 'link' : 'button')
        const label = target.getAttribute('data-cursor-label') || ''
        setCursorState({ variant, label })

        // Subtle magnetic snap for buttons/nav items
        if (variant === 'button' || variant === 'nav') {
          const rect = target.getBoundingClientRect()
          const cx = rect.left + rect.width / 2
          const cy = rect.top + rect.height / 2
          const pullX = e.clientX + (cx - e.clientX) * 0.14
          const pullY = e.clientY + (cy - e.clientY) * 0.14
          rawX.set(pullX)
          rawY.set(pullY)
          return
        }
      } else if (currentTargetEl) {
        currentTargetEl = null
        setCursorState({ variant: 'default', label: '' })
      }

      rawX.set(e.clientX)
      rawY.set(e.clientY)
    }

    const handleLeave = () => setVisible(false)
    const handleEnter = () => setVisible(true)
    const handleDown = () => setPressed(true)
    const handleUp = () => setPressed(false)

    window.addEventListener('mousemove', handleMove, { passive: true })
    document.addEventListener('mouseleave', handleLeave)
    document.addEventListener('mouseenter', handleEnter)
    window.addEventListener('mousedown', handleDown)
    window.addEventListener('mouseup', handleUp)

    return () => {
      window.removeEventListener('mousemove', handleMove)
      document.removeEventListener('mouseleave', handleLeave)
      document.removeEventListener('mouseenter', handleEnter)
      window.removeEventListener('mousedown', handleDown)
      window.removeEventListener('mouseup', handleUp)
    }
  }, [enabled, rawX, rawY])

  if (!enabled) return null

  const hasLabel = Boolean(cursorState.label)
  const isCard = cursorState.variant === 'card'
  const isInteractive = cursorState.variant !== 'default'

  const ringSize = pressed
    ? 34
    : isCard || hasLabel
      ? 78
      : isInteractive
        ? 54
        : 38

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
      aria-hidden="true"
    >
      {/* Trailing blurred ring / morphing label pill */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: ringSize,
          height: ringSize,
          opacity: visible ? 1 : 0,
          backgroundColor:
            isCard || (hasLabel && cursorState.variant !== 'default')
              ? 'rgba(5, 150, 105, 0.92)'
              : isInteractive
                ? 'rgba(16, 185, 129, 0.16)'
                : 'rgba(16, 185, 129, 0.08)',
          borderColor:
            isCard || hasLabel
              ? 'rgba(110, 231, 183, 0.7)'
              : isInteractive
                ? 'rgba(5, 150, 105, 0.72)'
                : 'rgba(5, 150, 105, 0.48)',
        }}
        transition={{ type: 'spring', stiffness: 360, damping: 28, mass: 0.45 }}
        className="fixed top-0 left-0 flex items-center justify-center rounded-full border backdrop-blur-[4px] shadow-[0_0_24px_rgba(16,185,129,0.28)]"
      >
        <AnimatePresence mode="wait">
          {hasLabel && (
            <motion.span
              key={cursorState.label}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.16 }}
              className="select-none text-[10px] font-bold uppercase tracking-[0.12em] text-white whitespace-nowrap px-1"
            >
              {cursorState.label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Small solid emerald dot */}
      <motion.div
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: visible ? (hasLabel ? 0 : pressed ? 0.65 : isInteractive ? 1.25 : 1) : 0,
          opacity: visible ? (hasLabel ? 0 : 1) : 0,
        }}
        transition={{ duration: 0.16 }}
        className="fixed top-0 left-0 h-2.5 w-2.5 rounded-full bg-[#059669] dark:bg-[#10B981] shadow-[0_0_12px_rgba(16,185,129,0.75)]"
      />
    </div>
  )
}
