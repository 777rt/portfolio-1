import proyecto1 from '../assets/images/proyecto-1.png';
import proyecto2 from '../assets/images/proyecto-2.png';
import proyecto3 from '../assets/images/proyecto-3.png';
import proyecto4 from '../assets/images/proyecto-4.png';
import proyecto5 from '../assets/images/proyecto-5.png';
import proyecto6 from '../assets/images/proyecto-6.png';
import proyecto7 from '../assets/images/proyecto-7.png';
import proyecto8 from '../assets/images/proyecto-8.png';
import proyecto9 from '../assets/images/proyecto-9.png';
import proyecto10 from '../assets/images/proyecto-10.png';
import proyecto11 from '../assets/images/proyecto-11.png';
import proyecto12 from '../assets/images/proyecto-12.png';

export const projects = [
  {
    id: 1,
    title: "Sistema de cotización empresarial",
    description: "Una aplicación robusta con múltiples vistas y funcionalidades. Haz clic para ver el estudio de caso detallado.",
    image: proyecto1,
    tags: ["Angular", "TypeScript", "Fullstack", "MySQL"],
    github: "https://github.com/777rt/cotizaciones-gruas",
    caseStudy: [
      {
        title: "Gestión de Usuarios",
        description: "Interfaz administrativa con métricas de adopción, distribución de roles y una tabla detallada de usuarios.",
        image: proyecto2
      },
      {
        title: "Directorio de Clientes",
        description: "Panel de base de datos de clientes con gráficos de crecimiento y lista de empresas.",
        image: proyecto3
      },
      {
        title: "Módulo de Cotizaciones",
        description: "Tabla interactiva para la gestión de presupuestos con estados, filtros y códigos de seguimiento.",
        image: proyecto4
      },
      {
        title: "Historial de Actividad",
        description: "Registro cronológico de acciones del sistema y logs para auditoría y seguridad.",
        image: proyecto5
      },
      {
        title: "Dashboard Comercial",
        description: "Panel ejecutivo enfocado en el embudo de ventas, cotizaciones del mes y ticket promedio.",
        image: proyecto6
      },
      {
        title: "Análisis Financiero e Inventario",
        description: "Métricas de rentabilidad, márgenes y estado operativo de la flota de equipos.",
        image: proyecto7
      },
      {
        title: "Pipeline de Oportunidades",
        description: "Visualización gráfica en forma de embudo del proceso de ventas y distribución de tratos.",
        image: proyecto8
      },
      {
        title: "Vista Kanban de Cotizaciones",
        description: "Tablero visual de tarjetas para mover presupuestos entre diferentes estados (Borrador, Enviado, etc.).",
        image: proyecto9
      },
      {
        title: "Gestión de Equipos",
        description: "Directorio visual de maquinaria y vehículos con detalles técnicos y disponibilidad de inventario.",
        image: proyecto10
      },
      {
        title: "Seguimiento Logístico",
        description: "Mapa interactivo para la geolocalización de servicios y visibilidad en tiempo real de la última milla.",
        image: proyecto11
      },
      {
        title: "Asistente Inteligente",
        description: "Interfaz de chat con inteligencia artificial diseñada para dar soporte y responder consultas dentro de la app.",
        image: proyecto12
      }
    ]
  }
];
