import { motion } from 'framer-motion'
import { FaWhatsapp, FaPhoneAlt } from 'react-icons/fa'
import { HiArrowDown } from 'react-icons/hi'
import siteConfig from '../siteConfig'

export default function Hero() {
  const scrollToServices = () => {
    document.querySelector('#servicios')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="inicio"
      className="relative flex flex-col justify-center items-center text-center overflow-hidden isolate"
      style={{
        minHeight: '100dvh',
        WebkitTransform: 'translateZ(0)',
      }}
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1920&q=80)',
        }}
      />

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0D1B2A]/90 via-[#0D1B2A]/75 to-[#0D1B2A]/95" />
      <div className="absolute inset-0 bg-[#0D1B2A]/40" />

      {/* Decorative elements */}
      <div
        className="absolute top-1/4 left-0 w-64 h-64 rounded-full opacity-10 blur-3xl"
        style={{ background: '#FFD700' }}
      />
      <div
        className="absolute bottom-1/4 right-0 w-72 h-72 rounded-full opacity-10 blur-3xl"
        style={{ background: '#00C9A7' }}
      />

      {/* Content */}
      <div className="relative z-10 px-4 max-w-5xl mx-auto w-full pt-24 pb-16">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center gap-3 mb-6"
        >
          <div className="h-px w-12" style={{ background: '#FFD700' }} />
          <span
            className="text-xs font-bold tracking-[0.3em] uppercase"
            style={{ color: '#FFD700', fontFamily: "'Outfit', sans-serif" }}
          >
            Guardería & Preescolar en Panamá
          </span>
          <div className="h-px w-12" style={{ background: '#FFD700' }} />
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-tight text-white mb-6"
          style={{ fontFamily: "'Fredoka One', cursive" }}
        >
          El primer gran
          <br />
          <span style={{ color: '#FFD700' }}>equipo</span> de
          <br />
          tu hijo
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-lg md:text-xl text-white/75 max-w-2xl mx-auto mb-10 leading-relaxed"
          style={{ fontFamily: "'Outfit', sans-serif" }}
        >
          Un ambiente cálido, seguro y estimulante donde los más pequeños crecen,
          aprenden y se divierten. Jornada completa de{' '}
          <span className="text-white font-semibold">7:00 a.m. a 6:00 p.m.</span>
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href={`https://wa.me/${siteConfig.business.whatsapp}?text=${encodeURIComponent(siteConfig.business.whatsappMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-8 py-4 rounded-full font-bold text-base text-[#0D1B2A] hover:scale-105 transition-transform shadow-lg shadow-[#FFD700]/30"
            style={{ background: '#FFD700', fontFamily: "'Outfit', sans-serif" }}
          >
            <FaWhatsapp size={20} />
            Conoce nuestros programas
          </a>
          <a
            href={`tel:${siteConfig.business.phone}`}
            className="flex items-center gap-2 px-8 py-4 rounded-full font-bold text-base text-white border-2 border-white/30 hover:border-white/60 hover:bg-white/10 transition-all"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            <FaPhoneAlt size={16} />
            {siteConfig.business.phone}
          </a>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-6 mt-12 text-white/50 text-sm"
          style={{ fontFamily: "'Outfit', sans-serif" }}
        >
          {['Maternal 0–2 años', 'Pre-Kínder 3–5 años', 'Jornada Completa', 'Campamento de Verano'].map(
            (tag) => (
              <span key={tag} className="flex items-center gap-2">
                <span style={{ color: '#00C9A7' }}>✓</span>
                {tag}
              </span>
            )
          )}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToServices}
        initial={{ opacity: 0, y: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40 hover:text-white/70 transition-colors focus:outline-none"
        aria-label="Scroll"
      >
        <HiArrowDown size={28} />
      </motion.button>
    </section>
  )
}
