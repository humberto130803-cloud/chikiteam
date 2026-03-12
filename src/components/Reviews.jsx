import { motion } from 'framer-motion'
import { FaStar, FaQuoteLeft } from 'react-icons/fa'
import siteConfig from '../siteConfig'

function StarRow({ count }) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <FaStar key={i} size={14} color={i < count ? '#FFD700' : '#374151'} />
      ))}
    </div>
  )
}

export default function Reviews() {
  return (
    <section
      id="resenas"
      className="py-24 relative overflow-hidden isolate"
      style={{ background: '#162436', WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background texture */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1920&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div className="absolute inset-0 bg-[#162436]/80" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            Lo que dicen los padres
          </span>
          <h2
            className="text-4xl md:text-5xl text-white"
            style={{ fontFamily: "'Fredoka One', cursive" }}
          >
            Familias que{' '}
            <span style={{ color: '#FFD700' }}>confían en nosotros</span>
          </h2>
        </motion.div>

        {/* Reviews grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {siteConfig.reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative rounded-2xl p-6 md:p-8"
              style={{ background: '#1E3550' }}
            >
              {/* Quote icon */}
              <FaQuoteLeft size={32} color="#FFD700" className="opacity-30 mb-4" />

              {/* Stars */}
              <StarRow count={review.stars} />

              {/* Text */}
              <p
                className="mt-4 mb-6 text-white/80 leading-relaxed text-sm md:text-base"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                "{review.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-[#0D1B2A] font-bold text-sm"
                  style={{ background: '#FFD700', fontFamily: "'Fredoka One', cursive" }}
                >
                  {review.avatar}
                </div>
                <div>
                  <div
                    className="font-bold text-white text-sm"
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  >
                    {review.name}
                  </div>
                  <div
                    className="text-xs text-white/50"
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  >
                    Padre / Madre de familia
                  </div>
                </div>
              </div>

              {/* Decorative */}
              <div
                className="absolute top-0 right-0 w-16 h-16 rounded-tr-2xl opacity-10"
                style={{ background: '#00C9A7' }}
              />
            </motion.div>
          ))}
        </div>

        {/* Google rating footer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 flex flex-col items-center gap-2"
        >
          <StarRow count={5} />
          <p
            className="text-white/50 text-sm mt-1"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            Calificación{' '}
            <strong className="text-white">4.3 / 5</strong> en Google Maps
          </p>
        </motion.div>
      </div>
    </section>
  )
}
