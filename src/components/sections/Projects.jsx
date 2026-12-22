import { useState, useRef, useCallback, forwardRef } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { Github, ExternalLink, FileText, ChevronLeft, ChevronRight, Images } from 'lucide-react'
import Reveal from '../ui/Reveal'
import { handleSpotlight } from '../../lib/spotlight'
import { useExportPdf } from '../../context/ExportContext'
import { projects, projectFilters } from '../../data/projects'

// ============================================================
// SCREENSHOT CAROUSEL
// User-controlled slideshow: no auto-advance, 44px arrow controls,
// directional slide on Previous/Next.
// ============================================================
function ScreenshotCarousel({ screenshots, thumbnail, title, imageFit = 'cover' }) {
  const reduce = useReducedMotion()
  const slides = screenshots?.length > 0 ? screenshots : thumbnail ? [{ src: thumbnail, caption: title }] : []
  const [idx, setIdx] = useState(0)
  const [direction, setDirection] = useState(1)
  const [loadedSrc, setLoadedSrc] = useState(null)
  const [failedSrc, setFailedSrc] = useState(null)

  const safeIdx = slides.length > 0 ? Math.min(idx, slides.length - 1) : 0
  const slide = slides[safeIdx]
  const loaded = slide ? loadedSrc === slide.src : false
  const failed = slide ? failedSrc === slide.src : false

  const next = useCallback(() => {
    if (slides.length > 0) {
      setDirection(1)
      setIdx(i => (i + 1) % slides.length)
    }
  }, [slides.length])

  const prev = useCallback(() => {
    if (slides.length > 0) {
      setDirection(-1)
      setIdx(i => (i - 1 + slides.length) % slides.length)
    }
  }, [slides.length])

  if (slides.length === 0) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-[#111111] px-6 text-center text-sm text-[#9CA3AF]">
        No preview available
      </div>
    )
  }

  const isContain = imageFit === 'contain'
  const hasMultiple = slides.length > 1

  return (
    <div
      className="relative w-full h-full overflow-hidden"
      style={{ background: isContain ? '#111111' : '#080808' }}
      role="group"
      aria-roledescription="carousel"
      aria-label={`${title} screenshots`}
    >
      {/* Loading state */}
      {!loaded && !failed && (
        <div className="absolute inset-0 animate-shimmer" aria-hidden="true" />
      )}

      {/* Slides */}
      <AnimatePresence mode="sync" initial={false}>
        {!failed && (
          <motion.img
            key={slide.src}
            src={slide.src}
            alt={slide.caption ? `${title}: ${slide.caption}` : title}
            width={1600}
            height={900}
            loading="lazy"
            decoding="async"
            onLoad={() => setLoadedSrc(slide.src)}
            onError={() => setFailedSrc(slide.src)}
            initial={reduce ? { opacity: 1 } : { opacity: 0, x: direction * 32 }}
            animate={{ opacity: loaded ? 1 : 0, x: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, x: direction * -32 }}
            transition={{ duration: reduce ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
            className={`absolute inset-0 w-full h-full ${isContain ? 'object-contain p-2' : 'object-cover'}`}
          />
        )}
      </AnimatePresence>

      {/* Error fallback */}
      {failed && (
        <div className="absolute inset-0 flex items-center justify-center px-6 text-center text-sm text-[#9CA3AF]">
          Preview image unavailable
        </div>
      )}

      {/* Bottom scrim keeps the caption readable over screenshots */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent pointer-events-none" aria-hidden="true" />

      {/* Caption */}
      {slide.caption && (
        <div className="no-print absolute bottom-3 left-3 z-10 max-w-[65%]">
          <span className="text-[11px] font-semibold text-white tracking-wide leading-snug">
            {slide.caption}
          </span>
        </div>
      )}

      {/* Controls (only if multiple slides) */}
      {hasMultiple && (
        <>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); prev() }}
            className="no-print absolute left-2 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full flex items-center justify-center bg-black/65 border border-white/20 text-white hover:bg-black/80 hover:border-white/40 transition-colors"
            aria-label={`Previous screenshot for ${title}`}
          >
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); next() }}
            className="no-print absolute right-2 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full flex items-center justify-center bg-black/65 border border-white/20 text-white hover:bg-black/80 hover:border-white/40 transition-colors"
            aria-label={`Next screenshot for ${title}`}
          >
            <ChevronRight size={18} aria-hidden="true" />
          </button>

          {/* Screenshot count badge */}
          <div className="no-print absolute top-3 right-3 z-10 flex items-center gap-1 px-2 py-1 rounded-lg bg-black/65 border border-white/15">
            <Images size={11} className="text-white/80" aria-hidden="true" />
            <span className="text-[11px] text-white font-medium">{safeIdx + 1}/{slides.length}</span>
          </div>
        </>
      )}
    </div>
  )
}

