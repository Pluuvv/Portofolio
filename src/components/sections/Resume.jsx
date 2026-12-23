import { Download, FileText } from 'lucide-react'
import MagneticButton from '../ui/MagneticButton'
import Reveal from '../ui/Reveal'
import { staggerDelay } from '../../lib/motion'
import { handleSpotlight } from '../../lib/spotlight'

const resumeHighlights = [
  {
    category: 'Education',
    items: [
      { title: 'Information Systems (S1)', org: 'UPN Veteran Jakarta · GPA: 3.86 / 4.00', period: 'Aug 2024 – Present' },
      { title: 'Multimedia Program', org: 'SMK Negeri 4 Kota Tangerang Selatan · Avg: 94.2 / 100', period: '2021 – 2024' },
    ],
  },
  {
    category: 'Technical Skills',
    items: [
      { title: 'Android Development', org: 'Kotlin · Jetpack Compose · Supabase · MVVM', period: 'Advanced' },
      { title: 'Web Development', org: 'PHP (CodeIgniter 3) · JavaScript · HTML5 · CSS3', period: 'Advanced' },
      { title: 'Database & Analytics', org: 'MySQL · PostgreSQL · Spreadsheet Analytics', period: 'Advanced' },
      { title: 'UI/UX Design', org: 'Figma · High-Fidelity Prototyping · System Analysis', period: 'Advanced' },
    ],
  },
  {
    category: 'Organizations',
    items: [
      { title: 'Vice Chairperson', org: 'BEM FIK UPNVJ', period: 'Jan 2026 – Present' },
      { title: 'Project Officer', org: 'FIK FAIR 2026 "IGNITE"', period: '2026' },
      { title: 'Head of Student Council', org: 'SMKN 4 Kota Tangerang Selatan', period: '2022 – 2023' },
    ],
  },
]

const quickFacts = [
  { label: 'Languages', value: 'Indonesian (Native), English (Professional)' },
  { label: 'Available', value: 'Immediately · Remote & On-site' },
  { label: 'Open for', value: 'Internship · Freelance · Part-time' },
]

export default function Resume() {
  return (
    <section id="resume" className="section-padding relative" aria-label="Resume section">
      {/* Resume PDF lives at public/assets/resume.pdf. Update the date line below when replacing it. */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="resume-grid grid lg:grid-cols-[1fr_380px] gap-12 items-start">
          {/* Left: highlights */}
          <div className="flex flex-col gap-8">
            <Reveal className="flex flex-col gap-3">
              <span className="section-label">Resume</span>
              <h2 className="section-title font-display">
                Curriculum <span className="text-accent">vitae</span>
              </h2>
            </Reveal>

            <div className="flex flex-col gap-6">
              {resumeHighlights.map((section, sectionIndex) => (
                <div key={section.category}>
                  <h3 className="text-sm font-semibold text-[#F3F4F6] mb-3">
                    {section.category}
                  </h3>
                  <div className="flex flex-col gap-2.5">
                    {section.items.map((item, itemIndex) => (
                      <Reveal
                        key={`${section.category}-${item.title}`}
                        delay={staggerDelay(
                          resumeHighlights
                            .slice(0, sectionIndex)
                            .reduce((count, group) => count + group.items.length, 0) +
                            itemIndex
                        )}
                        onPointerMove={handleSpotlight}
                        className="resume-highlight glass-card card-spot rounded-2xl px-5 py-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2"
                      >
                        <div className="min-w-0">
                          <p className="font-semibold text-[#F3F4F6] text-sm">{item.title}</p>
                          <p className="text-xs text-[#A1A1AA] mt-0.5">{item.org}</p>
                        </div>
                        <span className="text-xs font-medium text-[#9CA3AF] flex-shrink-0 px-3 py-1.5 rounded-lg bg-white/[0.06] border border-white/10 whitespace-nowrap">
                          {item.period}
                        </span>
                      </Reveal>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: single action card + quick facts */}
          <div className="resume-side lg:sticky lg:top-28 flex flex-col gap-4">
            <Reveal
              delay={staggerDelay(0)}
              onPointerMove={handleSpotlight}
              className="no-print glass-card card-spot rounded-2xl p-8 flex flex-col gap-6"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 bg-[#3B82F6]/10 border border-[#3B82F6]/30">
                  <FileText size={24} className="text-[#60A5FA]" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-[#F3F4F6]">Yanuar Arifin Ilham</h3>
                  <p className="text-sm text-[#9CA3AF]">Curriculum Vitae · PDF · ATS-friendly</p>
                </div>
              </div>

              <p className="text-sm text-[#A1A1AA] leading-relaxed">
                Academic record, technical skills, and organizational experience in one
                document, formatted for applicant tracking systems.
              </p>

              <MagneticButton
                as="a"
                href={`${import.meta.env.BASE_URL}assets/resume.pdf`}
                download="Yanuar-Arifin-Ilham-CV.pdf"
                className="flex items-center justify-center gap-3 w-full min-h-[48px] py-4 rounded-xl font-semibold text-sm bg-[#F3F4F6] text-[#080808] hover:bg-white transition-colors duration-200"
                strength={0.2}
              >
                <Download size={16} aria-hidden="true" />
                Download CV (PDF)
              </MagneticButton>

              <p className="text-xs text-[#9CA3AF] text-center">
                Updated July 2026 · PDF format
              </p>
            </Reveal>

            {/* Quick facts */}
            <Reveal delay={staggerDelay(1)} className="glass-card rounded-2xl p-6 flex flex-col gap-4">
              <h4 className="font-semibold text-sm text-[#F3F4F6]">Quick facts</h4>
              {/* Confirm these details are current before publishing. */}
              {quickFacts.map(({ label, value }) => (
                <div key={label} className="flex flex-col gap-1">
                  <span className="text-xs font-medium text-[#9CA3AF]">{label}</span>
                  <span className="text-sm text-[#D1D5DB]">{value}</span>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
