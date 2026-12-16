import { Github, Instagram, Linkedin, Mail, ArrowUp } from 'lucide-react'

const socials = [
  { icon: Github, href: 'https://github.com/Pluuvv', label: 'GitHub' },
  { icon: Linkedin, href: 'https://linkedin.com/in/yanuararifinilham', label: 'LinkedIn' },
  { icon: Instagram, href: 'https://www.instagram.com/yyanuarif/', label: 'Instagram' },
  { icon: Mail, href: 'mailto:yanuararifinilham2019@gmail.com', label: 'Email' },
]

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="relative border-t border-white/10 bg-[#111111]">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#F3F4F6] flex items-center justify-center">
                <span className="text-base font-bold text-[#080808] font-display">Y</span>
              </div>
              <span className="font-display font-bold text-base text-[#F3F4F6]">Yanuar Arifin Ilham</span>
            </div>
            <p className="text-sm text-[#A1A1AA]">
              Data pipelines, BI analytics, cloud systems, and full-stack software.
            </p>
          </div>

          {/* Socials */}
          <div className="flex items-center gap-3">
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
          </div>

          {/* Back to top */}
          <button
            type="button"
            onClick={scrollToTop}
            className="w-11 h-11 min-w-[44px] flex-shrink-0 rounded-lg surface-interactive flex items-center justify-center text-[#A1A1AA] hover:text-[#F3F4F6]"
            aria-label="Back to top"
          >
            <ArrowUp size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-[#9CA3AF]">
          <p>© 2026 Yanuar Arifin Ilham. All rights reserved.</p>
          <p>Built with React and Vite</p>
        </div>
      </div>
    </footer>
  )
}
