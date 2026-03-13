import { createContext, useContext, useState } from 'react';

const LanguageContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useLanguage = () => useContext(LanguageContext);

// eslint-disable-next-line react-refresh/only-export-components
export const translations = {
  en: {
    nav: {
      home: 'Home', about: 'About', skills: 'Skills',
      projects: 'Project', contact: 'Contact',
    },
    hero: {
      greeting: "Hi, I'm",
      name: 'Renato',
      description: "Turning spontaneous ideas into seamless digital experiences. I'm passionate about intuitive design and I adapt to any technical challenge to ensure navigation is always a breeze, never a puzzle.",
      cta_projects: 'See project',
      cta_contact: 'Contact me',
      roles: ['Fullstack Developer', 'Frontend Developer', 'Angular Developer'],
      notebook_greeting: "Hi! I'm",
    },
    about: {
      title: 'About Me',
      p1: "Hi! My name is Renato, and I'm passionate about bringing ideas to life, starting in code and culminating in a great user experience.",
      p2: "My programming journey began in my junior year of high school when I enrolled in a vocational program.",
      p3: "Seeing everything that could be achieved simply by thinking and writing code blew my mind. From that moment on, I knew I wanted to spend my time learning and creating.",
      stickman_text: "That's me! 😄",
    },
    skills: {
      title: 'My Skills',
      frontend: 'Frontend',
      backend: 'Backend',
      wake_text: 'These are my skills! 💻',
    },
    projects: {
      title: 'Project Showcase',
      view_code: 'Code',
      view_demo: 'Demo',
      stickman_hey: 'Hey!',
      stickman_sign: 'CHECK MY\nPROJECT',
      main_title: 'Enterprise Quoting System',
      main_desc: 'A robust application with multiple views and features. Click to view the detailed case study.',
      view_case_study: 'View Full Case Study',
      repo_btn: 'View Repository',
      case_study_title: 'Case Study: Project Exploration',
      zoom_img: 'Zoom Image',
      zoom: 'Zoom',
      cs: [
        { title: "User Management", desc: "Administrative interface with adoption metrics, role distribution, and a detailed user table." },
        { title: "Client Directory", desc: "Client database dashboard with growth charts and company list." },
        { title: "Quotes Module", desc: "Interactive table for budget management with statuses, filters, and tracking codes." },
        { title: "Activity History", desc: "Chronological log of system actions for auditing and security." },
        { title: "Commercial Dashboard", desc: "Executive panel focused on the sales funnel, monthly quotes, and average ticket size." },
        { title: "Financial Analysis & Inventory", desc: "Profitability metrics, margins, and operational status of the equipment fleet." },
        { title: "Opportunities Pipeline", desc: "Graphical funnel visualization of the sales process and deal distribution." },
        { title: "Quotes Kanban View", desc: "Visual card board to move budgets between different statuses (Draft, Sent, etc.)." },
        { title: "Equipment Management", desc: "Visual directory of machinery and vehicles with technical details and inventory availability." },
        { title: "Logistics Tracking", desc: "Interactive map for service geolocation and real-time last-mile visibility." },
        { title: "Smart Assistant", desc: "AI chatbot interface designed to provide support and answer queries within the app." }
      ]
    },
    contact: {
      title: 'Get In Touch',
      subtitle: "Let's talk about your project",
      email_label: 'Email me at',
      phone_label: 'Call me',
      location_label: 'Based in',
      location: 'Santiago, Chile',
      name_placeholder: 'Name',
      email_placeholder: 'Email',
      message_placeholder: 'Message',
      send: 'Send Message',
      sending: 'Sending…',
      success: "Message sent! I'll get back to you soon 🎉",
      error: 'Something went wrong. Please try again or email me directly.',
    },
    footer: {
      rights: 'All rights reserved.',
    },
  },
  es: {
    nav: {
      home: 'Inicio', about: 'Sobre mí', skills: 'Habilidades',
      projects: 'Proyecto', contact: 'Contacto',
    },
    hero: {
      greeting: 'Hola, soy',
      name: 'Renato',
      description: 'Convierto ideas espontáneas en experiencias digitales fluidas. Me apasiona el diseño intuitivo y me adapto a cualquier reto técnico para que la navegación sea siempre fácil, nunca un rompecabezas.',
      cta_projects: 'Ver proyecto',
      cta_contact: 'Contáctame',
      roles: ['Desarrollador Fullstack', 'Desarrollador Frontend', 'Desarrollador Angular'],
      notebook_greeting: '¡Hola! Me llamo',
    },
    about: {
      title: 'Sobre mí',
      p1: '¡Hola! Me llamo Renato y me apasiona dar vida a las ideas, empezando por el código y terminando en una gran experiencia de usuario.',
      p2: 'Mi camino en la programación comenzó en tercero medio cuando me inscribí en un curso técnico-profesional.',
      p3: 'Ver todo lo que se podía lograr simplemente pensando y escribiendo código me dejó sin palabras. Desde ese momento supe que quería dedicar mi tiempo a aprender y crear.',
      stickman_text: '¡Ese soy yo! 😄',
    },
    skills: {
      title: 'Mis habilidades',
      frontend: 'Frontend',
      backend: 'Backend',
      wake_text: '¡Estas son mis habilidades! 💻',
    },
    projects: {
      title: 'Mi Proyecto',
      view_code: 'Código',
      view_demo: 'Demo',
      stickman_hey: '¡Hey!',
      stickman_sign: 'MIRA MI\nPROYECTO',
      main_title: 'Sistema de cotización empresarial',
      main_desc: 'Una aplicación robusta con múltiples vistas y funcionalidades. Haz clic para ver el estudio de caso detallado.',
      view_case_study: 'Ver Case Study Completo',
      repo_btn: 'Ver Repositorio',
      case_study_title: 'Case Study: Exploración del Proyecto',
      zoom_img: 'Ampliar Imagen',
      zoom: 'Ampliar',
      cs: [
        { title: "Gestión de Usuarios", desc: "Interfaz administrativa con métricas de adopción, distribución de roles y una tabla detallada de usuarios." },
        { title: "Directorio de Clientes", desc: "Panel de base de datos de clientes con gráficos de crecimiento y lista de empresas." },
        { title: "Módulo de Cotizaciones", desc: "Tabla interactiva para la gestión de presupuestos con estados, filtros y códigos de seguimiento." },
        { title: "Historial de Actividad", desc: "Registro cronológico de acciones del sistema y logs para auditoría y seguridad." },
        { title: "Dashboard Comercial", desc: "Panel ejecutivo enfocado en el embudo de ventas, cotizaciones del mes y ticket promedio." },
        { title: "Análisis Financiero e Inventario", desc: "Métricas de rentabilidad, márgenes y estado operativo de la flota de equipos." },
        { title: "Pipeline de Oportunidades", desc: "Visualización gráfica en forma de embudo del proceso de ventas y distribución de tratos." },
        { title: "Vista Kanban de Cotizaciones", desc: "Tablero visual de tarjetas para mover presupuestos entre diferentes estados (Borrador, Enviado, etc.)." },
        { title: "Gestión de Equipos", desc: "Directorio visual de maquinaria y vehículos con detalles técnicos y disponibilidad de inventario." },
        { title: "Seguimiento Logístico", desc: "Mapa interactivo para la geolocalización de servicios y visibilidad en tiempo real de la última milla." },
        { title: "Asistente Inteligente", desc: "Interfaz de chat con inteligencia artificial diseñada para dar soporte y responder consultas dentro de la app." }
      ]
    },
    contact: {
      title: 'Contáctame',
      subtitle: 'Hablemos de tu proyecto',
      email_label: 'Escríbeme a',
      phone_label: 'Llámame',
      location_label: 'Ubicación',
      location: 'Santiago, Chile',
      name_placeholder: 'Nombre',
      email_placeholder: 'Correo',
      message_placeholder: 'Mensaje',
      send: 'Enviar mensaje',
      sending: 'Enviando…',
      success: '¡Mensaje enviado! Te responderé pronto 🎉',
      error: 'Algo salió mal. Inténtalo de nuevo o escríbeme directamente.',
    },
    footer: {
      rights: 'Todos los derechos reservados.',
    },
  },
};

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState('en');
  const t = translations[lang];
  const toggle = () => setLang(l => l === 'en' ? 'es' : 'en');

  return (
    <LanguageContext.Provider value={{ lang, t, toggle }}>
      {children}
    </LanguageContext.Provider>
  );
};
