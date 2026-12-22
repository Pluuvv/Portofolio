import { Github, Instagram, Linkedin, Mail, ArrowUp } from 'lucide-react'
import ExportPdfButton from '../ui/ExportPdfButton'

const socials = [
  { icon: Github, href: 'https://github.com/Pluuvv', label: 'GitHub' },
  { icon: Linkedin, href: 'https://linkedin.com/in/yanuararifinilham', label: 'LinkedIn' },
  { icon: Instagram, href: 'https://www.instagram.com/yyanuarif/', label: 'Instagram' },
  { icon: Mail, href: 'mailto:yanuararifinilham2019@gmail.com', label: 'Email' },
]

export default function Footer() {
  const scrollToTop = () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
  }

  return (
    <footer className="footer-root relative border-t border-white/10">
      <div className="footer-inner max-w-7xl mx-auto px-6 py-14">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <div className="flex items-center gap-3">
              <img
                src={`${import.meta.env.BASE_URL}assets/logo-light.png`}
                alt=""
                width={133}
                height={160}
                className="h-8 w-auto flex-shrink-0"
              />
              <span className="font-display font-bold text-base text-[#F3F4F6]">Yanuar Arifin Ilham</span>
            </div>
            <p className="text-sm text-[#A1A1AA]">
              Data pipelines, BI analytics, cloud systems, and full-stack software.
            </p>
          </div>

          {/* Actions: the single export entry point, socials, back to top */}
          <div className="no-print flex flex-col items-center md:items-end gap-3">
            <div className="flex items-center justify-center flex-wrap gap-3">
              <ExportPdfButton className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-lg bg-[#3B82F6]/12 border border-[#3B82F6]/35 text-sm font-semibold text-[#F3F4F6] hover:bg-[#3B82F6]/20 hover:border-[#93C5FD]/50 transition-colors" />
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-11 h-11 min-w-[44px] flex-shrink-0 rounded-lg surface-interactive flex items-center justify-center text-[#A1A1AA] hover:text-[#F3F4F6]"
                >
                  <Icon size={18} aria-hidden="true" />
                </a>
              ))}
              <button
                type="button"
                onClick={scrollToTop}
                className="w-11 h-11 min-w-[44px] flex-shrink-0 rounded-lg surface-interactive flex items-center justify-center text-[#A1A1AA] hover:text-[#F3F4F6]"
                aria-label="Back to top"
              >
                <ArrowUp size={18} aria-hidden="true" />
              </button>
            </div>
            <p className="text-xs text-[#9CA3AF] leading-relaxed text-center md:text-right">
              Export to PDF opens the print dialog. Choose Save as PDF as the destination.
            </p>
          </div>
        </div>

        <div className="footer-bottom mt-10 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-[#9CA3AF]">
          <p>© 2026 Yanuar Arifin Ilham. All rights reserved.</p>
          <p>Built with React and Vite</p>
        </div>
      </div>
    </footer>
  )
}
