import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import SkillChip from '../ui/SkillChip'
import { skillCategories } from '../../data/skills'

const legendStyles = {
  Advanced: {
    bg: 'rgba(59,130,246,0.16)',
    border: 'rgba(59,130,246,0.35)',
    text: '#60A5FA',
  },
  Intermediate: {
    bg: 'rgba(255,255,255,0.06)',
    border: 'rgba(255,255,255,0.14)',
    text: '#D1D5DB',
  },
  Beginner: {
    bg: 'transparent',
    border: 'rgba(255,255,255,0.18)',
    text: '#A1A1AA',
  },
}

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('data')
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })
  const tabRefs = useRef([])
  const current = skillCategories.find(c => c.id === activeCategory) ?? skillCategories[0]

  const handleTabKeyDown = (e, index) => {
    const last = skillCategories.length - 1
    let nextIndex = null
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') nextIndex = index === last ? 0 : index + 1
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') nextIndex = index === 0 ? last : index - 1
    if (e.key === 'Home') nextIndex = 0
    if (e.key === 'End') nextIndex = last
    if (nextIndex === null) return
    e.preventDefault()
    setActiveCategory(skillCategories[nextIndex].id)
    tabRefs.current[nextIndex]?.focus()
  }

  return (
    <section id="skills" className="section-padding relative" aria-label="Skills section">
      <div className="max-w-7xl mx-auto px-6">
        {/* Compact header: the sidebar plus panel below carries the hierarchy */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-3 mb-10"
        >
          <span className="section-label">Expertise</span>
          <h2 className="section-title font-display">
            Skills &amp; <span className="text-accent">technologies</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-[260px_1fr] gap-8 items-start">

          {/* Category tabs: vertical sidebar on desktop, scrollable row on mobile */}
          <div
            className="flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0"
            role="tablist"
            aria-label="Skill categories"
          >
            {skillCategories.map((cat, index) => {
              const isActive = cat.id === activeCategory
              return (
                <motion.button
                  key={cat.id}
                  ref={(el) => { tabRefs.current[index] = el }}
                  type="button"
                  id={`skills-tab-${cat.id}`}
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="skills-panel"
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveCategory(cat.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  whileTap={{ scale: 0.98 }}
                  className={`relative flex items-center justify-between gap-4 px-5 py-4 min-h-[48px] rounded-xl text-left transition-colors duration-200 flex-shrink-0 border ${
                    isActive
                      ? 'bg-[#3B82F6]/10 border-[#3B82F6]/40'
                      : 'bg-white/[0.03] border-white/10 hover:border-white/20'
                  }`}
                >
                  <span className="flex flex-col gap-0.5">
                    <span className={`font-semibold text-sm ${isActive ? 'text-[#F3F4F6]' : 'text-[#A1A1AA]'}`}>
                      {cat.label}
                    </span>
                    <span className="text-xs text-[#9CA3AF]">{cat.skills.length} items</span>
                  </span>

                  {isActive && (
                    <span className="w-1 h-5 rounded-full bg-[#3B82F6] flex-shrink-0" aria-hidden="true" />
                  )}
                </motion.button>
              )
            })}
          </div>

          {/* Skills panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              id="skills-panel"
              role="tabpanel"
              aria-labelledby={`skills-tab-${activeCategory}`}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.25 }}
              className="surface border border-white/10 rounded-2xl p-8"
            >
              {/* Panel header: typography only, no icon box */}
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 mb-8 pb-5 border-b border-white/10">
                <h3 className="font-display font-bold text-xl text-[#F3F4F6]">
                  {current.label}
                </h3>
                <span className="text-sm text-[#9CA3AF]">
                  {current.skills.length} tools and technologies
                </span>
              </div>

              {/* Skill chips */}
              <div className="flex flex-wrap gap-2.5">
                {current.skills.map((skill, i) => (
                  <SkillChip key={skill.name} name={skill.name} level={skill.level} index={i} />
                ))}
              </div>

              {/* Legend: one accent plus neutrals, matching the chips above */}
              <div className="mt-8 pt-5 border-t border-white/10 flex flex-wrap gap-x-6 gap-y-3">
                {['Advanced', 'Intermediate', 'Beginner'].map((level) => {
                  const styles = legendStyles[level]
                  return (
                    <div key={level} className="flex items-center gap-2 text-xs text-[#A1A1AA]">
                      <span
                        className="px-2.5 py-0.5 rounded-md text-xs font-medium"
                        style={{
                          background: styles.bg,
                          color: styles.text,
                          border: `1px solid ${styles.border}`,
                        }}
                      >
                        {level}
                      </span>
                      <span>proficiency</span>
                    </div>
                  )
                })}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
