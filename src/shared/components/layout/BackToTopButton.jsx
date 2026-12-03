import { useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { useReducedMotionPreference } from '../../hooks/useReducedMotionPreference.js'

export function BackToTopButton() {
  const [visible, setVisible] = useState(false)
  const reducedMotion = useReducedMotionPreference()
  const { scrollY, scrollYProgress } = useScroll()

  useMotionValueEvent(scrollY, 'change', (position) => {
    const nextVisible = position > 120
    setVisible((current) => current === nextVisible ? current : nextVisible)
  })

  return (
    <AnimatePresence>
      {visible ? (
        <motion.a
          className="back-to-top"
          href="#home"
          aria-label="Back to top"
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
          transition={{ duration: reducedMotion ? 0 : 0.18, ease: 'easeOut' }}
        >
          {/* Scroll indicator: the ring fills as the page scrolls (replaces the hidden browser scrollbar). */}
          <svg className="back-to-top__progress" viewBox="0 0 100 100" aria-hidden="true">
            <circle className="back-to-top__progress-track" cx="50" cy="50" r="46" />
            <motion.circle className="back-to-top__progress-value" cx="50" cy="50" r="46" style={{ pathLength: scrollYProgress }} />
          </svg>
          <ArrowUp aria-hidden="true" size={20} strokeWidth={2} />
          <span>TOP</span>
        </motion.a>
      ) : null}
    </AnimatePresence>
  )
}
