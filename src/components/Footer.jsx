import { motion } from 'framer-motion'
import { FaPhoneAlt, FaMapMarkerAlt, FaWhatsapp } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function Footer() {
  const scrollTo = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="border-t border-white/10" style={{ background: '#0A1520' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-1 mb-4">
              <span
                className="text-3xl"
                style={{ fontFamily: "'Fredoka One', cursive", color: '#FFD700' }}
              >
                chiki
              </span>
              <span
                className="text-3xl"
                style={{ fontFamily: "'Fredoka One', cursive", color: '#FFFFFF' }}
              >
                team
              </span>
            </div>
            <p
              className="text-white/50 text-sm leading-relaxed max-w-xs"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Guardería y preescolar en Panamá. Un espacio de amor, aprendizaje y crecimiento para
              los más pequeños.
            </p>
          </motion.div>

          {/* Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4
              className="font-bold text-white mb-4 text-sm uppercase tracking-wider"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Navegación
            </h4>
            <ul className="space-y-2">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <button
                    onClick={() => scrollTo(item.href)}
                    className="text-white/50 hover:text-[#FFD700] text-sm transition-colors focus:outline-none"
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4
              className="font-bold text-white mb-4 text-sm uppercase tracking-wider"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Contacto
            </h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <FaMapMarkerAlt size={14} color="#FFD700" />
                <span
                  className="text-white/50 text-sm"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  {siteConfig.business.address}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <FaPhoneAlt size={14} color="#FFD700" />
                <a
                  href={`tel:${siteConfig.business.phone}`}
                  className="text-white/50 hover:text-[#FFD700] text-sm transition-colors"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  {siteConfig.business.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FaWhatsapp size={14} color="#FFD700" />
                <a
                  href={`https://wa.me/${siteConfig.business.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/50 hover:text-[#FFD700] text-sm transition-colors"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  WhatsApp
                </a>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p
            className="text-white/30 text-xs"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            © {new Date().getFullYear()} Chikiteam. Todos los derechos reservados.
          </p>
          <p
            className="text-white/30 text-xs"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            Desarrollado por{' '}
            <a
              href="https://axiomsais.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#00C9A7] hover:text-[#4DDDCA] transition-colors"
            >
              Axiom Software & AI Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
