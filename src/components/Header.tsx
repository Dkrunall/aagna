import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { scrollToSection } from '../utils/scroll'

export default function Header({ minimal = false }: { minimal?: boolean }) {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleMenu = () => setIsOpen(!isOpen)

  const navLinks = [
    { name: 'Services', id: 'services' },
    { name: 'Work', id: 'work' },
    { name: 'About', id: 'about' },
    { name: 'Contact', id: 'contact' },
  ]

  const handleNavClick = (id: string) => {
    setIsOpen(false)
    scrollToSection(id)
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-4 lg:px-8 pt-3 sm:pt-4"
      style={{ paddingLeft: 'max(0.75rem, env(safe-area-inset-left))', paddingRight: 'max(0.75rem, env(safe-area-inset-right))' }}>
      <div className={`max-w-7xl mx-auto header-floating rounded-full transition-all duration-500 ${scrolled
          ? 'px-6 sm:px-8 py-3 shadow-2xl'
          : 'px-6 sm:px-8 py-4 md:py-5 shadow-lg'
        }`}>
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button onClick={() => scrollToSection('hero')} className="flex items-center gap-2 sm:gap-3 group">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-lg sm:text-xl shadow-neon">
              A
            </div>
            <span className="font-display font-bold text-lg sm:text-xl tracking-tight group-hover:text-primary transition-colors">Aagna</span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            {navLinks.map(link => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.id)}
                className="text-sm font-medium text-neutral-400 hover:text-white transition-colors relative group cursor-pointer"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full" />
              </button>
            ))}
            <button onClick={() => handleNavClick('contact')} className="btn-primary text-sm px-5 py-2.5">
              Get in Touch
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 text-white hover:text-primary transition-colors touch-manipulation"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden mt-2 mx-auto max-w-7xl overflow-hidden"
          >
            <div className="header-floating rounded-3xl px-4 sm:px-6 py-6">
              <div className="flex flex-col gap-1">
                {navLinks.map(link => (
                  <button
                    key={link.name}
                    onClick={() => handleNavClick(link.id)}
                    className="text-left text-lg font-medium text-neutral-300 hover:text-primary transition-colors py-3 px-2 rounded-xl hover:bg-white/5 touch-manipulation"
                  >
                    {link.name}
                  </button>
                ))}
                <button
                  onClick={() => handleNavClick('contact')}
                  className="btn-primary text-center mt-3 w-full"
                >
                  Get in Touch
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}