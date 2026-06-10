import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import type { Variants } from "framer-motion";
import logoJS from './assets/logo-js.png';
import fotoGrua from './assets/rampa.jpg';
import fotoAljibe from './assets/aljibe.jpg';
import { 
  Droplet, 
  Wrench, 
  Compass, 
  Phone, 
  CheckCircle2, 
  ShieldCheck, 
  ArrowRight, 
  Waves, 
  Star, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Truck, 
  HelpCircle, 
  Droplets
} from 'lucide-react';

// Contact parameters
const CONTACT_PHONE = '+56993645983';
const CONTACT_PHONE_DISPLAY = '+56 9 9364 5983';

// Animation variants explicitly typed using type-only import
const bentoContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const bentoCardVariants: Variants = {
  hidden: { opacity: 0, scale: 0.94, y: 15 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15,
    },
  },
};

export default function App() {
  // Gallery filtering and lightbox states
  const [galleryFilter, setGalleryFilter] = useState('todos');
  const [selectedProject, setSelectedProject] = useState<any | null>(null);

  // Testimonials index state
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // FAQ accordion state
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Simplified WhatsApp message link
  const whatsappUrl = "https://wa.me/56993645983?text=Hola%20Perforaciones%20J%26S%2C%20me%20gustar%C3%ADa%20cotizar%20un%20pozo%20para%20mi%20terreno";

  // Simplified friendly services data focused on benefits with aquatic icons
  const services = [
    {
      id: 'pozo',
      title: 'Perforación de Pozo Profundo',
      benefit: 'Garantizamos el abastecimiento seguro de agua en todo tipo de terrenos',
      desc: 'Realizamos perforación de pozo profundo utilizando sistema simultáneo avanzado. Garantizamos el abastecimiento seguro de agua en todo tipo de terrenos. Nos adaptamos al 100% a la necesidad de su proyecto y presupuesto, trabajando con entubación en tuberías de acero al carbono o PVC hidráulico de alta presión en los diámetros óptimos que requiera su terreno.',
      icon: Waves,
      highlights: ['Sistema simultáneo avanzado', 'Tuberías de acero al carbono o PVC', 'Adaptación completa al terreno']
    },
    {
      id: 'limpieza',
      title: 'Suministro de Materiales y Habilitación de Pozo',
      benefit: 'Equipamiento completo llave en mano y automatizado',
      desc: 'Equipamiento completo llave en mano para dejar su pozo totalmente operativo y automatizado. Incluye el lavado profundo de pozo, instalación de sello sanitario estanco, tapa de pozo, suministro de bomba sumergible adaptada a la profundidad requerida, cañerías de alta presión, conexión eléctrica, caja guarda motor y controlador de presión inteligente.',
      icon: Wrench,
      highlights: ['Lavado profundo de pozo', 'Bomba sumergible a medida', 'Controlador inteligente de presión']
    },
    {
      id: 'bombeo',
      title: 'Pruebas de Bombeo y Certificación',
      benefit: 'Medición, control y certificación del rendimiento real',
      desc: 'Medición, control y certificación del rendimiento real de su captación de agua. Realizamos pruebas de bombeo continuas con equipo sumergible para comprobar y asegurar de forma transparente el caudal máximo de agua de su pozo (medido en litros por segundo).',
      icon: ShieldCheck,
      highlights: ['Pruebas de bombeo continuas', 'Aseguramiento del caudal máximo', 'Certificación transparente de caudal']
    }
  ];

  // Gallery of actual successfully delivered projects
  const galleryProjects = [
    {
      id: 1,
      title: 'Pozo de Agua en Pirque',
      desc: 'Captación exitosa de agua limpia a 45 metros de profundidad para irrigación y red domiciliaria familiar.',
      category: 'perforaciones',
      img: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80',
      specs: 'Profundidad: 45 metros'
    },
    {
      id: 2,
      title: 'Bomba Sumergible en Lampa',
      desc: 'Montaje de bomba inteligente sumergible con tablero de control de sensores contra funcionamiento en seco.',
      category: 'instalaciones',
      img: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80',
      specs: 'Potencia: 3.0 HP Automática'
    },
    {
      id: 3,
      title: 'Mantenimiento en Melipilla',
      desc: 'Soplado con compresor industrial logrando remover 100% de sedimentos arcillosos y revitalizando el caudal original.',
      category: 'limpiezas',
      img: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80',
      specs: 'Presión de Soplado: 14 Bar'
    },
    {
      id: 4,
      title: 'Abastecimiento en Colina',
      desc: 'Perforación entubada y camisa de acero ASTM para garantizar durabilidad absoluta contra movimientos terrestres.',
      category: 'perforaciones',
      img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80',
      specs: 'Diámetro: 6 Pulgadas'
    },
    {
      id: 5,
      title: 'Presurización en Curacaví',
      desc: 'Instalación de Hidropack de alta duración combinado con presostatos sensores integrados para el hogar rural.',
      category: 'instalaciones',
      img: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=800&q=80',
      specs: 'Sistema Hidropack de 100L'
    }
  ];

  // Testimonials (friendly reviews from real local families)
  const testimonials = [
    {
      id: 1,
      name: 'Carlos Mendoza',
      location: 'Melipilla, RM',
      role: 'Parcela de Recreo',
      text: 'Tenía un pozo seco y en menos de 3 días Perforaciones J&S lo profundizó y reinstaló todo. Don Freddy González Núñez fue súper transparente con los costos. ¡Excelente trabajo!',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&h=120&q=80',
      rating: 5
    },
    {
      id: 2,
      name: 'Elena Espinoza',
      location: 'Lampa, RM',
      role: 'Productora Agrícola',
      text: 'Excelente experiencia. Encontraron agua a los 35 metros con maquinaria impecable. El caudal es impresionante y el sistema automático de la bomba sumergible funciona de maravilla.',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&h=120&q=80',
      rating: 5
    },
    {
      id: 3,
      name: 'Gustavo Ruiz',
      location: 'Pirque, RM',
      role: 'Fundo Familiar',
      text: 'Rapidez y seriedad impecables. Don Freddy González Núñez vino a evaluar el terreno directamente y realizaron la perforación óptima sin contratiempos. 100% recomendados.',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=120&h=120&q=80',
      rating: 5
    }
  ];

  // Simple FAQs
  const faqs = [
    {
      q: '¿Cómo aseguran encontrar agua en mi terreno?',
      a: 'Don Freddy González Núñez realiza una evaluación técnica del mapa de napas y registros de pozos colindantes en la zona. Esto nos permite asegurar con gran probabilidad la captación adecuada y segura antes de iniciar.'
    },
    {
      q: '¿Cuánto tiempo aproximado tarda la faena?',
      a: 'La perforación, el entubado pesado de acero y la limpieza neumática para dejar el agua corriente toma habitualmente entre 2 a 5 días como máximo.'
    },
    {
      q: '¿Qué garantía tengo del pozo frente a sequías o temblores?',
      a: 'Nuestros pozos están entubados en camisas de acero estructural continuo de alta resistencia, impidiendo derrumbes. Al perforar en napas estables de profundidad aseguramos provisión continua.'
    },
    {
      q: '¿Se requiere de algún permiso para la perforación?',
      a: 'Le brindamos toda la orientación simple que necesite para la inscripción adecuada de sus aguas ante la Dirección General de Aguas (DGA) de forma expedita.'
    }
  ];

  const filteredProjects = useMemo(() => {
    if (galleryFilter === 'todos') return galleryProjects;
    return galleryProjects.filter(p => p.category === galleryFilter);
  }, [galleryFilter]);

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-sky-100 to-blue-200/60 text-slate-800 font-sans selection:bg-blue-600 selection:text-white relative overflow-x-hidden">
      
      {/* RADIANT CELESTIAL AMBIENT BACKGROUNDS */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-50 via-sky-100 to-blue-200/60 pointer-events-none -z-10" />
      <div className="absolute top-0 left-12 w-96 h-96 bg-blue-1050/5 rounded-full filter blur-3xl pointer-events-none -z-10 animate-pulse" />
      <div className="absolute top-1/3 right-12 w-80 h-80 bg-sky-200/20 rounded-full filter blur-3xl pointer-events-none -z-10" />

      {/* HEADER / NAVIGATION */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-sky-100/80 py-4 sm:py-5" id="navbar-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Brand Logo with Smooth Scroll to Top */}
          <a 
            href="#navbar-section" 
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            id="brand-logo-nav"
            className="flex items-center group cursor-pointer"
          >
            <img 
              src={logoJS} 
              alt="Logo Perforaciones J&S" 
              className="h-14 sm:h-18 w-auto object-contain transition-transform group-hover:scale-105 duration-300" 
            />
          </a>

          {/* Quick Header actions optimized for tactile use */}
          <div className="flex items-center space-x-3">
            <a 
              href={`tel:${CONTACT_PHONE}`}
              id="header-call-btn"
              className="inline-flex items-center space-x-2 px-3.5 py-2 rounded-full bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-xs sm:text-sm transition-all active:scale-95 border border-blue-200/60 shadow-xs"
            >
              <Phone className="w-3.5 h-3.5 fill-blue-700 text-blue-700" />
              <span>Llamar Directo</span>
            </a>
          </div>
        </div>
      </header>

      {/* HERO SECTION - HUMAN-CENTRIC & AMICABLE */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative pt-8 pb-10 md:pt-12 md:pb-14 px-4" 
        id="hero-section"
      >
        <div className="max-w-4xl mx-auto text-center">
          
          {/* Trust Friendly Badge */}
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-bold mb-6 tracking-wide shadow-sm shadow-blue-100">
            <Waves className="w-3.5 h-3.5 animate-bounce text-blue-550" />
            <span>Oriundos de Quillón (Región del Ñuble) • Disponibilidad Inmediata en Todo Chile</span>
          </div>

          {/* Human Direct Title */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-blue-950 tracking-tight leading-tight mb-6">
            Asegure agua limpia y constante para su <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-sky-500">parcela o hogar</span>
          </h1>

          {/* Subtitle mentioning Don Freddy González */}
          <p className="text-base sm:text-lg md:text-xl text-slate-600 mb-10 max-w-3xl mx-auto leading-relaxed">
            Don Freddy González Núñez y su equipo garantizan el abastecimiento de agua que su terreno necesita. Aunque somos de <strong>Quillón, Región del Ñuble</strong>, tenemos disponibilidad inmediata para realizar trabajos en <strong>todo Chile</strong>, allí donde nos llamen.
          </p>

          {/* Large Thumb-friendly CTA Buttons with ripple / wave effect */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
            {/* WhatsApp CTA (Emerald Green reserved exclusively) */}
            <a 
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              id="hero-whatsapp-main"
              className="w-full inline-flex items-center justify-center space-x-3 bg-emerald-600 hover:bg-emerald-500 text-white font-black text-base sm:text-lg px-8 py-4.5 rounded-2xl shadow-xl shadow-emerald-600/15 hover:shadow-emerald-500/20 active:scale-95 transition-all relative overflow-hidden group animate-none"
            >
              <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <svg className="w-6 h-6 fill-current shrink-0 animate-pulse" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.503-5.727-1.46L0 24zm6.59-4.846c1.6.95 3.1 1.45 4.8 1.45 5.516 0 10.002-4.483 10.005-9.998.003-2.673-1.03-5.183-2.909-7.065C16.658 1.66 14.15 .62 11.5 1.62c-5.52 0-10.01 4.48-10.01 9.993-.001 1.76.46 3.47 1.35 4.98L1.87 21.13l4.78-1.25c1.47.8 3.07 1.22 4.7 1.22zM17.5 14.4c-.3-.15-1.7-.85-2.0-.95-.3-.1-.5-.15-.7.15-.2.3-.75.95-.9.1-.15.2-.45.05-.15-.15-1.9-1.15-2.1-1.3-2.9-1.4-.3.15-.6.3-.7.45-.15.15-.3.1-.45-.05-.15-.15-1.75-.95-1.05-1.6-.3-.6-.05-1 .25-1.15.2-.1.45-.15.6-.25.15-.1.2-.2.1-.35-.1-.15-.7-1.7-1-2.4-.25-.6-.55-.5-.7-.5h-.7c-.25 0-.6.1-.9.45-.3.35-1.15 1.1-1.15 2.7s1.2 3.1 1.35 3.3c.15.2 2.35 3.6 5.7 5 .8.35 1.4.55 1.9.7.8.25 1.5.2 2.1.1.65-.1 2-.8 2.3-1.6.3-.8.3-1.45.2-1.6-.1-.15-.4-.25-.7-.4z" />
              </svg>
              <span>Cotizar por WhatsApp</span>
            </a>

            {/* Quick Call Direct with water aesthetic */}
            <a 
              href={`tel:${CONTACT_PHONE}`}
              id="hero-call-main"
              className="w-full inline-flex items-center justify-center space-x-2 bg-white hover:bg-sky-50 text-blue-900 font-bold text-base px-6 py-4 rounded-2xl active:scale-95 transition-all border border-blue-200/60 shadow-lg shadow-sky-100/80"
            >
              <Phone className="w-5 h-5 text-blue-600 fill-blue-600/10 shrink-0" />
              <span>Llamar Directly</span>
            </a>
          </div>

          {/* Quick reassurance credentials */}
          <div className="mt-12 pt-8 border-t border-slate-200/50 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-4xl mx-auto text-slate-655 text-sm">
            <div className="flex items-center justify-center space-x-1.5">
              <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
              <span className="font-bold text-blue-900">Evaluación al Instante</span>
            </div>
            <div className="flex items-center justify-center space-x-1.5">
              <CheckCircle2 className="w-4 h-4 text-sky-500 shrink-0" />
              <span className="font-medium">Maquinaria Propia</span>
            </div>
            <div className="flex items-center justify-center space-x-1.5">
              <CheckCircle2 className="w-4 h-4 text-sky-500 shrink-0" />
              <span className="font-medium">Presupuesto Cerrado</span>
            </div>
            <div className="flex items-center justify-center space-x-1.5">
              <CheckCircle2 className="w-4 h-4 text-sky-500 shrink-0" />
              <span className="font-medium">Asesoramiento Total</span>
            </div>
          </div>

        </div>
      </motion.section>

      {/* SECCIÓN QUIÉNES SOMOS Y NUESTRA CAPACIDAD REAL */}
      <motion.section 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="py-12 sm:py-16 px-4 bg-gradient-to-b from-transparent via-blue-100/20 to-transparent" 
        id="experience-section"
      >
        <div className="max-w-7xl mx-auto">
          {/* Encabezado del Bloque */}
          <div className="text-center mb-12 sm:mb-16 max-w-3xl mx-auto">
            <span className="text-xs font-bold font-mono tracking-widest text-blue-600 bg-blue-50/80 px-3.5 py-1.5 rounded-full border border-blue-100/50 uppercase inline-block">
              CONFIANZA Y EXPERIENCIA GENERACIONAL
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-blue-950 tracking-tight mt-6 mb-4">
              Más de 20 años asegurando agua en todo Chile
            </h2>
            <p className="text-slate-655 text-base sm:text-lg leading-relaxed">
              Liderados por <strong>Don Freddy González Núñez</strong> desde <strong>Quillón</strong>, somos un equipo familiar dedicado a la captación de agua subterránea. No dependemos de terceros: contamos con la experiencia, el conocimiento del terreno y la maquinaria pesada propia necesaria para garantizar el éxito de su pozo.
            </p>
          </div>

          {/* Grilla de Capacidad Real (Estilo Bento Grid Luminoso) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 hover:*:scale-[1.01] transition-transform duration-300">
            
            {/* Tarjeta 1 - Camión Perforador */}
            <div className="bg-white rounded-3xl overflow-hidden border-2 border-blue-300 shadow-md shadow-blue-200/70 hover:shadow-lg hover:shadow-blue-300/60 hover:border-blue-400 transition-all duration-300 flex flex-col justify-between h-full group">
              <div>
                <div className="w-full h-48 bg-gradient-to-br from-blue-600 to-blue-900 rounded-t-xl flex items-center justify-center mb-4">
                  <Truck className="text-white/80 w-12 h-12" />
                </div>
                <div className="p-5 sm:p-6">
                  <h3 className="text-xl font-bold text-blue-950 mb-2">
                    Camión Perforador (Equipo Pesado)
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    Equipado con torre de perforación de gran torque para romper roca firme y maicillo compacto sin problemas.
                  </p>
                </div>
              </div>
              <div className="p-5 sm:p-6 pt-0">
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                  <span>Diámetros de 5" a 12"</span>
                  <span className="text-emerald-600 font-bold">Capacidad Propia</span>
                </div>
              </div>
            </div>

            {/* Tarjeta 2 - Camión Grúa */}
            <div className="bg-white rounded-3xl overflow-hidden border-2 border-blue-300 shadow-md shadow-blue-200/70 hover:shadow-lg hover:shadow-blue-300/60 hover:border-blue-400 transition-all duration-300 flex flex-col justify-between h-full group">
              <div>
                <img 
                  src={fotoGrua} 
                  alt="Camión Grúa de Plataforma Deslizante" 
                  className="w-full h-48 object-cover rounded-t-xl mb-4" 
                />
                <div className="p-5 sm:p-6">
                  <h3 className="text-xl font-bold text-blue-950 mb-2">
                    Camión Grúa de Plataforma Deslizante
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    Diseñado con un sistema donde la plataforma se desplaza hacia atrás e inclina para el carguío, traslado rápido y montaje seguro del compresor neumático de alta presión.
                  </p>
                </div>
              </div>
              <div className="p-5 sm:p-6 pt-0">
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-455 font-mono">
                  <span>Maniobras Complejas</span>
                  <span className="text-emerald-600 font-bold">100% Autónomo</span>
                </div>
              </div>
            </div>

            {/* Tarjeta 3 - Camión Aljibe */}
            <div className="bg-white rounded-3xl overflow-hidden border-2 border-blue-300 shadow-md shadow-blue-200/70 hover:shadow-lg hover:shadow-blue-300/60 hover:border-blue-400 transition-all duration-300 flex flex-col justify-between h-full group">
              <div>
                <img 
                  src={fotoAljibe} 
                  alt="Camión Aljibe de Abastecimiento" 
                  className="w-full h-48 object-cover rounded-t-xl mb-4" 
                />
                <div className="p-5 sm:p-6">
                  <h3 className="text-xl font-bold text-blue-950 mb-2">
                    Camión Aljibe (Abastecimiento Seguro)
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    Nuestra fuente móvil para garantizar todo el suministro de agua necesario durante las faenas de perforación y pruebas iniciales de bombeo.
                  </p>
                </div>
              </div>
              <div className="p-5 sm:p-6 pt-0">
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-455 font-mono">
                  <span>Abastecimiento Seguro</span>
                  <span className="text-emerald-600 font-bold">Sin Dependencias</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </motion.section>

      {/* BENTO GRID MODULE: SERVICES & MODERN MACHINERY CAPABILITY */}
      <motion.section 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="py-16 md:py-24 px-4 bg-transparent border-t border-blue-200/60" 
        id="services-section"
      >
        <div className="max-w-7xl mx-auto">
          
          {/* Main Module Heading */}
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-xs font-bold font-mono tracking-widest text-blue-600 uppercase mb-2">Servicios y Equipos</h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-blue-950 tracking-tight">Capacidad Real de Trabajo</h3>
            <p className="text-slate-655 text-sm sm:text-base max-w-lg mx-auto mt-2">
              Soluciones sencillas y definitivas enfocadas en su tranquilidad, respaldadas con flota de maquinaria industrial propia.
            </p>
          </div>

          {/* Elegant Bento Grid of Cards */}
          <motion.div 
            variants={bentoContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
          >
            
            {/* SERVICE CARD 1: Construcción de Pozos */}
            <motion.div 
              variants={bentoCardVariants}
              className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-blue-300 shadow-md shadow-blue-200/70 hover:shadow-lg hover:shadow-blue-300/60 hover:border-blue-400 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50/80 flex items-center justify-center text-blue-600 border border-blue-100/50">
                    <Waves className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] sm:text-xs font-bold text-blue-700 bg-blue-50/80 py-1 px-3 rounded-full border border-blue-100/45">Principal</span>
                </div>
                
                <h4 className="text-xl sm:text-2xl font-extrabold text-blue-950 mb-2">{services[0].title}</h4>
                <p className="text-xs sm:text-sm font-semibold text-blue-600 mb-4">{services[0].benefit}</p>
                <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mb-6">
                  {services[0].desc}
                </p>

                <ul className="space-y-2 mb-6">
                  {services[0].highlights.map((h, i) => (
                    <li key={i} className="flex items-center space-x-2 text-xs text-slate-655">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="pt-4 border-t border-blue-100/40 flex items-center justify-between">
                <span className="text-[11px] font-mono text-slate-400">Obra Garantizada</span>
                <a 
                  href={whatsappUrl}
                  target="_blank"  
                  rel="noreferrer"
                  className="font-bold text-xs sm:text-sm text-blue-600 hover:text-blue-700 inline-flex items-center space-x-1"
                >
                  <span>Pedir Cotización</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>

            {/* SERVICE CARD 2: Limpieza y Profundización */}
            <motion.div 
              variants={bentoCardVariants}
              className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-blue-300 shadow-md shadow-blue-200/70 hover:shadow-lg hover:shadow-blue-300/60 hover:border-blue-400 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50/80 flex items-center justify-center text-blue-600 border border-blue-100/50">
                    <Droplets className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] sm:text-xs font-bold text-sky-700 bg-sky-50/80 py-1 px-3 rounded-full border border-sky-100/45">Mantención</span>
                </div>
                
                <h4 className="text-xl sm:text-2xl font-extrabold text-blue-950 mb-2">{services[1].title}</h4>
                <p className="text-xs sm:text-sm font-semibold text-blue-600 mb-4">{services[1].benefit}</p>
                <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mb-6">
                  {services[1].desc}
                </p>

                <ul className="space-y-2 mb-6">
                  {services[1].highlights.map((h, i) => (
                    <li key={i} className="flex items-center space-x-2 text-xs text-slate-655">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="pt-4 border-t border-blue-100/40 flex items-center justify-between">
                <span className="text-[11px] font-mono text-slate-400">Soplado e Inyección</span>
                <a 
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-bold text-xs sm:text-sm text-blue-600 hover:text-blue-700 inline-flex items-center space-x-1"
                >
                  <span>Pedir Cotización</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>

            {/* SERVICE CARD 3: Equipamiento de Bombeo */}
            <motion.div 
              variants={bentoCardVariants}
              className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-blue-300 shadow-md shadow-blue-200/70 hover:shadow-lg hover:shadow-blue-300/60 hover:border-blue-400 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50/80 flex items-center justify-center text-blue-600 border border-blue-100/50">
                    <Droplet className="w-6 h-6 animate-pulse" />
                  </div>
                  <span className="text-[10px] sm:text-xs font-bold text-blue-700 bg-blue-50/80 py-1 px-3 rounded-full border border-blue-100/45">Sistemas</span>
                </div>
                
                <h4 className="text-xl sm:text-2xl font-extrabold text-blue-950 mb-2">{services[2].title}</h4>
                <p className="text-xs sm:text-sm font-semibold text-blue-600 mb-4">{services[2].benefit}</p>
                <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mb-6">
                  {services[2].desc}
                </p>

                <ul className="space-y-2 mb-6">
                  {services[2].highlights.map((h, i) => (
                    <li key={i} className="flex items-center space-x-2 text-xs text-slate-655">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="pt-4 border-t border-blue-100/40 flex items-center justify-between">
                <span className="text-[11px] font-mono text-slate-400">Bombas Sumergibles</span>
                <a 
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-bold text-xs sm:text-sm text-blue-600 hover:text-blue-700 inline-flex items-center space-x-1"
                >
                  <span>Pedir Cotización</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>

          </motion.div>

        </div>
      </motion.section>

      {/* DELIVERED REAL PROJECTS GALLERY SECTION (Bright Design) */}
      <motion.section 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="py-16 bg-transparent border-y border-blue-200/60 px-4" 
        id="gallery-section"
      >
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center mb-10">
            <h2 className="text-xs font-bold font-mono tracking-widest text-blue-600 uppercase mb-2">Resultados</h2>
            <h3 className="text-3xl font-extrabold text-blue-950 tracking-tight">Proyectos en Terreno</h3>
            <p className="text-slate-655 text-sm max-w-xl mx-auto mt-2">
              Galería de pozos construidos, equipamiento hidráulico instalado y mantenimiento en parcelas vecinas.
            </p>
          </div>

          {/* Filters Bar */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-8 max-w-lg mx-auto">
            {[
              { id: 'todos', label: 'Todos' },
              { id: 'perforaciones', label: 'Perforaciones' },
              { id: 'instalaciones', label: 'Instalaciones / Hidropack' },
              { id: 'limpiezas', label: 'Limpiezas / Soplados' }
            ].map((btn) => (
              <button
                key={btn.id}
                onClick={() => setGalleryFilter(btn.id)}
                className={`px-3.5 py-1.5 text-xs font-bold rounded-full transition-all cursor-pointer ${
                  galleryFilter === btn.id
                    ? 'bg-blue-700 text-white shadow-md'
                    : 'bg-white text-slate-700 hover:bg-blue-50 hover:text-blue-900 border border-blue-200/80 shadow-xs'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>

          {/* Grid Layout of Projects */}
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  layout
                  key={project.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.25 }}
                  onClick={() => setSelectedProject(project)}
                  className="bg-white rounded-2xl overflow-hidden border-2 border-blue-300 shadow-md shadow-blue-200/70 hover:shadow-lg hover:shadow-blue-300/60 hover:border-blue-500 transition-all cursor-pointer group"
                >
                  <div className="aspect-video w-full bg-slate-100 relative overflow-hidden">
                    <img 
                      src={project.img} 
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-xs text-[9px] font-bold uppercase tracking-wider text-blue-800 py-0.5 px-2 rounded border border-blue-100">
                      {project.category}
                    </div>
                  </div>
                  <div className="p-4">
                    <h4 className="font-extrabold text-blue-950 text-sm sm:text-base leading-tight mb-1 group-hover:text-blue-600 transition-colors">
                      {project.title}
                    </h4>
                    <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed mb-3">
                      {project.desc}
                    </p>
                    <span className="text-[10px] font-mono text-slate-400 block pt-2 border-t border-slate-100">
                      {project.specs}
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

        </div>
      </motion.section>

      {/* SYSTEM LIGHTBOX MODAL */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 10 }}
              className="bg-white rounded-2xl overflow-hidden max-w-xl w-full border border-sky-100 shadow-2xl relative"
            >
              {/* Close Icon btn */}
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-3 right-3 z-10 bg-white hover:bg-slate-105 text-slate-800 rounded-full p-2 border border-slate-200 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="aspect-video w-full bg-slate-100 relative">
                <img 
                  src={selectedProject.img} 
                  alt={selectedProject.title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="p-6">
                <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest font-mono">
                  {selectedProject.category}
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 mt-1 mb-2">
                  {selectedProject.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                  {selectedProject.desc}
                </p>
                <div className="bg-sky-50/50 p-3.5 rounded-xl flex items-center justify-between text-xs font-mono text-slate-500 border border-sky-100/40">
                  <span>{selectedProject.specs}</span>
                  <a 
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="font-bold text-xs text-blue-700 underline"
                  >
                    Cotizar
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* REAL TESTIMONIALS SECTION (Bright Concept) */}
      <motion.section 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="py-16 bg-transparent border-b border-blue-200/60 px-4" 
        id="testimonials"
      >
        <div className="max-w-4xl mx-auto">
          
          <div className="text-center mb-10">
            <h2 className="text-xs font-bold font-mono tracking-widest text-blue-600 uppercase mb-2">Testimonios</h2>
            <h3 className="text-2xl sm:text-3xl font-black text-blue-950 tracking-tight">Opiniones de Nuestros Clientes</h3>
            <p className="text-slate-600 text-xs sm:text-sm">Abasteciendo parcelas de manera transparente y seria.</p>
          </div>

          <div className="relative bg-white rounded-3xl p-6 sm:p-8 border-2 border-blue-300 shadow-md shadow-blue-200/70">
            <div className="flex items-center space-x-1.5 mb-4">
              {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
              ))}
            </div>

            <p className="text-sm sm:text-base text-slate-700 italic leading-relaxed mb-6">
              "{testimonials[activeTestimonial].text}"
            </p>

            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <div className="flex items-center space-x-3">
                <img 
                  src={testimonials[activeTestimonial].avatar} 
                  alt={testimonials[activeTestimonial].name}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-full object-cover border-2 border-slate-200"
                />
                <div>
                  <h5 className="font-bold text-blue-950 text-xs sm:text-sm">
                    {testimonials[activeTestimonial].name}
                  </h5>
                  <span className="text-[10px] sm:text-xs text-slate-500">
                    {testimonials[activeTestimonial].role} • <strong className="text-blue-600">{testimonials[activeTestimonial].location}</strong>
                  </span>
                </div>
              </div>

              {/* Slide controls */}
              <div className="flex items-center space-x-1">
                <button 
                  onClick={() => setActiveTestimonial(prev => prev === 0 ? testimonials.length - 1 : prev - 1)}
                  className="p-1.5 rounded-full hover:bg-slate-100 text-slate-500 transition-colors focus:outline-hidden cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-[10px] font-mono text-slate-400">
                  {activeTestimonial + 1}/{testimonials.length}
                </span>
                <button 
                  onClick={() => setActiveTestimonial(prev => prev === testimonials.length - 1 ? 0 : prev + 1)}
                  className="p-1.5 rounded-full hover:bg-slate-100 text-slate-500 transition-colors focus:outline-hidden cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* COOPERATIVE ACCORDION FAQ */}
      <motion.section 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="py-16 bg-transparent px-4" 
        id="faq-section"
      >
        <div className="max-w-3xl mx-auto">
          
          <div className="text-center mb-10">
            <h2 className="text-xs font-bold font-mono tracking-widest text-blue-600 uppercase mb-2">Respuestas rápidas</h2>
            <h3 className="text-2xl sm:text-3xl font-black text-blue-950 tracking-tight">Preguntas Frecuentes</h3>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpened = openFaq === idx;
              return (
                <div 
                  key={idx} 
                  className="border-2 border-blue-300 rounded-2xl overflow-hidden bg-white shadow-md shadow-blue-200/70"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full py-4.5 px-5 flex items-center justify-between text-left font-bold text-xs sm:text-sm text-blue-950 hover:bg-blue-50/40 transition-colors cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <HelpCircle className={`w-4 h-4 shrink-0 transition-transform text-blue-600 ${isOpened ? 'rotate-45' : ''}`} />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpened && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div className="p-5 pt-0 text-xs sm:text-sm text-slate-655 leading-relaxed border-t border-blue-100">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </motion.section>

      {/* CONTACT CTA BANNER (Absolute Simplification) */}
      <motion.section 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="py-16 bg-gradient-to-b from-blue-100/40 to-sky-200/40 border-t border-blue-200 px-4 text-center relative" 
        id="contact-banner-section"
      >
        <div className="max-w-4xl mx-auto">
          
          <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center mx-auto mb-6 border border-blue-200">
            <Droplet className="w-6 h-6 text-blue-600 animate-bounce" />
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 tracking-tight mb-4 select-none">
            ¿Listo para asegurar su provisión de agua?
          </h2>
          
          <p className="text-slate-700 text-sm sm:text-base max-w-xl mx-auto mb-10 leading-relaxed">
            Hable directamente con Don Freddy González Núñez para coordinar una revisión en su terreno sin costo.
          </p>

          {/* THREE PARALLEL GIGANTIC EASY-TO-CLICK BUTTONS */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-center gap-4 max-w-4xl mx-auto">
            {/* Direct Telephone calling with standard protocol link */}
            <a 
              href={`tel:${CONTACT_PHONE}`}
              id="cta-direct-call"
              className="flex-1 inline-flex items-center justify-center space-x-3 bg-slate-900 hover:bg-slate-800 text-white font-bold text-base px-6 py-4.5 rounded-2xl active:scale-95 transition-all outline-hidden cursor-pointer"
            >
              <Phone className="w-5 h-5 text-sky-400 fill-sky-400/20" />
              <div className="text-left font-sans">
                <span className="block text-[9px] text-slate-400 uppercase font-mono tracking-widest leading-none">LLAMAR AL TELÉFONO</span>
                <span className="block text-sm font-extrabold text-sky-300 mt-0.5">{CONTACT_PHONE_DISPLAY}</span>
              </div>
            </a>

            {/* Direct WhatsApp trigger using user preferred copy text */}
            <a 
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              id="cta-whatsapp-chat"
              className="flex-1 inline-flex items-center justify-center space-x-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-base px-6 py-4.5 rounded-2xl active:scale-95 transition-all outline-hidden cursor-pointer"
            >
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.503-5.727-1.46L0 24zm6.59-4.846c1.6.95 3.1 1.45 4.8 1.45 5.516 0 10.002-4.483 10.005-9.998.003-2.673-1.03-5.183-2.909-7.065C16.658 1.66 14.15 .62 11.5 1.62c-5.52 0-10.01 4.48-10.01 9.993-.001 1.76.46 3.47 1.35 4.98L1.87 21.13l4.78-1.25c1.47.8 3.07 1.22 4.7 1.22zM17.5 14.4c-.3-.15-1.7-.85-2.0-.95-.3-.1-.5-.15-.7.15-.2.3-.75.95-.9.1-.15.2-.45.05-.15-.15-1.9-1.15-2.1-1.3-2.9-1.4-.3.15-.6.3-.7.45-.15.15-.3.1-.45-.05-.15-.15-1.75-.95-1.05-1.6-.3-.6-.05-1 .25-1.15.2-.1.45-.15.6-.25.15-.1.2-.2.1-.35-.1-.15-.7-1.7-1-2.4-.25-.6-.55-.5-.7-.5h-.7c-.25 0-.6.1-.9.45-.3.35-1.15 1.1-1.15 2.7s1.2 3.1 1.35 3.3c.15.2 2.35 3.6 5.7 5 .8.35 1.4.55 1.9.7.8.25 1.5.2 2.1.1.65-.1 2-.8 2.3-1.6.3-.8.3-1.45.2-1.6-.1-.15-.4-.25-.7-.4z" />
              </svg>
              <div className="text-left font-sans">
                <span className="block text-[9px] text-emerald-200 uppercase font-mono tracking-widest leading-none">ESCRIBIR AL WHATSAPP</span>
                <span className="block text-sm font-extrabold text-white mt-0.5">Iniciar Cotización</span>
              </div>
            </a>

            {/* Direct Instagram feed link with standard descriptive metadata icon */}
            <a 
              href="https://www.instagram.com/perforacionesjs?igsh=d3IwYXY5dTBwdHVj"
              target="_blank"
              rel="noopener noreferrer"
              id="cta-instagram-feed"
              className="flex-1 inline-flex items-center justify-center space-x-3 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 hover:opacity-95 text-white font-bold text-base px-6 py-4.5 rounded-2xl active:scale-95 transition-all outline-hidden cursor-pointer shadow-md"
            >
              <Compass className="w-5 h-5 text-white" />
              <div className="text-left font-sans">
                <span className="block text-[9px] text-pink-100 uppercase font-mono tracking-widest leading-none">VER NUESTROS TRABAJOS</span>
                <span className="block text-sm font-extrabold text-white mt-0.5">Instagram Oficial</span>
              </div>
            </a>
          </div>

        </div>
      </motion.section>

      {/* FOOTER */}
      <footer className="bg-slate-900 text-slate-450 text-xs py-12 px-4 border-t border-slate-800" id="footer-section">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Footer Brand Logo Block */}
          <a 
            href="#navbar-section"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            id="brand-logo-footer"
            className="flex items-center group cursor-pointer"
          >
            <img 
              src={logoJS} 
              alt="Logo Perforaciones J&S" 
              className="h-12 sm:h-14 w-auto object-contain transition-transform group-hover:scale-105 duration-300" 
            />
          </a>
          
          <div className="text-center md:text-right space-y-1 text-slate-400">
            <p className="text-sm font-semibold text-white">Servicios de pozos profundos garantizados</p>
            <p>Teléfono Directo: {CONTACT_PHONE_DISPLAY}</p>
            <p>Originarios de Quillón, Región del Ñuble • Cobertura en todo Chile</p>
          </div>
        </div>

        <div className="max-w-6xl mx-auto mt-8 pt-8 border-t border-slate-800/80 text-center text-slate-500 text-[10px] flex flex-col sm:flex-row justify-between gap-4 font-mono">
          <span>© {new Date().getFullYear()} Perforaciones J&S Inc. Todos los derechos reservados.</span>
          <span>Pozos industriales y residenciales definitivos en zonas agrícolas de Chile</span>
        </div>
      </footer>

      {/* FLOATING WHATSAPP BUTTON UTILITY IN MOBILE SCROLL */}
      <div className="fixed bottom-6 right-6 z-50">
        <a 
          href={whatsappUrl}
          target="_blank" 
          rel="noreferrer"
          className="relative block w-14 h-14 bg-emerald-600 rounded-full flex items-center justify-center text-white shadow-2xl hover:bg-emerald-500 transition-all hover:scale-110 active:scale-95 group font-bold"
          id="whatsapp-floating-trigger"
        >
          {/* Subtle concentric ripple anim ring elements */}
          <span className="absolute inset-0 rounded-full bg-emerald-500/30 animate-ping -z-10" />
          <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24">
            <path d="M12.003 21c-1.74 0-3.41-.45-4.89-1.24l-3.8 1 1-3.67C3.47 15.62 3 13.87 3 12.003 3 7.03 7.027 3 12.003 3c4.97 0 9 4.03 9 9.003 0 4.97-4.03 9-9 9zm.05-16.14c-3.95 0-7.16 3.21-7.16 7.16 0 1.54.49 2.97 1.33 4.14l-.57 2.11 2.17-.56c1.12.76 2.47 1.19 3.91 1.19 3.95 0 7.16-3.21 7.16-7.16 0-3.95-3.21-7.16-7.16-7.16zm3.52 9.53c-.16-.08-1-.49-1.15-.55-.16-.06-.27-.08-.38.1-.11.18-.45.55-.55.66-.1.1-.21.12-.38.03-.16-.08-.7-.26-1.34-.83-.5-.44-.83-.99-.93-1.15-.1-.17-.01-.26.07-.34.08-.08.17-.2.26-.3.08-.1.12-.17.18-.3.06-.11.03-.22-.01-.3-.04-.08-.38-.91-.52-1.25-.14-.33-.28-.29-.38-.29h-.33c-.11 0-.3.04-.45.21-.15.17-.58.57-.58 1.39 0 .82.6 1.62.68 1.73.08.11 1.19 1.82 2.89 2.56.4.18.72.28.97.36.41.13.78.11 1.07.07.32-.05 1-.41 1.15-.81.14-.39.14-.73.1-.81-.04-.08-.15-.13-.31-.21z" />
          </svg>
        </a>
      </div>

    </div>
  );
}