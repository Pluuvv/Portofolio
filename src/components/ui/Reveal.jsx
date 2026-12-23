import { motion, useReducedMotion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import {
  REVEAL_AMOUNT,
  REVEAL_DURATION,
  REVEAL_EASE,
  REVEAL_Y,
} from '../../lib/motion'

// Scroll-triggered entrance. Under prefers-reduced-motion the content is
// rendered in its final state with no transform or delay.
export default function Reveal({
  children,
  className = '',
  delay = 0,
  y = REVEAL_Y,
  x = 0,
  as = 'div',
  amount = REVEAL_AMOUNT,
  staggerChildren,
  ...rest
}) {
  const reduce = useReducedMotion()
  const { ref, inView } = useInView({ threshold: amount, triggerOnce: true })
  const MotionTag = motion[as] || motion.div
  const hidden = reduce ? { opacity: 1, y: 0, x: 0 } : { opacity: 0, y, x }
  const show = reduce
    ? { opacity: 1, y: 0, x: 0, transition: { duration: 0 } }
    : staggerChildren
      ? {
          opacity: 1,
          y: 0,
          x: 0,
          transition: {
            duration: REVEAL_DURATION,
            ease: REVEAL_EASE,
            staggerChildren,
            delayChildren: delay,
          },
        }
      : {
          opacity: 1,
          y: 0,
          x: 0,
          transition: {
            duration: REVEAL_DURATION,
            ease: REVEAL_EASE,
            delay,
          },
        }

  const variants = { hidden, show }

  return (
    <MotionTag
      ref={ref}
      initial="hidden"
      animate={inView ? 'show' : 'hidden'}
      variants={variants}
      className={className}
      {...rest}
    >
      {children}
    </MotionTag>
  )
}
