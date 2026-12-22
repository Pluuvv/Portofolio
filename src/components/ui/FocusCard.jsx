import { useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { BarChart3, Workflow, Cloud, Smartphone, Focus } from 'lucide-react'

// Every entry mirrors a real project in src/data/projects.js. No numbers or
// outcomes are invented here; wording is shortened from the project data.
const modes = [
  {
    id: 'data',
    label: 'Data & BI',
    short: 'Data',
    icon: BarChart3,
    year: '2026',
    title: 'Stratum: Commodity Intelligence',
    summary: 'Commodity forecasting, volatility regimes and an ASEAN trade explorer.',
    proof: '5 forecasting models · 95% prediction intervals',
    stack: ['Python', 'Streamlit', 'LightGBM'],
  },
  {
    id: 'pipelines',
    label: 'Data Engineering',
    short: 'Pipelines',
    icon: Workflow,
    year: '2026',
    title: 'Hospital Data Pipeline',
    summary: 'Prefect 3 and Pentaho PDI flow into a dimensional star-schema warehouse.',
    proof: '7-task Prefect flow · 16-check quality gate',
    stack: ['PostgreSQL 16', 'Prefect 3', 'Pentaho PDI'],
  },
  {
    id: 'cloud',
    label: 'Cloud & Backend',
    short: 'Cloud',
    icon: Cloud,
    year: '2026',
    title: 'CloudLib: Multi-Tenant Platform',
    summary: 'Quarkus campus library service with Kubernetes GitOps and observability.',
    proof: 'ArgoCD sync · Kubernetes HPA 1–5 replicas',
    stack: ['Quarkus', 'Kubernetes', 'ArgoCD'],
  },
  {
    id: 'apps',
    label: 'Mobile & Web',
    short: 'Apps',
    icon: Smartphone,
    year: '2025',
    title: 'Dine In Terminal',
    summary: 'Native Android self-service ordering kiosk that stays usable offline.',
    proof: 'Offline-first MVVM · Jetpack Compose',
    stack: ['Kotlin', 'Jetpack Compose', 'Supabase'],
  },
]

export default function FocusCard() {
  const [activeId, setActiveId] = useState(modes[0].id)
  const reduce = useReducedMotion()
  const cardRef = useRef(null)
  const tabRefs = useRef([])
  const activeIndex = Math.max(0, modes.findIndex((m) => m.id === activeId))
  const active = modes[activeIndex]

  const handleKeyDown = (e, index) => {
    const last = modes.length - 1
    let nextIndex = null
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') nextIndex = index === last ? 0 : index + 1
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') nextIndex = index === 0 ? last : index - 1
    if (e.key === 'Home') nextIndex = 0
    if (e.key === 'End') nextIndex = last
    if (nextIndex === null) return
    e.preventDefault()
    setActiveId(modes[nextIndex].id)
    tabRefs.current[nextIndex]?.focus()
  }

  // Pointer tilt + glare follow the cursor directly through CSS custom
  // properties (no React re-render). Mouse only, off under reduced motion.
  const handlePointerMove = (e) => {
    if (reduce || e.pointerType !== 'mouse') return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    el.style.setProperty('--tilt-x', `${(-py * 6).toFixed(2)}deg`)
    el.style.setProperty('--tilt-y', `${(px * 8).toFixed(2)}deg`)
    el.style.setProperty('--glare-x', `${((px + 0.5) * 100).toFixed(1)}%`)
    el.style.setProperty('--glare-y', `${((py + 0.5) * 100).toFixed(1)}%`)
  }

  const resetTilt = () => {
    const el = cardRef.current
    if (!el) return
    el.style.setProperty('--tilt-x', '0deg')
    el.style.setProperty('--tilt-y', '0deg')
  }

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      className="hero-focus-card text-left"
    >
      <span className="hero-focus-glare" aria-hidden="true" />

      <div className="relative z-10">
        <div className="flex items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2.5 text-xs font-semibold text-[#E2E8F0]">
            <span className="w-7 h-7 rounded-lg flex items-center justify-center bg-white/[0.12] border border-white/25 text-[#BFDBFE]">
              <Focus size={14} aria-hidden="true" />
            </span>
            Build focus
          </span>
          <span className="text-[11px] font-semibold text-[#DCE6F7] px-2.5 py-1 rounded-lg bg-white/10 border border-white/20">
            {active.year}
          </span>
        </div>

        <div
          id="focus-panel"
          role="tabpanel"
          aria-labelledby={`focus-tab-${active.id}`}
          className="min-h-[224px] sm:min-h-[196px]"
        >
          <motion.div
            key={active.id}
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-[11px] font-semibold text-[#BFDBFE] mb-1.5">{active.label}</p>
            <h3 className="font-display font-bold text-[1.35rem] sm:text-[1.45rem] leading-tight text-white tracking-tight">
              {active.title}
            </h3>
            <p className="text-[13px] leading-relaxed text-[#DCE4F2] mt-2">
              {active.summary}
            </p>
            <p className="text-xs leading-relaxed text-[#BFDBFE] mt-3">
              {active.proof}
            </p>
            <div className="flex flex-wrap gap-1.5 mt-3">
              {active.stack.map((tech) => (
                <span
                  key={tech}
                  className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-white/10 border border-white/20 text-[#E2E8F0]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Mode picker: four touch-sized circular buttons */}
        <div className="mt-4 pt-4 border-t border-white/15">
          <div
            className="flex items-start justify-between gap-2"
            role="tablist"
            aria-label="Choose a build focus"
          >
            {modes.map((mode, index) => {
              const Icon = mode.icon
              const isActive = mode.id === active.id
              return (
                <button
                  key={mode.id}
                  ref={(el) => { tabRefs.current[index] = el }}
                  type="button"
                  id={`focus-tab-${mode.id}`}
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="focus-panel"
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveId(mode.id)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  className="group flex flex-col items-center gap-1.5 min-w-[56px] min-h-[64px] rounded-xl px-1 py-1"
                >
                  <span
                    className={`flex items-center justify-center w-12 h-12 rounded-full border transition-all duration-200 ${
                      isActive
                        ? 'bg-[#F3F4F6] border-white text-[#0B1220] shadow-[0_0_24px_rgba(96,165,250,0.65)]'
                        : 'bg-white/10 border-white/25 text-[#DCE6F7] group-hover:bg-white/20 group-hover:border-white/40'
                    }`}
                    aria-hidden="true"
                  >
                    <Icon size={18} />
                  </span>
                  <span
                    className={`text-[11px] font-semibold leading-none ${
                      isActive ? 'text-white' : 'text-[#D4D7DE]'
                    }`}
                  >
                    {mode.short}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
