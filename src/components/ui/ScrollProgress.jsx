import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'

// Reading-position indicator pinned to the top edge of the viewport.
export default function ScrollProgress() {
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const smooth = useSpring(scrollYProgress, { stiffness: 150, damping: 28, restDelta: 0.001 })

  return (
    <motion.div
      className="scroll-progress no-print"
      style={{ scaleX: reduce ? scrollYProgress : smooth }}
      aria-hidden="true"
    />
  )
}
