import { useRef, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Briefcase, Building2, CalendarDays, GraduationCap, Laptop } from 'lucide-react'
import Reveal from '../ui/Reveal'
import { handleSpotlight } from '../../lib/spotlight'
import { useExportPdf } from '../../context/ExportContext'
import { experiences } from '../../data/experience'

const typeMeta = {
  organization: { label: 'Organization', Icon: Building2 },
  academic: { label: 'Academic', Icon: GraduationCap },
  freelance: { label: 'Freelance', Icon: Laptop },
  work: { label: 'Work Experience', Icon: Briefcase },
}

const trackOrder = ['organization', 'work', 'academic', 'freelance']
const trackFilters = [
  { id: 'all', label: 'All roles', count: experiences.length },
  ...trackOrder
    .filter((type) => experiences.some((exp) => exp.type === type))
    .map((type) => ({
      id: type,
      label: typeMeta[type].label,
      count: experiences.filter((exp) => exp.type === type).length,
    })),
]

function ExperienceCard({ exp, index, total }) {
  const cardRef = useRef(null)
  const reduce = useReducedMotion()
  const { label: typeLabel, Icon: TypeIcon } = typeMeta[exp.type] || typeMeta.organization
  const isLead = exp.type === 'work' || exp.id === 1
  const isCurrent = exp.period.includes('Present')

  // Draws the connector segment between this entry and the next one as the
  // reader scrolls through the card.
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start 85%', 'end 55%'],
  })
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1])

  const motionProps = reduce
    ? { initial: false, animate: { opacity: 1 } }
    : {
        initial: { opacity: 0, y: 22 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.08 },
        exit: { opacity: 0, scale: 0.97 },
      }

  return (
    <motion.div
      ref={cardRef}
      layout={!reduce}
      {...motionProps}
      transition={{ duration: reduce ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="experience-item relative flex gap-5 sm:gap-7"
    >
      {/* Timeline rail */}
      <div className="flex flex-col items-center flex-shrink-0 pt-6 sm:pt-7">
        <span
          className={`experience-dot ${isCurrent ? 'experience-dot--current' : ''}`}
          aria-hidden="true"
        />
        {index < total - 1 && (
          <div className="timeline-line relative w-px flex-1 mt-3 min-h-[48px] bg-white/10 overflow-hidden" aria-hidden="true">
            <motion.div
              className="absolute inset-0 origin-top bg-gradient-to-b from-[#3B82F6] to-[#60A5FA]"
              style={{ scaleY: reduce ? 1 : lineScale }}
            />
          </div>
        )}
      </div>

      {/* Glass card */}
      <article
        className={`experience-card glass-card card-spot flex-1 p-6 sm:p-7 mb-6 rounded-2xl ${
          isLead ? 'experience-card--lead' : ''
        }`}
        onPointerMove={handleSpotlight}
      >
        <div className="flex flex-wrap items-center justify-between gap-2.5 mb-4">
          <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold px-2.5 py-1 rounded-md bg-[#3B82F6]/15 text-[#60A5FA] border border-[#3B82F6]/30">
            <TypeIcon size={13} aria-hidden="true" />
            {typeLabel}
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A1A1AA] flex-shrink-0 px-2.5 py-1 rounded-lg bg-white/[0.06] border border-white/10 whitespace-nowrap">
            <CalendarDays size={13} aria-hidden="true" />
            {exp.period}
          </span>
        </div>

        <h3 className="font-display font-bold text-lg sm:text-[1.3rem] text-[#F3F4F6] leading-snug tracking-[-0.01em]">
          {exp.role}
        </h3>
        <p className="text-[#A1A1AA] text-sm font-medium mt-1.5 leading-snug">
          {exp.organization}
        </p>

        <p className="text-[#A1A1AA] text-sm leading-[1.75] mt-4 max-w-[68ch]">
          {exp.description}
        </p>

        <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap gap-1.5">
          {exp.tags.map((tag) => (
            <span key={tag} className="chip text-[#D1D5DB]">
              {tag}
            </span>
          ))}
        </div>
      </article>
    </motion.div>
  )
}

export default function Experience() {
  const [activeFilter, setActiveFilter] = useState('all')
  const tabRefs = useRef([])
  const reduce = useReducedMotion()
  const { forceRender } = useExportPdf()

  // Print and PDF export always include every role, even when a track filter
  // is active on screen.
  const effectiveFilter = forceRender ? 'all' : activeFilter
  const visibleExperiences = effectiveFilter === 'all'
    ? experiences
    : experiences.filter((exp) => exp.type === effectiveFilter)

  const handleTabKeyDown = (e, index) => {
    const last = trackFilters.length - 1
    let nextIndex = null
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') nextIndex = index === last ? 0 : index + 1
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') nextIndex = index === 0 ? last : index - 1
    if (e.key === 'Home') nextIndex = 0
    if (e.key === 'End') nextIndex = last
    if (nextIndex === null) return
    e.preventDefault()
    setActiveFilter(trackFilters[nextIndex].id)
    tabRefs.current[nextIndex]?.focus()
  }

  return (
    <section id="experience" className="section-padding relative" aria-label="Experience section">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal className="grid lg:grid-cols-[1fr_auto] gap-6 lg:gap-12 items-end mb-10">
          <div className="flex flex-col gap-3">
            <span className="section-label">Background</span>
            <h2 className="section-title font-display">
              Experience &amp; <span className="text-accent">Organizations</span>
            </h2>
          </div>
          <p className="text-[#A1A1AA] text-base max-w-md leading-relaxed lg:text-right">
            Academic, organizational, and work roles from 2021 to present.
            <span className="no-print"> Filter by track.</span>
          </p>
        </Reveal>

        <div className="experience-layout grid lg:grid-cols-[260px_minmax(0,1fr)] gap-8 lg:gap-10 items-start">
          {/* Track filter: sticky glass panel on desktop, wrapped tabs on mobile */}
          <aside className="no-print lg:sticky lg:top-32 w-full">
            <div className="glass-card rounded-2xl p-4 sm:p-5">
              <p className="section-label">Filter by track</p>
              <div
                className="mt-3.5 flex flex-wrap lg:flex-col gap-1.5"
                role="tablist"
                aria-label="Filter experience by track"
              >
                {trackFilters.map((filter, index) => {
                  const isActive = activeFilter === filter.id
                  return (
                    <button
                      key={filter.id}
                      ref={(el) => { tabRefs.current[index] = el }}
                      type="button"
                      id={`experience-tab-${filter.id}`}
                      role="tab"
                      aria-selected={isActive}
                      aria-controls="experience-panel"
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => setActiveFilter(filter.id)}
                      onKeyDown={(e) => handleTabKeyDown(e, index)}
                      className={`relative inline-flex items-center justify-between gap-3 min-h-[44px] px-3.5 rounded-xl text-sm font-semibold text-left transition-colors duration-200 border ${
                        isActive
                          ? 'border-transparent text-[#F3F4F6]'
                          : 'bg-white/[0.03] border-white/10 text-[#A1A1AA] hover:text-[#F3F4F6] hover:border-white/20'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="experienceFilterPill"
                          className="absolute inset-0 rounded-xl bg-[#3B82F6]/15 border border-[#3B82F6]/45"
                          transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 32 }}
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10">
                        {filter.label}
                        <span className="sr-only"> ({filter.count})</span>
                      </span>
                      <span
                        className={`relative z-10 px-1.5 py-0.5 rounded-md text-[11px] tabular-nums ${
                          isActive ? 'bg-[#3B82F6]/25 text-[#F3F4F6]' : 'bg-white/5 text-[#A1A1AA]'
                        }`}
                        aria-hidden="true"
                      >
                        {filter.count}
                      </span>
                    </button>
                  )
                })}
              </div>
              <p className="hidden lg:block mt-4 pt-4 border-t border-white/10 text-xs leading-relaxed text-[#A1A1AA]">
                Showing <span className="font-semibold text-[#F3F4F6]">{visibleExperiences.length}</span> of {experiences.length} roles on the timeline.
              </p>
            </div>
          </aside>

          {/* Timeline */}
          <div
            id="experience-panel"
            role="tabpanel"
            aria-labelledby={`experience-tab-${effectiveFilter}`}
          >
            <p className="sr-only" aria-live="polite">
              Showing {visibleExperiences.length} of {experiences.length} roles
            </p>
            <AnimatePresence mode="popLayout">
              {visibleExperiences.map((exp, i) => (
                <ExperienceCard key={exp.id} exp={exp} index={i} total={visibleExperiences.length} />
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
