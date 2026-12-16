import { experiences } from '../../data/experience'

const typeLabels = {
  organization: 'Organization',
  academic: 'Academic',
  freelance: 'Freelance',
  work: 'Work Experience',
}

function ExperienceCard({ exp, index }) {
  const typeLabel = typeLabels[exp.type] || typeLabels.organization
  const isPrimary = exp.type === 'work' || exp.id === 1

  return (
    <div className="relative flex gap-6 sm:gap-8">
      {/* Timeline rail */}
      <div className="flex flex-col items-center flex-shrink-0 pt-2">
        <div
          className="w-2.5 h-2.5 rounded-full flex-shrink-0"
          style={{ background: isPrimary ? '#3B82F6' : '#9CA3AF' }}
        />
        {index < experiences.length - 1 && (
          <div className="w-px flex-1 mt-3 min-h-[48px] bg-white/10" />
        )}
      </div>

      {/* Card */}
      <article className="card-base flex-1 p-6 mb-6">
        <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
          <div className="flex flex-col gap-1.5">
            <span
              className={`inline-block text-xs font-semibold px-2.5 py-0.5 rounded-md w-fit ${
                isPrimary
                  ? 'bg-[#3B82F6]/15 text-[#60A5FA] border border-[#3B82F6]/30'
                  : 'bg-white/06 text-[#D1D5DB] border border-white/12'
              }`}
            >
              {typeLabel}
            </span>
            <h3 className="font-display font-bold text-base text-[#F3F4F6] leading-snug mt-1">
              {exp.role}
            </h3>
            <p className="text-[#A1A1AA] text-sm font-medium">{exp.organization}</p>
          </div>
          <span className="text-xs font-medium text-[#9CA3AF] flex-shrink-0 px-3 py-1 rounded-lg surface-2 whitespace-nowrap">
            {exp.period}
          </span>
        </div>

        <p className="text-[#A1A1AA] text-sm leading-relaxed mb-4">{exp.description}</p>

        <div className="flex flex-wrap gap-1.5">
          {exp.tags.map((tag) => (
            <span key={tag} className="chip text-[#D1D5DB]">
              {tag}
            </span>
          ))}
        </div>
      </article>
    </div>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="section-padding relative" aria-label="Experience section">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col gap-3 mb-12">
          <span className="section-label">Background</span>
          <h2 className="section-title font-display">
            Experience &amp; <span className="text-accent">Organizations</span>
          </h2>
          <p className="text-[#A1A1AA] text-base sm:text-lg max-w-xl leading-relaxed">
            Academic, organizational, and work roles from 2021 to present.
          </p>
        </div>

        <div className="max-w-3xl">
          {experiences.map((exp, i) => (
            <ExperienceCard key={exp.id} exp={exp} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
