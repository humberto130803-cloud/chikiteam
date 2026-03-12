import { motion } from 'framer-motion'
import { FaHeart, FaShieldAlt, FaGraduationCap } from 'react-icons/fa'

const values = [
  {
    icon: FaHeart,
    title: 'Ambiente de Amor',
    desc: 'Cada niño recibe atención personalizada, cariño genuino y el cuidado que merece.',
  },
  {
    icon: FaShieldAlt,
    title: 'Seguridad Total',
    desc: 'Instalaciones seguras, maestras capacitadas y supervisión constante durante toda la jornada.',
  },
  {
    icon: FaGraduationCap,
    title: 'Desarrollo Integral',
    desc: 'Estimulación temprana, independencia y preparación educativa desde los primeros años.',
  },
]

export default function About() {
  return (
    <section
      id="nosotros"
      className="py-24 relative overflow-hidden isolate"
      style={{ background: '#0D1B2A', WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background accent */}
      <div
        className="absolute top-0 right-0 w-1/2 h-full opacity-5"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=1920&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0D1B2A] via-[#0D1B2A]/80 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3]">
              <img
                src="/maps_photo_1.jpg"
                alt="Instalaciones de Chikiteam"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D1B2A]/60 to-transparent" />
            </div>

            {/* Floating badge */}
            <div
              className="absolute -bottom-6 -right-4 md:right-8 rounded-2xl px-6 py-4 shadow-xl text-center"
              style={{ background: '#FFD700' }}
            >
              <div
                className="text-3xl font-bold text-[#0D1B2A]"
                style={{ fontFamily: "'Fredoka One', cursive" }}
              >
                4.3 ★
              </div>
              <div
                className="text-xs font-semibold text-[#0D1B2A]/70 mt-1"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                Calificación Google
              </div>
            </div>

            {/* Decorative circle */}
            <div
              className="absolute -top-6 -left-6 w-24 h-24 rounded-full opacity-20"
              style={{ background: '#00C9A7' }}
            />
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <span
              className="text-xs font-bold tracking-[0.3em] uppercase mb-4 block"
              style={{ color: '#00C9A7', fontFamily: "'Outfit', sans-serif" }}
            >
              Quiénes somos
            </span>
            <h2
              className="text-4xl md:text-5xl text-white mb-6"
              style={{ fontFamily: "'Fredoka One', cursive" }}
            >
              Más que una guardería,{' '}
              <span style={{ color: '#FFD700' }}>una familia</span>
            </h2>
            <p
              className="text-white/70 text-base md:text-lg leading-relaxed mb-8"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              En <strong className="text-white">Chikiteam</strong> creemos que los primeros años
              de vida son fundamentales para el desarrollo de cada niño. Por eso, nuestro equipo de
              maestras dedicadas trabaja cada día para crear un entorno donde los niños se sienten
              seguros, amados y estimulados a crecer.
            </p>
            <p
              className="text-white/70 text-base md:text-lg leading-relaxed mb-10"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              El nombre <strong className="text-white">Chikiteam</strong> lo dice todo: somos el
              equipo de los más chikitos. Cada maestro, cada actividad y cada espacio está pensado
              con amor para tu familia.
            </p>

            {/* Values */}
            <div className="space-y-5">
              {values.map((v, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div
                    className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ background: '#FFD700' }}
                  >
                    <v.icon size={18} color="#0D1B2A" />
                  </div>
                  <div>
                    <h4
                      className="font-bold text-white mb-1"
                      style={{ fontFamily: "'Outfit', sans-serif" }}
                    >
                      {v.title}
                    </h4>
                    <p
                      className="text-white/60 text-sm leading-relaxed"
                      style={{ fontFamily: "'Outfit', sans-serif" }}
                    >
                      {v.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
