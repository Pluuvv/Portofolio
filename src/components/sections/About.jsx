import Reveal from '../ui/Reveal'
import { staggerDelay } from '../../lib/motion'
import { handleSpotlight } from '../../lib/spotlight'

const disciplines = [
  { label: 'Data Science & BI', desc: 'Python, SQL, Tableau Public, Power BI, Looker Studio, ML Forecasting' },
  { label: 'Data Engineering',  desc: 'PostgreSQL, Pentaho PDI, Prefect 3, Star Schema ETL, Data Quality' },
  { label: 'Cloud & Backend',   desc: 'Docker, Kubernetes, ArgoCD GitOps, Prometheus, Quarkus, CodeIgniter 3' },
  { label: 'Mobile & UI/UX',    desc: 'Kotlin, Jetpack Compose, React, Figma, System Analysis' },
]

const approaches = [
  { title: 'Systematic', body: 'Architecture and design choices are grounded in data requirements and user context.' },
  { title: 'Collaborative', body: 'Experienced working across engineering teams, designers, and non-technical stakeholders.' },
  { title: 'Iterative', body: 'Built around verification checks, feedback cycles, and measurable improvements.' },
]

export default function About() {
  return (
    <section id="about" className="section-padding relative" aria-label="About section">
      <div className="max-w-7xl mx-auto px-6">
        <div className="about-grid grid lg:grid-cols-[1.1fr_0.9fr] gap-16 items-start">

          {/* Left: Bio */}
          <div className="flex flex-col gap-8">
            <Reveal className="flex flex-col gap-3">
              <span className="section-label">About</span>
              <h2 className="section-title font-display">
                From raw data to <span className="text-accent">working systems</span>
              </h2>
            </Reveal>

            <Reveal delay={staggerDelay(1)} className="flex flex-col gap-5 text-[#A1A1AA] text-base sm:text-lg leading-relaxed">
              <p>
                I am <span className="text-[#F3F4F6] font-semibold">Yanuar Arifin Ilham</span>, an Information Systems
                student at <span className="text-[#F3F4F6]">UPN Veteran Jakarta</span> (GPA 3.86) building
                end-to-end data products, analytical warehouses, cloud-native services, and full-stack apps.
              </p>
              <p>
                On the data and engineering side, I build reproducible ETL pipelines with{' '}
                <span className="text-[#F3F4F6]">PostgreSQL, Pentaho PDI, Prefect 3, and Python</span>, evaluate
                forecasting models, and ship dashboards in Tableau, Power BI, Looker Studio, and Streamlit.
              </p>
              <p>
                On the software and leadership side, I work on{' '}
                <span className="text-[#F3F4F6]">Kubernetes/GitOps services, Android and web apps</span>, and
                serve as Vice Chairperson of <span className="text-[#F3F4F6]">BEM FIK UPNVJ</span>, coordinating
                operations across 7 departments for 1,940+ computer science students.
              </p>
            </Reveal>

            {/* Identity tags */}
            <Reveal delay={staggerDelay(2)} className="flex flex-wrap gap-2">
              {[
                'Jakarta, Indonesia',
                '3rd Year (GPA 3.86)',
                'Information Systems',
                'UPN Veteran Jakarta',
                'Open to Internship',
              ].map((tag) => (
                <span key={tag} className="chip text-[#D1D5DB]">
                  {tag}
                </span>
              ))}
            </Reveal>

            <Reveal
              as="blockquote"
              delay={staggerDelay(3)}
              className="pl-4 border-l-2 border-[#3B82F6] text-[#A1A1AA] text-base leading-relaxed italic"
            >
              "Translating complex operational requirements into verifiable, data-driven digital solutions."
            </Reveal>
          </div>

          {/* Right: glass discipline panel + working approach */}
          <div className="flex flex-col gap-10">
            <Reveal delay={staggerDelay(0)}>
              <span className="section-label block mb-4">Disciplines</span>
              <div
                className="glass-card card-spot rounded-2xl p-6 sm:p-8"
                onPointerMove={handleSpotlight}
              >
                <div className="divide-y divide-white/10">
                  {disciplines.map((disc) => (
                    <div key={disc.label} className="py-4 first:pt-0 last:pb-0 flex flex-col gap-1">
                      <h3 className="font-semibold text-base text-[#F3F4F6]">{disc.label}</h3>
                      <p className="text-sm text-[#A1A1AA] leading-relaxed">{disc.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={staggerDelay(1)}>
              <span className="section-label block mb-4">Working Approach</span>
              <div className="flex flex-col gap-4">
                {approaches.map(({ title, body }) => (
                  <div key={title} className="text-sm leading-relaxed">
                    <span className="font-semibold text-[#F3F4F6]">{title}: </span>
                    <span className="text-[#A1A1AA]">{body}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

        </div>
      </div>
    </section>
  )
}
