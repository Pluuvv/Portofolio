import { motion, useReducedMotion } from 'framer-motion'

const levelStyles = {
  Advanced: {
    badgeBg: 'rgba(59,130,246,0.16)',
    badgeBorder: 'rgba(59,130,246,0.35)',
    badgeText: '#60A5FA',
  },
  Intermediate: {
    badgeBg: 'rgba(255,255,255,0.06)',
    badgeBorder: 'rgba(255,255,255,0.14)',
    badgeText: '#D1D5DB',
  },
  Beginner: {
    badgeBg: 'transparent',
    badgeBorder: 'rgba(255,255,255,0.18)',
    badgeText: '#A1A1AA',
  },
}

export default function SkillChip({ name, level, index = 0 }) {
  const reduce = useReducedMotion()
  const styles = levelStyles[level] || levelStyles.Intermediate

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, scale: 0.85 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: reduce ? 0 : 0.3, delay: reduce ? 0 : index * 0.04 }}
      whileHover={reduce ? undefined : { scale: 1.03, y: -2 }}
      className="inline-flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium cursor-default bg-white/[0.06] border border-white/10"
    >
      <span className="text-[#F3F4F6]">{name}</span>
      {level && (
        <span
          className="text-xs px-1.5 py-0.5 rounded-md font-medium"
          style={{
            background: styles.badgeBg,
            border: `1px solid ${styles.badgeBorder}`,
            color: styles.badgeText,
          }}
        >
          {level}
        </span>
      )}
    </motion.div>
  )
}
