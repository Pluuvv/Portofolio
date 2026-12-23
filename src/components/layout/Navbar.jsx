import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { scrollToSection } from '../../lib/scrollToSection'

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
  const reduce = useReducedMotion()
  const toggleBtnRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)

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
    scrollToSection(href.replace('#', ''))
  }

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50">
        <nav aria-label="Primary navigation" className={`mx-auto transition-all duration-500 ease-out ${scrolled ? 'mt-4' : 'mt-0'}`}>
          <div
            className={`
              flex items-center justify-between px-6
              transition-all duration-500 ease-out
              pt-4 pb-3 mx-4 md:mx-auto rounded-2xl
              ${scrolled
                ? 'md:max-w-5xl nav-pill shadow-[0_4px_24px_rgba(0,0,0,0.5)]'
                : 'max-w-7xl bg-transparent backdrop-blur-0 shadow-none border border-transparent'
              }
            `}
          >
            {/* Brand */}
            <a
              href="#home"
              onClick={(e) => { e.preventDefault(); handleNavClick('#home') }}
              aria-label="Yanuar Arifin, home"
              className="flex items-center justify-center sm:justify-start gap-2.5 sm:gap-3 min-h-[40px] min-w-[40px] flex-shrink-0 group"
            >
              <img
                src={`${import.meta.env.BASE_URL}assets/logo-light.png`}
                alt=""
                width={133}
                height={160}
                className="h-8 w-auto flex-shrink-0 transition-opacity group-hover:opacity-85"
              />
              <span className="font-display font-bold text-base text-[#F3F4F6] tracking-tight hidden sm:block group-hover:text-white transition-colors">
                Yanuar Arifin
              </span>
            </a>

            {/* Desktop Nav (full nav from 1024px; hamburger below) */}
            <div className="hidden lg:flex items-center gap-0.5">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.replace('#', '')
                return (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); handleNavClick(link.href) }}
                    whileTap={{ scale: 0.97 }}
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
                  </motion.a>
                )
              })}
            </div>

            {/* Direct actions */}
            <div className="hidden lg:flex items-center gap-1.5">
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
            initial={reduce ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 1 } : { opacity: 0, y: -12 }}
            transition={{ duration: reduce ? 0 : 0.2 }}
            className="fixed inset-x-4 top-20 z-40 rounded-xl surface-2 p-5 lg:hidden shadow-[0_16px_40px_rgba(0,0,0,0.65)] max-h-[calc(100dvh_-_6rem)] overflow-y-auto overscroll-contain"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.href) }}
                  whileTap={{ scale: 0.97 }}
                  className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors min-h-[44px] flex items-center ${
                    activeSection === link.href.replace('#', '')
                      ? 'bg-white/10 text-[#F3F4F6]'
                      : 'text-[#A1A1AA] hover:text-[#F3F4F6] hover:bg-white/05'
                  }`}
                >
                  {link.label}
                </motion.a>
              ))}
              <div className="mt-3 pt-3 border-t border-white/10 flex flex-col gap-3">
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
