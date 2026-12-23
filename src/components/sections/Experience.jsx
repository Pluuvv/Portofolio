import { useState, useEffect, useRef } from 'react'
import { Briefcase, Building2, CalendarDays, ChevronDown, GraduationCap } from 'lucide-react'
import Reveal from '../ui/Reveal'
import { staggerDelay } from '../../lib/motion'
import { handleSpotlight } from '../../lib/spotlight'
import { useExportPdf } from '../../context/ExportContext'
import { experiences } from '../../data/experience'

const PANELS = [
  { id: 'organization', number: '01', title: 'Organization', Icon: Building2 },
  { id: 'work', number: '02', title: 'Work Experience', Icon: Briefcase },
  { id: 'academic', number: '03', title: 'Academic', Icon: GraduationCap },
]

const COLLAPSED_WIDTH = 150
const PANEL_GAP = 16
const ACCORDION_HEIGHT = 600
const FLEX_EASE = 'cubic-bezier(0.22, 1, 0.36, 1)'

const panelData = PANELS.map((panel) => ({
  ...panel,
  roles: experiences.filter((exp) => exp.type === panel.id),
}))

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true
  )

  useEffect(() => {
    if (typeof window === 'undefined') return undefined
    const mq = window.matchMedia('(min-width: 1024px)')
    const onChange = (e) => setIsDesktop(e.matches)
    setIsDesktop(mq.matches)
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', onChange)
      return () => mq.removeEventListener('change', onChange)
    }
    mq.addListener(onChange)
    return () => mq.removeListener(onChange)
  }, [])

  return isDesktop
}

function usePrefersReducedMotion() {
  const [reduce, setReduce] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  )

  useEffect(() => {
    if (typeof window === 'undefined') return undefined
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (e) => setReduce(e.matches)
    setReduce(mq.matches)
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', onChange)
      return () => mq.removeEventListener('change', onChange)
    }
    mq.addListener(onChange)
    return () => mq.removeListener(onChange)
  }, [])

  return reduce
}

