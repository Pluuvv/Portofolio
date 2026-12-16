import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Home',       href: '#home' },
  { label: 'About',      href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects',   href: '#projects' },
  { label: 'Skills',     href: '#skills' },
  { label: 'Resume',     href: '#resume' },
  { label: 'Gallery',    href: '#gallery' },
  { label: 'Contact',    href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const toggleBtnRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)

      const sections = [...navLinks].reverse().map(l => l.href.replace('#', ''))
      for (const section of sections) {
        const el = document.getElementById(section)
        if (el && el.getBoundingClientRect().top <= 120) {
          setActiveSection(section)
          break
        }
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileOpen(false)
        toggleBtnRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  const handleNavClick = (href) => {
    setMobileOpen(false)
    const id = href.replace('#', '')
    const el = document.getElementById(id)
    if (!el) return
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' })
  }

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50">
        <nav aria-label="Primary navigation" className={`mx-auto transition-all duration-300 ${scrolled ? 'mt-3' : 'mt-0'}`}>
          <div
            className={`
              flex items-center justify-between px-6 py-3.5
              transition-all duration-300
              ${scrolled
                ? 'mx-4 md:mx-auto md:max-w-5xl nav-pill shadow-[0_4px_24px_rgba(0,0,0,0.5)]'
                : 'max-w-7xl mx-auto bg-[#080808]/85 border-b border-white/06'
              }
            `}
          >
            {/* Brand */}
            <a
              href="#home"
              onClick={(e) => { e.preventDefault(); handleNavClick('#home') }}
              className="flex items-center justify-center sm:justify-start gap-3 min-h-[44px] min-w-[44px] flex-shrink-0 group"
            >
              <div className="w-8 h-8 rounded-lg bg-[#F3F4F6] flex items-center justify-center">
                <span className="text-base font-bold text-[#080808] font-display leading-none">Y</span>
              </div>
              <span className="font-display font-bold text-base text-[#F3F4F6] tracking-tight hidden sm:block group-hover:text-white transition-colors">
                Yanuar Arifin
              </span>
            </a>

            {/* Desktop Nav (full nav from 1024px; hamburger below) */}
            <div className="hidden lg:flex items-center gap-0.5">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.replace('#', '')
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); handleNavClick(link.href) }}
                    className={`
                      relative inline-flex items-center min-h-[44px] px-2.5 text-sm font-medium rounded-lg transition-colors duration-200
                      ${isActive ? 'text-[#F3F4F6]' : 'text-[#A1A1AA] hover:text-[#F3F4F6]'}
                    `}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeNav"
                        className="absolute inset-0 rounded-lg"
                        style={{ background: 'rgba(255,255,255,0.08)' }}
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{link.label}</span>
                  </a>
                )
              })}
            </div>

            {/* Direct Email Action */}
            <div className="hidden lg:flex items-center">
              <a
                href="mailto:yanuararifinilham2019@gmail.com"
                className="inline-flex items-center min-h-[44px] px-4 rounded-lg text-sm font-semibold bg-[#F3F4F6] text-[#080808] hover:bg-white transition-colors duration-200"
              >
                Email Me
              </a>
            </div>

            {/* Mobile Menu Button (44x44px minimum tap target) */}
            <button
              ref={toggleBtnRef}
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden w-11 h-11 rounded-lg flex items-center justify-center text-[#D1D5DB] hover:text-white hover:bg-white/10 transition-colors"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-menu"
            >
              {mobileOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-4 top-20 z-40 rounded-xl surface-2 p-5 lg:hidden shadow-[0_16px_40px_rgba(0,0,0,0.65)]"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.href) }}
                  className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors min-h-[44px] flex items-center ${
                    activeSection === link.href.replace('#', '')
                      ? 'bg-white/10 text-[#F3F4F6]'
                      : 'text-[#A1A1AA] hover:text-[#F3F4F6] hover:bg-white/05'
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-3 pt-3 border-t border-white/10">
                <a
                  href="mailto:yanuararifinilham2019@gmail.com"
                  className="w-full py-3 rounded-lg text-sm font-semibold bg-[#F3F4F6] text-[#080808] hover:bg-white transition-colors flex items-center justify-center min-h-[44px]"
                >
                  Email Me
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
