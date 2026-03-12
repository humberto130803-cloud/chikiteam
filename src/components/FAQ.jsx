import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiPlusSm, HiMinusSm } from 'react-icons/hi'
import siteConfig from '../siteConfig'

function FAQItem({ q, a, isOpen, onToggle }) {
  return (
    <div className="border-b border-white/10 last:border-0">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-5 text-left focus:outline-none group"
      >
        <span
          className="text-base md:text-lg font-semibold text-white group-hover:text-[#FFD700] transition-colors pr-4"
          style={{ fontFamily: "'Outfit', sans-serif" }}
        >
          {q}
        </span>
        <span
          className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors"
          style={{ background: isOpen ? '#FFD700' : '#1E3550' }}
        >
          {isOpen ? (
            <HiMinusSm size={18} color="#0D1B2A" />
          ) : (
            <HiPlusSm size={18} color="#ffffff" />
          )}
        </span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p
              className="pb-5 text-white/65 text-sm md:text-base leading-relaxed"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="py-24" style={{ background: '#0D1B2A' }}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span
            className="text-xs font-bold tracking-[0.3em] uppercase mb-3 block"
            style={{ color: '#00C9A7', fontFamily: "'Outfit', sans-serif" }}
          >
            Preguntas frecuentes
          </span>
          <h2
            className="text-4xl md:text-5xl text-white"
            style={{ fontFamily: "'Fredoka One', cursive" }}
          >
            Todo lo que necesitas{' '}
            <span style={{ color: '#FFD700' }}>saber</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="rounded-3xl p-6 md:p-8"
          style={{ background: '#162436' }}
        >
          {siteConfig.faqs.map((item, i) => (
            <FAQItem
              key={i}
              q={item.q}
              a={item.a}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
