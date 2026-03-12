import { motion } from 'framer-motion'
import { FaMapMarkerAlt, FaPhoneAlt, FaClock, FaWhatsapp } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function Location() {
  return (
    <section id="contacto" className="py-24 bg-white">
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
            ¿Cómo llegar?
          </span>
          <h2
            className="text-4xl md:text-5xl text-[#0D1B2A]"
            style={{ fontFamily: "'Fredoka One', cursive" }}
          >
            Visítanos en Panamá
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-stretch">
          {/* Info panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2 rounded-3xl p-8 flex flex-col justify-between"
            style={{ background: '#0D1B2A' }}
          >
            <div className="space-y-8">
              <div>
                <h3
                  className="text-2xl text-white mb-6"
                  style={{ fontFamily: "'Fredoka One', cursive" }}
                >
                  Información de Contacto
                </h3>
              </div>

              <div className="flex items-start gap-4">
                <div
                  className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: '#FFD700' }}
                >
                  <FaMapMarkerAlt size={16} color="#0D1B2A" />
                </div>
                <div>
                  <div
                    className="font-bold text-white mb-1"
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  >
                    Dirección
                  </div>
                  <div
                    className="text-white/60 text-sm leading-relaxed"
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  >
                    {siteConfig.business.address}
                    <br />
                    {siteConfig.business.city}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div
                  className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: '#FFD700' }}
                >
                  <FaPhoneAlt size={16} color="#0D1B2A" />
                </div>
                <div>
                  <div
                    className="font-bold text-white mb-1"
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  >
                    Teléfono
                  </div>
                  <a
                    href={`tel:${siteConfig.business.phone}`}
                    className="text-white/60 text-sm hover:text-[#FFD700] transition-colors"
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  >
                    {siteConfig.business.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div
                  className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: '#FFD700' }}
                >
                  <FaClock size={16} color="#0D1B2A" />
                </div>
                <div>
                  <div
                    className="font-bold text-white mb-1"
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  >
                    Horario
                  </div>
                  {siteConfig.hours.map((h, i) => (
                    <div
                      key={i}
                      className="text-white/60 text-sm flex justify-between gap-4"
                      style={{ fontFamily: "'Outfit', sans-serif" }}
                    >
                      <span>{h.day}</span>
                      <span>{h.hours}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href={`https://wa.me/${siteConfig.business.whatsapp}?text=${encodeURIComponent(siteConfig.business.whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 flex items-center justify-center gap-2 px-6 py-4 rounded-2xl font-bold text-[#0D1B2A] hover:opacity-90 transition-opacity"
              style={{ background: '#FFD700', fontFamily: "'Outfit', sans-serif" }}
            >
              <FaWhatsapp size={20} />
              Escríbenos por WhatsApp
            </a>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-3 rounded-3xl overflow-hidden shadow-lg"
            style={{ minHeight: '400px' }}
          >
            <iframe
              title="Ubicación Chikiteam"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '400px' }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://maps.google.com/maps?q=Chikiteam+Casa+J-87+Av.+10C+Nte.+Panama&output=embed&z=15"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