function RoleItem({ exp, isOpen, onClick, forceRender, reduce }) {
  const roleContentId = `exp-role-content-${exp.id}`
  const roleBtnId = `exp-role-btn-${exp.id}`

  return (
    <li className="py-0">
      <button
        id={roleBtnId}
        type="button"
        aria-expanded={isOpen}
        aria-controls={roleContentId}
        onClick={() => onClick(exp.id)}
        className="w-full min-h-[72px] flex flex-col items-stretch gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4 px-4 py-3 text-left group focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#60A5FA] focus-visible:outline-offset-2 rounded-lg hover:bg-white/5 transition-colors"
      >
        <div className="min-w-0 flex-1 flex items-center gap-3">
          <div>
            <span className="block font-display font-medium text-base leading-snug text-[#F3F4F6]">
              {exp.role}
            </span>
            <span className="block text-sm text-[#9CA3AA] font-medium mt-0.5 leading-snug">
              {exp.organization}
            </span>
          </div>
        </div>
        <div className="flex items-center justify-between gap-3 flex-shrink-0">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A1A1AA] px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 whitespace-nowrap">
            <CalendarDays size={13} aria-hidden="true" />
            {exp.period}
          </span>
          {!forceRender && (
            <ChevronDown
              size={17}
              className={`text-[#9CA3AF] flex-shrink-0 transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isOpen ? 'rotate-180 text-[#93C5FD]' : 'group-hover:text-[#F3F4F6]'
              }`}
              aria-hidden="true"
            />
          )}
        </div>
      </button>

      {/* Smooth 0fr -> 1fr grid-template-rows reveal (max 160px), 0.4s, chevron rotates with it */}
      <div
        id={roleContentId}
        role="region"
        aria-labelledby={roleBtnId}
        aria-hidden={!isOpen}
        style={{
          display: 'grid',
          gridTemplateRows: isOpen ? '1fr' : '0fr',
          opacity: isOpen ? 1 : 0,
          maxHeight: isOpen ? '160px' : '0',
          transition:
            reduce || forceRender
              ? 'none'
              : `grid-template-rows 0.4s ${FLEX_EASE}, opacity 0.2s ease, max-height 0.4s ${FLEX_EASE}`,
        }}
      >
        <div style={{ overflow: 'hidden', paddingTop: '8px' }}>
          <p className="text-[#D4D7DE] text-sm leading-[1.6] max-w-[68ch]">
            {exp.description}
          </p>
          {exp.tags?.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {exp.tags.map((tag) => (
                <span key={tag} className="chip text-[#D1D5DB]">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </li>
  )
}

export default function Experience() {
  const [activePanelId, setActivePanelId] = useState('organization')
  const [openRoleByPanel, setOpenRoleByPanel] = useState({})
  const [openPanelWidth, setOpenPanelWidth] = useState(900)
  const [prevActivePanelId, setPrevActivePanelId] = useState('organization')
  const accordionRef = useRef(null)
  const isDesktop = useIsDesktop()
  const reduce = usePrefersReducedMotion()
  const { forceRender } = useExportPdf()

  const desktopMode = isDesktop && !forceRender

  useEffect(() => {
    if (!desktopMode) return undefined
    const node = accordionRef.current
    if (!node) return undefined

    const updateWidth = () => {
      const containerW = node.clientWidth
      const collapsedTotal = COLLAPSED_WIDTH * (panelData.length - 1)
      const gapTotal = PANEL_GAP * (panelData.length - 1)
      const target = Math.max(320, Math.floor(containerW - collapsedTotal - gapTotal))
      setOpenPanelWidth(target)
    }

    updateWidth()
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', updateWidth)
      return () => window.removeEventListener('resize', updateWidth)
    }

    const ro = new ResizeObserver(updateWidth)
    ro.observe(node)
    return () => ro.disconnect()
  }, [desktopMode])

  const handleToggleRole = (panelId, roleId) => {
    setOpenRoleByPanel((prev) => ({
      ...prev,
      [panelId]: prev[panelId] === roleId ? null : roleId,
    }))
  }

  const handlePanelClick = (panelId) => {
    if (panelId !== activePanelId) {
      setPrevActivePanelId(activePanelId)
      setActivePanelId(panelId)
    }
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
            <span className="no-print"> Select a track to explore.</span>
          </p>
        </Reveal>

        {/* Horizontal Accordion (fixed 600px desktop) / Vertical Accordion (<1024px) */}
        <div
          ref={accordionRef}
          className={`experience-accordion flex ${desktopMode ? 'flex-row items-stretch' : 'flex-col'}`}
          style={{
            gap: `${PANEL_GAP}px`,
            height: desktopMode ? `${ACCORDION_HEIGHT}px` : undefined,
          }}
        >
          {panelData.map((panel, panelIndex) => {
            const isOpen = forceRender || activePanelId === panel.id
            const wasOpen = forceRender || prevActivePanelId === panel.id
            const isOpening = isOpen && !wasOpen
            const isClosing = !isOpen && wasOpen
            const { Icon } = panel
            const contentId = `experience-panel-content-${panel.id}`
            const headerId = `experience-panel-header-${panel.id}`
            const progressPct = ((panelIndex + 1) / panelData.length) * 100
            const selectedRoleId = openRoleByPanel[panel.id]

            if (desktopMode) {
              return (
                <Reveal
                  key={panel.id}
                  delay={staggerDelay(panelIndex)}
                  onPointerMove={handleSpotlight}
                  className={`experience-card glass-card card-spot rounded-2xl relative overflow-hidden ${
                    isOpen ? 'border-[#93C5FD]/35' : ''
                  }`}
                  // B2: solid transparent background, no backdrop-filter
                  style={{
                    flexGrow: isOpen ? 1 : 0,
                    flexShrink: 0,
                    flexBasis: `${COLLAPSED_WIDTH}px`,
                    minWidth: `${COLLAPSED_WIDTH}px`,
                    height: `${ACCORDION_HEIGHT}px`,
                    // B1: only flex-grow transition, 0.6s
                    transition: reduce ? 'none' : `flex-grow 0.6s ${FLEX_EASE}`,
                    background: 'rgba(10, 14, 24, 0.92)',
                  }}
                >
                  {/* Collapsed vertical label overlay (150px) — full button */}
                  <button
                    id={!isOpen ? headerId : undefined}
                    type="button"
                    aria-expanded={false}
                    aria-controls={contentId}
                    aria-hidden={isOpen}
                    tabIndex={!isOpen ? 0 : -1}
                    onClick={() => handlePanelClick(panel.id)}
                    className="absolute inset-0 z-10 flex flex-col items-center justify-between py-7 px-4 rounded-2xl group focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#60A5FA] focus-visible:outline-offset-[-3px]"
                    style={{
                      width: `${COLLAPSED_WIDTH}px`,
                      opacity: isOpen ? 0 : 1,
                      pointerEvents: isOpen ? 'none' : 'auto',
                      transition: reduce
                        ? 'none'
                        : isOpen
                          ? 'opacity 0.15s ease 0s'
                          : 'opacity 0.3s ease 0.2s',
                    }}
                  >
                    <div className="flex flex-col items-center gap-3">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-md bg-[#3B82F6]/15 text-[#93C5FD] border border-[#3B82F6]/30 tabular-nums">
                        {panel.number}
                      </span>
                      <Icon
                        size={18}
                        className="text-[#9CA3AF] group-hover:text-[#93C5FD] transition-colors"
                        aria-hidden="true"
                      />
                      <span className="text-[11px] font-medium text-[#9CA3AF] tabular-nums">
                        {panel.roles.length} {panel.roles.length === 1 ? 'role' : 'roles'}
                      </span>
                    </div>

                    <span
                      className="font-display font-bold text-xl tracking-[-0.01em] text-[#D4D7DE] group-hover:text-white transition-colors whitespace-nowrap"
                      style={{
                        writingMode: 'vertical-rl',
                        transform: 'rotate(180deg)',
                      }}
                    >
                      {panel.title}
                    </span>
                  </button>

                  {/* Fixed-width open panel inner content */}
                  <div
                    aria-hidden={!isOpen}
                    className="relative h-full flex flex-col"
                    style={{
                      width: `${openPanelWidth}px`,
                      opacity: isOpen ? 1 : 0,
                      pointerEvents: isOpen ? 'auto' : 'none',
                      // B3: old content fade 0.15s; new content fade + rise 8px, 0.35s, delay 0.2s
                      transition: reduce
                        ? 'none'
                        : isOpen
                          ? 'opacity 0.35s ease 0.2s, transform 0.35s ease 0.2s'
                          : 'opacity 0.15s ease 0s',
                      transform: isOpen ? 'translateY(0)' : 'translateY(8px)',
                    }}
                  >
                    {/* Fixed Header (110px) — full width button, no pointer blocking */}
                    <button
                      id={isOpen ? headerId : undefined}
                      type="button"
                      aria-expanded={true}
                      aria-controls={contentId}
                      tabIndex={isOpen ? 0 : -1}
                      onClick={() => handlePanelClick(panel.id)}
                      className="flex-shrink-0 w-full flex items-center justify-between gap-4 px-6 pt-4 pb-3 text-left rounded-t-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#60A5FA] focus-visible:outline-offset-[-3px]"
                      style={{ height: '110px' }}
                    >
                      <div className="flex flex-col gap-1.5 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-md bg-[#3B82F6]/15 text-[#93C5FD] border border-[#3B82F6]/30 tabular-nums">
                            <Icon size={13} aria-hidden="true" />
                            {panel.number}
                          </span>
                          <span className="text-xs font-medium text-[#9CA3AF] tabular-nums">
                            {panel.roles.length} {panel.roles.length === 1 ? 'role' : 'roles'}
                          </span>
                        </div>
                        <h3 className="font-display font-bold text-[1.6rem] text-[#F3F4F6] leading-tight tracking-[-0.02em]">
                          {panel.title}
                        </h3>
                      </div>
                    </button>

                    {/* Static divider bar */}
                    <div className="flex-shrink-0 px-6">
                      <div className="w-full h-px bg-white/10 overflow-hidden" aria-hidden="true">
                        <div
                          className="h-full bg-[#3B82F6]/70"
                          style={{ width: `${progressPct}%` }}
                        />
                      </div>
                    </div>

                    {/* Role List — single column, no scroll, fixed height area */}
                    <div
                      id={contentId}
                      role="region"
                      aria-labelledby={headerId}
                      className="flex-1 min-h-0 overflow-hidden px-6 pt-2"
                    >
                      <ul className="divide-y divide-white/10 h-full">
                        {panel.roles.map((exp) => (
                          <RoleItem
                            key={exp.id}
                            exp={exp}
                            isOpen={selectedRoleId === exp.id}
                            onClick={(roleId) => handleToggleRole(panel.id, roleId)}
                            forceRender={forceRender}
                            reduce={reduce}
                          />
                        ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              )
            }

            // Mobile vertical accordion (< 1024px) & print mode
            return (
              <Reveal
                key={panel.id}
                delay={staggerDelay(panelIndex)}
                onPointerMove={handleSpotlight}
                className={`experience-card glass-card card-spot rounded-2xl ${
                  isOpen ? 'border-[#93C5FD]/35' : ''
                }`}
              >
                <button
                  id={headerId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={contentId}
                  onClick={() => setActivePanelId(panel.id)}
                  className="w-full flex items-center justify-between gap-4 p-6 text-left rounded-t-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#60A5FA] focus-visible:outline-offset-[-3px]"
                >
                  <div className="flex flex-col gap-2 min-w-0">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-md bg-[#3B82F6]/15 text-[#93C5FD] border border-[#3B82F6]/30 tabular-nums">
                        <Icon size={13} aria-hidden="true" />
                        {panel.number}
                      </span>
                      <span className="text-xs font-medium text-[#9CA3AF] tabular-nums">
                        {panel.roles.length} {panel.roles.length === 1 ? 'role' : 'roles'}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-2xl text-[#F3F4F6] leading-tight tracking-[-0.02em]">
                      {panel.title}
                    </h3>
                  </div>

                  {!forceRender && (
                    <ChevronDown
                      size={20}
                      className={`text-[#9CA3AF] flex-shrink-0 transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isOpen ? 'rotate-180 text-[#93C5FD]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  )}
                </button>

                <div
                  id={contentId}
                  role="region"
                  aria-labelledby={headerId}
                  aria-hidden={!isOpen}
                  style={{
                    display: 'grid',
                    gridTemplateRows: isOpen ? '1fr' : '0fr',
                    opacity: isOpen ? 1 : 0,
                    transition:
                      reduce || forceRender
                        ? 'none'
                        : `grid-template-rows 0.4s ${FLEX_EASE}, opacity 0.3s ease`,
                  }}
                >
                  <div style={{ overflow: 'hidden' }}>
                    <div className="px-6 pb-6">
                      <div className="w-full h-px bg-white/10 mb-2 overflow-hidden" aria-hidden="true">
                        <div className="h-full bg-[#3B82F6]/70" style={{ width: `${progressPct}%` }} />
                      </div>
                      <ul className="divide-y divide-white/10">
                        {panel.roles.map((exp) => (
                          <RoleItem
                            key={exp.id}
                            exp={exp}
                            isOpen={forceRender || openRoleByPanel[panel.id] === exp.id}
                            onClick={(roleId) => handleToggleRole(panel.id, roleId)}
                            forceRender={forceRender}
                            reduce={reduce}
                          />
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}