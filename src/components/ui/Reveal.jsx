import { motion, useReducedMotion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

// Scroll-triggered entrance. Under prefers-reduced-motion the content is
// rendered in its final state with no transform or delay.
export default function Reveal({
  children,
  className = '',
  delay = 0,
  y = 22,
  x = 0,
  as = 'div',
  amount = 0.15,
  ...rest
}) {
  const reduce = useReducedMotion()
  const { ref, inView } = useInView({ threshold: amount, triggerOnce: true })
  const MotionTag = motion[as] || motion.div
  const hidden = reduce ? { opacity: 1, y: 0, x: 0 } : { opacity: 0, y, x }

  return (
    <MotionTag
      ref={ref}
      initial={hidden}
      animate={inView ? { opacity: 1, y: 0, x: 0 } : hidden}
      transition={{
        duration: reduce ? 0 : 0.55,
        delay: reduce ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
      {...rest}
    >
      {children}
    </MotionTag>
  )
}