// ============================================================
// PROJECT CARD
// ============================================================
const ProjectCard = forwardRef(function ProjectCard({ project, index, large = false }, ref) {
  const reduce = useReducedMotion()
  const hasLinks = project.github || project.demo || project.caseStudy

  return (
    <motion.article
      ref={ref}
      layout
      initial={reduce ? { opacity: 1 } : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      exit={reduce ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
      transition={{
        duration: reduce ? 0 : 0.45,
        delay: reduce ? 0 : Math.min(index * 0.04, 0.16),
        ease: [0.22, 1, 0.36, 1],
      }}
      onPointerMove={handleSpotlight}
      className={`project-card glass-card card-spot group relative rounded-2xl overflow-hidden flex flex-col h-full ${
        large ? 'project-featured md:col-span-2 md:flex-row' : ''
      }`}
      aria-label={`Project: ${project.title}`}
    >
      {/* Screenshot carousel (height reserves space before load) */}
      <div
        className={`project-media relative overflow-hidden flex-shrink-0 ${
          large ? 'h-[220px] md:h-auto md:min-h-[340px] md:w-[54%]' : 'h-[210px]'
        }`}
      >
        <ScreenshotCarousel
          screenshots={project.screenshots}
          thumbnail={project.thumbnail}
          title={project.title}
          imageFit={project.imageFit}
        />
      </div>

      {/* Card body */}
      <div className="project-body flex flex-col flex-1 p-6 gap-4">

        {/* Category & Year + Title & Subtitle */}
        <div>
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-[#3B82F6]/10 text-[#60A5FA] border border-[#3B82F6]/30">
              {project.category}
            </span>
            <span className="text-xs font-medium text-[#9CA3AF]">{project.year}</span>
          </div>
          <h3
            className="font-display font-bold text-[#F3F4F6] leading-snug mb-1"
            style={{ fontSize: large ? '1.3rem' : '1.08rem' }}
          >
            {project.title}
          </h3>
          <p className="text-sm font-medium text-[#A1A1AA]">{project.subtitle}</p>
        </div>

        {/* Role */}
        <p className="text-xs text-[#9CA3AF] font-medium">{project.role}</p>

        {/* Description */}
        <p className="text-sm text-[#A1A1AA] leading-relaxed flex-1">
          {project.description}
        </p>

        {/* Outcome */}
        {project.outcome && (
          <p className="text-sm text-[#D1D5DB] leading-relaxed border-l-2 border-white/20 pl-3">
            {project.outcome}
          </p>
        )}

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.slice(0, large ? 6 : 5).map((tech) => (
            <span
              key={tech}
              className="text-xs px-2.5 py-1 rounded-md font-medium bg-white/5 border border-white/10 text-[#D1D5DB]"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > (large ? 6 : 5) && (
            <span className="text-xs px-2.5 py-1 text-[#9CA3AF] font-medium">
              +{project.technologies.length - (large ? 6 : 5)} more
            </span>
          )}
        </div>

        {/* Links */}
        {hasLinks && (
          <div className="no-print pt-2 border-t border-white/10 flex items-center gap-1 flex-wrap">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} on GitHub (opens in new tab)`}
                className="inline-flex items-center gap-1.5 min-h-[44px] text-xs font-medium text-[#D1D5DB] hover:text-white transition-colors px-3 rounded-lg hover:bg-white/5"
              >
                <Github size={14} aria-hidden="true" /> GitHub
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open live demo for ${project.title} (opens in new tab)`}
                className="inline-flex items-center gap-1.5 min-h-[44px] text-xs font-medium text-[#D1D5DB] hover:text-white transition-colors px-3 rounded-lg hover:bg-white/5"
              >
                <ExternalLink size={14} aria-hidden="true" /> Live Demo
              </a>
            )}
            {project.caseStudy && (
              <a
                href={project.caseStudy}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Read case study for ${project.title} (opens in new tab)`}
                className="inline-flex items-center gap-1.5 min-h-[44px] text-xs font-medium text-[#D1D5DB] hover:text-white transition-colors px-3 rounded-lg hover:bg-white/5"
              >
                <FileText size={14} aria-hidden="true" /> Case Study
              </a>
            )}
          </div>
        )}
      </div>
    </motion.article>
  )
})

// ============================================================
// PROJECTS SECTION
// ============================================================
export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all')
  const tabRefs = useRef([])
  const { forceRender } = useExportPdf()

  // While preparing a print/PDF export the full project list is shown so a
  // visitor filter never hides work from the exported document.
  const effectiveFilter = forceRender ? 'all' : activeFilter

  const filteredProjects = effectiveFilter === 'all'
    ? projects
    : projects.filter((p) => p.filterGroup === effectiveFilter)

  const handleTabKeyDown = (e, index) => {
    const last = projectFilters.length - 1
    let nextIndex = null
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') nextIndex = index === last ? 0 : index + 1
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') nextIndex = index === 0 ? last : index - 1
    if (e.key === 'Home') nextIndex = 0
    if (e.key === 'End') nextIndex = last
    if (nextIndex === null) return
    e.preventDefault()
    setActiveFilter(projectFilters[nextIndex].id)
    tabRefs.current[nextIndex]?.focus()
  }

  return (
    <section id="projects" className="section-padding relative" aria-label="Projects section">
      <div className="max-w-7xl mx-auto px-6">
        {/* Editorial split header: title left, context right */}
        <Reveal className="grid lg:grid-cols-[1fr_auto] gap-6 lg:gap-12 items-end mb-8">
          <div className="flex flex-col gap-3">
            <span className="section-label">Work</span>
            <h2 className="section-title font-display">
              Selected <span className="text-accent">projects</span>
            </h2>
          </div>
          <p className="text-[#A1A1AA] text-base max-w-md leading-relaxed lg:text-right">
            {projects.length} shipped projects across data science, BI, data and cloud
            engineering, and web and mobile apps. Filter by discipline.
          </p>
        </Reveal>

        {/* Filter tabs + visible result count */}
        <div className="no-print flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10">
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter projects by discipline"
          >
            {projectFilters.map((filter, index) => {
              const count = filter.id === 'all'
                ? projects.length
                : projects.filter((p) => p.filterGroup === filter.id).length
              const isActive = activeFilter === filter.id
              return (
                <button
                  key={filter.id}
                  ref={(el) => { tabRefs.current[index] = el }}
                  type="button"
                  id={`projects-tab-${filter.id}`}
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="projects-panel"
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveFilter(filter.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={`relative inline-flex items-center min-h-[44px] px-4 rounded-xl text-xs font-semibold transition-colors duration-200 border ${
                    isActive
                      ? 'border-transparent text-[#60A5FA]'
                      : 'bg-white/5 border-white/10 text-[#A1A1AA] hover:text-[#F3F4F6] hover:border-white/20'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projectFilterPill"
                      className="absolute inset-0 rounded-xl bg-[#3B82F6]/10 border border-[#3B82F6]/40"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    <span>{filter.label}</span>
                    <span
                      className={`px-1.5 py-0.5 rounded-md text-[11px] ${
                        isActive ? 'bg-[#3B82F6]/20 text-[#60A5FA]' : 'bg-white/5 text-[#9CA3AF]'
                      }`}
                    >
                      {count}
                    </span>
                  </span>
                </button>
              )
            })}
          </div>
          <p className="text-sm text-[#9CA3AF]">
            Showing {filteredProjects.length} of {projects.length} projects
          </p>
        </div>

        {/* Project grid / empty state */}
        <div
          id="projects-panel"
          role="tabpanel"
          aria-labelledby={`projects-tab-${activeFilter}`}
        >
          {filteredProjects.length === 0 ? (
            <div className="glass-card rounded-2xl p-10 flex flex-col items-center gap-3 text-center">
              <p className="font-semibold text-[#F3F4F6]">No projects in this discipline yet.</p>
              <p className="text-sm text-[#A1A1AA]">Switch to another discipline or view all projects.</p>
              <button
                type="button"
                onClick={() => {
                  setActiveFilter('all')
                  tabRefs.current[0]?.focus()
                }}
                className="no-print mt-2 inline-flex items-center min-h-[44px] px-5 rounded-xl bg-[#F3F4F6] text-[#080808] text-sm font-semibold hover:bg-white transition-colors"
              >
                Show all projects
              </button>
            </div>
          ) : (
            <div className="projects-grid grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project, i) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    index={i}
                    large={effectiveFilter === 'all' && i === 0}
                  />
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
