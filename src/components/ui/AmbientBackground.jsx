import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

// Four cobalt light fields on a fixed stage behind the content.
// Purpose and colour limits are recorded in DESIGN.md (R-01, R-29).
export default function AmbientBackground() {
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const yTop = useTransform(scrollYProgress, [0, 1], [0, 150])
  const yMid = useTransform(scrollYProgress, [0, 1], [0, -120])
  const yBeam = useTransform(scrollYProgress, [0, 1], [0, 110])
  const yLow = useTransform(scrollYProgress, [0, 1], [0, -170])

  return (
    <div className="ambient-layer no-print pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <motion.div
        className="ambient-field ambient-field--hero"
        style={reduce ? undefined : { y: yTop }}
      />
      <motion.div
        className="ambient-field ambient-field--mid"
        style={reduce ? undefined : { y: yMid }}
      />
      <motion.div
        className="ambient-field ambient-field--beam"
        style={reduce ? undefined : { y: yBeam }}
      />
      <motion.div
        className="ambient-field ambient-field--low"
        style={reduce ? undefined : { y: yLow }}
      />
    </div>
  )
}
