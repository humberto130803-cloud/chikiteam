const siteConfig = {
  business: {
    name: 'Chikiteam',
    tagline: 'El primer gran equipo de tu hijo',
    description:
      'En Chikiteam brindamos un ambiente cálido, seguro y estimulante para el desarrollo integral de los más pequeños. Somos su segundo hogar.',
    address: 'Casa J-87, Av. 10C Nte., Panamá',
    city: 'Ciudad de Panamá',
    phone: '238-5140',
    whatsapp: '5072385140',
    whatsappMessage: 'Hola! Me interesa inscribir a mi hijo en Chikiteam. ¿Podrían darme más información?',
    mapEmbed:
      'https://maps.google.com/maps?q=Chikiteam+Casa+J-87+Av+10C+Nte+Panama&output=embed&z=15',
    rating: 4.3,
    reviewCount: '15+',
  },

  hours: [
    { day: 'Lunes – Viernes', hours: '7:00 a.m. – 6:00 p.m.' },
    { day: 'Sábado', hours: 'Por confirmar' },
    { day: 'Domingo', hours: 'Cerrado' },
  ],

  services: [
    {
      id: 'maternal',
      icon: 'FaBaby',
      color: '#FFD700',
      title: 'Maternal',
      subtitle: 'De 0 a 2 años',
      description:
        'Cuidado especializado y estimulación temprana para bebés y niños pequeños. Un entorno de amor, seguridad y aprendizaje sensorial.',
      image: 'https://images.unsplash.com/photo-1519340241574-2cec6aef0c01?w=600&q=80',
    },
    {
      id: 'prekinder',
      icon: 'FaBookOpen',
      color: '#00C9A7',
      title: 'Pre-Kínder',
      subtitle: 'De 3 a 5 años',
      description:
        'Programa educativo completo que prepara a los niños para el kínder con actividades creativas, lenguaje, números y habilidades sociales.',
      image: 'https://images.unsplash.com/photo-1543248939-ff40856f65d4?w=600&q=80',
    },
    {
      id: 'jornada',
      icon: 'FaClock',
      color: '#FF6B6B',
      title: 'Jornada Completa',
      subtitle: '7:00 a.m. – 6:00 p.m.',
      description:
        'Servicio de cuidado y educación durante todo el día. Tus hijos están en manos expertas mientras tú trabajas con total tranquilidad.',
      image: 'https://images.unsplash.com/photo-1472162072942-cd5147eb3902?w=600&q=80',
    },
    {
      id: 'verano',
      icon: 'FaSun',
      color: '#FF9F43',
      title: 'Campamento de Verano',
      subtitle: 'Vacaciones escolares',
      description:
        'Programa especial de vacaciones con actividades recreativas, deportes, arte y aventura. ¡Los niños la pasan increíble!',
      image: 'https://images.unsplash.com/photo-1576765608866-5b51046452be?w=600&q=80',
    },
  ],

  trustStats: [
    { value: '7 AM', label: 'Apertura diaria', icon: 'FaSunrise' },
    { value: '6 PM', label: 'Cierre diario', icon: 'FaMoon' },
    { value: '4.3★', label: 'Calificación Google', icon: 'FaStar' },
    { value: '0–5', label: 'Años de edad', icon: 'FaChild' },
  ],

  reviews: [
    {
      name: 'Cinthia Birminghan',
      stars: 5,
      text: 'Mi hija estuvo en maternal y pre kínder, la ayudaron muchísimo en su evolución e independencia. Me la mimaron muchísimo, amaba estar jornada completa en Chikiteam. Sin duda alguna lo recomiendo de corazón.',
      avatar: 'C',
    },
    {
      name: 'María González',
      stars: 5,
      text: 'Las maestras son increíbles, muy cariñosas y profesionales. Mi hijo llegó tímido y en pocos meses se convirtió en el más activo del salón. Estoy muy feliz con Chikiteam.',
      avatar: 'M',
    },
    {
      name: 'Roberto Pérez',
      stars: 5,
      text: 'Excelente institución. El ambiente es muy familiar y se nota que los niños son felices ahí. La jornada completa fue perfecta para nuestra familia. Totalmente recomendado.',
      avatar: 'R',
    },
  ],

  faqs: [
    {
      q: '¿Qué edades atienden en Chikiteam?',
      a: 'Atendemos a niños desde los 0 meses hasta los 5 años, en nuestros programas de Maternal (0-2 años) y Pre-Kínder (3-5 años).',
    },
    {
      q: '¿Cuál es el horario de atención?',
      a: 'Ofrecemos jornada completa de 7:00 a.m. a 6:00 p.m. Para conocer el horario completo semanal, te invitamos a contactarnos directamente.',
    },
    {
      q: '¿Cómo puedo inscribir a mi hijo?',
      a: 'Puedes contactarnos por WhatsApp o llamarnos al 238-5140. Con gusto te orientamos sobre disponibilidad, requisitos y proceso de matrícula.',
    },
    {
      q: '¿Tienen programa de verano?',
      a: 'Sí, contamos con un Campamento de Verano especial durante las vacaciones escolares, con actividades recreativas, arte y mucha diversión.',
    },
    {
      q: '¿Qué incluye la jornada completa?',
      a: 'La jornada completa incluye cuidado y atención educativa, actividades de estimulación temprana, tiempo de juego supervisado y acompañamiento afectivo durante todo el día.',
    },
    {
      q: '¿Están ubicados en Ciudad de Panamá?',
      a: 'Sí, estamos en Casa J-87, Av. 10C Nte., en la Provincia de Panamá. Puedes consultarnos para indicaciones detalladas de cómo llegar.',
    },
  ],

  nav: [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Servicios', href: '#servicios' },
    { label: 'Nosotros', href: '#nosotros' },
    { label: 'Reseñas', href: '#resenas' },
    { label: 'Contacto', href: '#contacto' },
  ],
}

export default siteConfig
