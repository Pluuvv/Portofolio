import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, Github, Instagram, Linkedin, Mail } from 'lucide-react'
import MagneticButton from '../ui/MagneticButton'
import Reveal from '../ui/Reveal'
import { staggerDelay } from '../../lib/motion'
import { handleSpotlight } from '../../lib/spotlight'

const CONTACT_EMAIL = 'yanuararifinilham2019@gmail.com'

const socials = [
  {
    icon: Github,
    label: 'GitHub',
    handle: '@Pluuvv',
    href: 'https://github.com/Pluuvv',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    handle: 'Yanuar Arifin Ilham',
    href: 'https://linkedin.com/in/yanuararifinilham',
  },
  {
    icon: Instagram,
    label: 'Instagram',
    handle: '@yyanuarif',
    href: 'https://www.instagram.com/yyanuarif/',
  },
  {
    icon: Mail,
    label: 'Email',
    handle: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
  },
]

const initialForm = { name: '', email: '', subject: '', message: '' }

function FieldError({ id, children }) {
  if (!children) return null
  return (
    <p id={id} className="text-xs text-red-300">
      {children}
    </p>
  )
}

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | draft

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: undefined }))
    if (status === 'draft') setStatus('idle')
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Enter your name.'
    const email = form.email.trim()
    if (!email) next.email = 'Enter your email address.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'Enter a valid email address.'
    if (!form.message.trim()) next.message = 'Write a short message.'
    return next
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)
    const firstError = Object.keys(nextErrors)[0]
    if (firstError) {
      setStatus('idle')
      document.getElementById(firstError)?.focus()
      return
    }

    // mailto fallback: opens the visitor's email app with a prefilled draft
    const subject = encodeURIComponent(form.subject.trim() || 'Portfolio Inquiry')
    const body = encodeURIComponent(`Hi Yanuar,\n\n${form.message.trim()}\n\n${form.name.trim()}\n${form.email.trim()}`)
    window.open(`mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`, '_self')
    setStatus('draft')
  }

  const inputClass = (hasError) =>
    `w-full px-4 py-3 rounded-xl text-sm text-[#F3F4F6] placeholder:text-[#9CA3AF] bg-black/30 border transition-colors ${
      hasError ? 'border-red-400/70' : 'border-white/12 hover:border-white/25'
    }`

  return (
    <section id="contact" className="section-padding relative" aria-label="Contact section">
      <div className="max-w-7xl mx-auto px-6">
        <div className="contact-grid grid lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-16 items-start">
          {/* Left: info */}
          <div className="flex flex-col gap-8">
            <Reveal className="flex flex-col gap-4">
              <span className="section-label">Contact</span>
              <h2 className="section-title font-display">
                Tell me what <span className="text-accent">needs building</span>.
              </h2>
              <p className="text-[#A1A1AA] text-base sm:text-lg leading-relaxed max-w-md">
                Send a note about an internship role, a data or BI project, or a web or
                mobile build. I usually reply within 24 to 48 hours.
              </p>
            </Reveal>

            {/* Flat metadata strip: location and availability without a badge */}
            <Reveal delay={staggerDelay(1)} as="dl" className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-6 border-y border-white/10">
              <div className="flex flex-col gap-1">
                <dt className="text-xs font-semibold text-[#9CA3AF]">Based in</dt>
                <dd className="text-sm font-medium text-[#F3F4F6]">Jakarta, Indonesia (open to remote)</dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="text-xs font-semibold text-[#9CA3AF]">Availability</dt>
                <dd className="text-sm font-medium text-[#F3F4F6]">Internship &amp; freelance</dd>
              </div>
            </Reveal>

            {/* Socials */}
            <Reveal delay={staggerDelay(2)} className="no-print flex flex-col gap-3">
              <h3 className="text-sm font-semibold text-[#F3F4F6]">Find me on</h3>
              {socials.map(({ icon: Icon, label, handle, href }) => {
                const isExternal = href.startsWith('http')
                return (
                  <motion.a
                    key={label}
                    href={href}
                    {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.99 }}
                    onPointerMove={handleSpotlight}
                    className="glass-card card-spot rounded-2xl flex items-center gap-4 p-4 group"
                  >
                    <span className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 bg-white/5 border border-white/10 text-[#D1D5DB] group-hover:text-white transition-colors">
                      <Icon size={17} aria-hidden="true" />
                    </span>
                    <span className="flex flex-col min-w-0">
                      <span className="text-sm font-semibold text-[#F3F4F6]">{label}</span>
                      <span className="text-xs text-[#A1A1AA] break-all">{handle}</span>
                    </span>
                    {isExternal && <span className="sr-only"> (opens in a new tab)</span>}
                  </motion.a>
                )
              })}
            </Reveal>
          </div>

          {/* Right: form card */}
          <Reveal
            delay={staggerDelay(1)}
            onPointerMove={handleSpotlight}
            className="no-print glass-card card-spot rounded-2xl p-6 sm:p-8"
          >
            <div className="flex items-start gap-3 mb-6">
              <span className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 bg-[#3B82F6]/10 border border-[#3B82F6]/30 text-[#60A5FA]">
                <Mail size={18} aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display font-bold text-lg text-[#F3F4F6]">Compose a message</h3>
                <p className="text-sm text-[#9CA3AF] leading-relaxed mt-0.5">
                  This opens your email app with the message prefilled. Nothing is sent
                  until you press Send there.
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-sm font-medium text-[#D1D5DB]">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    aria-invalid={errors.name ? 'true' : undefined}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                    className={inputClass(errors.name)}
                  />
                  <FieldError id="name-error">{errors.name}</FieldError>
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-sm font-medium text-[#D1D5DB]">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    aria-invalid={errors.email ? 'true' : undefined}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    className={inputClass(errors.email)}
                  />
                  <FieldError id="email-error">{errors.email}</FieldError>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="subject" className="text-sm font-medium text-[#D1D5DB]">
                  Subject <span className="text-[#9CA3AF] font-normal">(optional)</span>
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="What is this about?"
                  className={inputClass(false)}
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-sm font-medium text-[#D1D5DB]">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project, timeline, or the role you are hiring for."
                  aria-invalid={errors.message ? 'true' : undefined}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  className={`${inputClass(errors.message)} resize-none`}
                />
                <FieldError id="message-error">{errors.message}</FieldError>
              </div>

              <MagneticButton
                as="button"
                type="submit"
                aria-describedby="form-status"
                className="flex items-center justify-center gap-3 w-full min-h-[48px] py-4 rounded-xl font-semibold text-sm transition-colors duration-200 mt-1 bg-[#F3F4F6] text-[#080808] hover:bg-white"
                strength={0.2}
              >
                <Send size={16} aria-hidden="true" />
                Open Email Draft
              </MagneticButton>

              <p
                id="form-status"
                role="status"
                aria-live="polite"
                className="text-sm text-[#A1A1AA] leading-relaxed min-h-[1.25rem]"
              >
                {status === 'draft' ? (
                  <>
                    Your email app should now be open with a draft addressed to {CONTACT_EMAIL}.
                    Press Send there to deliver it. If nothing opened,{' '}
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="text-[#60A5FA] underline underline-offset-2 hover:text-[#F3F4F6]"
                    >
                      email me directly
                    </a>
                    .
                  </>
                ) : null}
              </p>
            </form>
          </Reveal>

          {/* Print/PDF contact summary replaces the interactive form */}
          <div className="print-only contact-print">
            <p className="text-sm text-[#A1A1AA] leading-relaxed">
              <strong className="text-[#F3F4F6]">Email:</strong> {CONTACT_EMAIL}
            </p>
            <p className="text-sm text-[#A1A1AA] leading-relaxed">
              <strong className="text-[#F3F4F6]">Location:</strong> Jakarta, Indonesia (open to remote)
            </p>
            <p className="text-sm text-[#A1A1AA] leading-relaxed">
              <strong className="text-[#F3F4F6]">Availability:</strong> Internship &amp; freelance
            </p>
            <p className="text-sm text-[#A1A1AA] leading-relaxed">
              <strong className="text-[#F3F4F6]">Profiles:</strong> github.com/Pluuvv ·
              linkedin.com/in/yanuararifinilham · instagram.com/yyanuarif
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
