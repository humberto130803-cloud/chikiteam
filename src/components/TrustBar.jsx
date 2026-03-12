import { motion } from 'framer-motion'
import { FaSun, FaMoon, FaStar, FaChild } from 'react-icons/fa'

const stats = [
  { icon: FaSun, value: '7:00 AM', label: 'Abrimos cada mañana' },
  { icon: FaMoon, value: '6:00 PM', label: 'Cierre vespertino' },
  { icon: FaStar, value: '4.3 ★', label: 'Calificación en Google' },
  { icon: FaChild, value: '0 – 5', label: 'Años de edad atendidos' },
]

export default function TrustBar() {
  return (
    <section className="relative overflow-hidden" style={{ background: '#FFD700' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col items-center text-center"
            >
              <s.icon className="mb-2" size={28} color="#0D1B2A" />
              <div
                className="text-3xl md:text-4xl font-bold text-[#0D1B2A] leading-none mb-1"
                style={{ fontFamily: "'Fredoka One', cursive" }}
              >
                {s.value}
              </div>
              <div
                className="text-xs font-semibold text-[#0D1B2A]/70 uppercase tracking-wider"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
