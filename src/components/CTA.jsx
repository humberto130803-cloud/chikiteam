import { motion } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function CTA() {
  return (
    <section
      className="relative py-28 overflow-hidden isolate text-center"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1617791160536-598cf32026fb?w=1920&q=80)',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[#0D1B2A]/95 via-[#0D1B2A]/85 to-[#162436]/90" />

      {/* Glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-20 blur-3xl"
        style={{ background: '#FFD700' }}
      />

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span
            className="text-xs font-bold tracking-[0.3em] uppercase mb-5 block"
            style={{ color: '#00C9A7', fontFamily: "'Outfit', sans-serif" }}
          >
            Inscripciones abiertas
          </span>

          <h2
            className="text-4xl sm:text-5xl md:text-6xl text-white mb-6"
            style={{ fontFamily: "'Fredoka One', cursive" }}
          >
            ¿Listo para inscribir
            <br />
            a tu{' '}
            <span style={{ color: '#FFD700' }}>pequeño</span>?
          </h2>

          <p
            className="text-white/70 text-lg mb-10 max-w-xl mx-auto leading-relaxed"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            Contáctanos hoy y con gusto te orientamos sobre disponibilidad, programas y todo lo
            que necesitas saber para que tu hijo sea parte del{' '}
            <strong className="text-white">Chikiteam</strong>.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={`https://wa.me/${siteConfig.business.whatsapp}?text=${encodeURIComponent(siteConfig.business.whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-10 py-4 rounded-full font-bold text-base text-[#0D1B2A] hover:scale-105 transition-transform shadow-xl shadow-[#FFD700]/20"
              style={{ background: '#FFD700', fontFamily: "'Outfit', sans-serif" }}
            >
              <FaWhatsapp size={20} />
              Contáctanos por WhatsApp
            </a>
            <a
              href={`tel:${siteConfig.business.phone}`}
              className="flex items-center gap-2 px-10 py-4 rounded-full font-bold text-base text-white border-2 border-white/30 hover:border-[#FFD700] hover:text-[#FFD700] transition-all"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Llamar: {siteConfig.business.phone}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
