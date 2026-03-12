import { motion } from 'framer-motion'
import { FaBaby, FaBookOpen, FaClock, FaSun } from 'react-icons/fa'
import siteConfig from '../siteConfig'

const iconMap = { FaBaby, FaBookOpen, FaClock, FaSun }

export default function Services() {
  return (
    <section id="servicios" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span
            className="text-xs font-bold tracking-[0.3em] uppercase mb-3 block"
            style={{ color: '#00C9A7', fontFamily: "'Outfit', sans-serif" }}
          >
            Lo que ofrecemos
          </span>
          <h2
            className="text-4xl md:text-5xl text-[#0D1B2A]"
            style={{ fontFamily: "'Fredoka One', cursive" }}
          >
            Nuestros Programas
          </h2>
          <p
            className="mt-4 text-[#6B7280] max-w-xl mx-auto text-base md:text-lg"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            Diseñados para cada etapa del desarrollo, con amor, profesionalismo y un equipo dedicado a tu hijo.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {siteConfig.services.map((service, i) => {
            const Icon = iconMap[service.icon] || FaBaby
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative overflow-hidden rounded-3xl shadow-lg hover:shadow-2xl transition-shadow duration-300 bg-[#F8F9FA] isolate"
                style={{ WebkitTransform: 'translateZ(0)' }}
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  {/* Icon badge */}
                  <div
                    className="absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center"
                    style={{ background: service.color }}
                  >
                    <Icon size={18} color="#fff" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <span
                    className="text-xs font-semibold uppercase tracking-wider"
                    style={{ color: service.color, fontFamily: "'Outfit', sans-serif" }}
                  >
                    {service.subtitle}
                  </span>
                  <h3
                    className="text-xl text-[#0D1B2A] mt-1 mb-3"
                    style={{ fontFamily: "'Fredoka One', cursive" }}
                  >
                    {service.title}
                  </h3>
                  <p
                    className="text-sm text-[#6B7280] leading-relaxed"
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  >
                    {service.description}
                  </p>

                  {/* CTA */}
                  <a
                    href={`https://wa.me/${siteConfig.business.whatsapp}?text=${encodeURIComponent('Hola! Me interesa el programa de ' + service.title + '. ¿Pueden darme información?')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center text-sm font-bold gap-1 transition-colors"
                    style={{ color: service.color, fontFamily: "'Outfit', sans-serif" }}
                  >
                    Más información →
                  </a>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
