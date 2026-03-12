import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiMenuAlt3, HiX } from 'react-icons/hi'
import siteConfig from '../siteConfig'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const handleNav = (href) => {
    setOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#0D1B2A]/95 backdrop-blur-sm shadow-lg shadow-black/30' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <button
          onClick={() => handleNav('#inicio')}
          className="flex items-center gap-1 focus:outline-none"
        >
          <span
            className="text-2xl md:text-3xl leading-none"
            style={{ fontFamily: "'Fredoka One', cursive", color: '#FFD700' }}
          >
            chiki
          </span>
          <span
            className="text-2xl md:text-3xl leading-none"
            style={{ fontFamily: "'Fredoka One', cursive", color: '#FFFFFF' }}
          >
            team
          </span>
          <span
            className="ml-1 text-xs font-bold tracking-widest uppercase"
            style={{ color: '#00C9A7', fontFamily: "'Outfit', sans-serif" }}
          >
            panamá
          </span>
        </button>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-8">
          {siteConfig.nav.map((item) => (
            <li key={item.href}>
              <button
                onClick={() => handleNav(item.href)}
                className="text-white/80 hover:text-[#FFD700] transition-colors text-sm font-medium tracking-wide focus:outline-none"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                {item.label}
              </button>
            </li>
          ))}
          <li>
            <button
              onClick={() => handleNav('#contacto')}
              className="px-5 py-2 rounded-full text-sm font-bold text-[#0D1B2A] bg-[#FFD700] hover:bg-[#FFE94D] transition-colors focus:outline-none"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Inscribir ahora
            </button>
          </li>
        </ul>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-white focus:outline-none"
          onClick={() => setOpen(!open)}
          aria-label="Menú"
        >
          {open ? <HiX size={28} /> : <HiMenuAlt3 size={28} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-[#0D1B2A]/98 backdrop-blur-sm border-t border-white/10 px-6 pb-6 pt-4"
          >
            <ul className="flex flex-col gap-4">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <button
                    onClick={() => handleNav(item.href)}
                    className="w-full text-left text-white/80 hover:text-[#FFD700] transition-colors text-lg font-medium focus:outline-none"
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
              <li className="pt-2">
                <button
                  onClick={() => handleNav('#contacto')}
                  className="w-full px-6 py-3 rounded-full font-bold text-[#0D1B2A] bg-[#FFD700] hover:bg-[#FFE94D] transition-colors focus:outline-none"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  Inscribir ahora
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
