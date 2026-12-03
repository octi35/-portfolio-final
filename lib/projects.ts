import type { Localized, Translatable } from "@/lib/i18n";

export interface ProjectLink {
  label: Localized;
  href: string;
}

export interface Project {
  id: number;
  title: Localized;
  /** Línea corta bajo el nombre en la tarjeta: tipo de producto · stack. */
  subtitle: Localized;
  /** Rubro o tipo de producto, se muestra como etiqueta sobre la imagen. */
  category: Localized;
  description: Localized;
  /** Aclaración destacada en el detalle (por ejemplo, cómo probar la demo). */
  note?: Localized;
  status: "Deployed" | "In development";
  tech: Translatable;
  image: string;
  demoUrl: string;
  /** Texto del botón principal cuando no alcanza con "Ingresar al proyecto". */
  demoLabel?: Localized;
  /** Enlaces extra: App Store, repositorio, etc. */
  links?: ProjectLink[];
  repoUrl: string;
}

export const projects: Project[] = [
  {
    id: 2,
    title: {
      es: "Opero – Sistema de Gestión para PyMEs",
      en: "Opero – Management System for SMBs",
    },
    subtitle: {
      es: "CRM / ERP · React, .NET & SQL Server",
      en: "CRM / ERP · React, .NET & SQL Server",
    },
    category: { es: "SaaS B2B", en: "B2B SaaS" },
    description: {
      es: "Sistema CRM/ERP completo diseñado para pequeñas y medianas empresas que necesitan profesionalizar su operación. Integra módulos de ventas, gestión de clientes, control de inventario, facturación y finanzas en una sola plataforma. Suma integraciones de automatización con IA para tareas repetitivas, seguimiento de oportunidades comerciales y reportes en tiempo real, ayudando a las PyMEs a tomar decisiones basadas en datos y reducir el trabajo manual.",
      en: "Complete CRM/ERP system designed for small and medium-sized businesses that need to professionalize their operations. It brings sales, customer management, inventory control, invoicing and finance modules together in a single platform. It adds AI-powered automation for repetitive tasks, sales opportunity tracking and real-time reporting, helping SMBs make data-driven decisions and cut down on manual work.",
    },
    status: "Deployed",
    tech: "React, TypeScript, .NET, C#, SQL Server, n8n, Tailwind CSS, REST API",
    image: "/images/opero.jpg",
    demoUrl: "https://opero-henna.vercel.app/",
    repoUrl: "#",
  },
  {
    id: 11,
    title: {
      es: "Treino – App de Entrenamiento",
      en: "Treino – Training App",
    },
    subtitle: {
      es: "App móvil + web · iOS, Android & Apple Watch",
      en: "Mobile + web app · iOS, Android & Apple Watch",
    },
    category: { es: "App en App Store", en: "Live on the App Store" },
    description: {
      es: "Plataforma que conecta entrenadores personales con sus alumnos: la rutina que arma el entrenador, el entrenamiento que registra el alumno y el progreso que ven los dos, sin planillas ni PDFs sueltos. Los entrenadores arman rutinas por semanas con superseries y tipos de serie, las asignan a todos los alumnos que las necesiten, ven series, peso y fecha de cada sesión, y gestionan chat, turnos, planes y cobros con Mercado Pago desde la web o el teléfono. Quien entrena sigue su plan paso a paso, registra cada sesión, ve su evolución en cargas y medidas corporales y compite en rankings con la comunidad de su gimnasio. Publicada en App Store para iPhone y Apple Watch, con versión Android en prueba cerrada en Google Play.",
      en: "Platform that connects personal trainers with their clients: the routine the coach builds, the workout the client logs, and the progress both of them can see, with no spreadsheets or loose PDFs. Coaches build week-by-week routines with supersets and set types, assign them to every client who needs them, see sets, weight and date for each session, and manage chat, scheduling, plans and Mercado Pago payments from the web or their phone. Clients follow their plan step by step, log every session, track their progress in loads and body measurements, and compete in leaderboards with their gym community. Published on the App Store for iPhone and Apple Watch, with an Android version in closed testing on Google Play.",
    },
    status: "Deployed",
    tech: {
      es: "Next.js, App iOS & Android, Apple Watch, Mercado Pago, Chat, Agenda, Bilingüe ES/EN",
      en: "Next.js, iOS & Android app, Apple Watch, Mercado Pago, Chat, Scheduling, Bilingual ES/EN",
    },
    image: "/images/treino.jpg",
    demoUrl: "https://gettreino.com/es",
    demoLabel: { es: "Ver sitio web", en: "Visit website" },
    links: [
      {
        label: { es: "Descargar en App Store", en: "Download on the App Store" },
        href: "https://apps.apple.com/ar/app/treino-fitness/id6781307745",
      },
    ],
    repoUrl: "#",
  },
  {
    id: 13,
    title: {
      es: "Belgrano – Estadio 3D y Venta de Entradas",
      en: "Belgrano – 3D Stadium & Ticketing",
    },
    subtitle: {
      es: "Estadio 3D + ticketing · React Three Fiber & Mercado Pago",
      en: "3D stadium + ticketing · React Three Fiber & Mercado Pago",
    },
    category: { es: "Propuesta · Experiencia 3D", en: "Proposal · 3D experience" },
    description: {
      es: "Propuesta de sitio para el Club Atlético Belgrano que junta todo lo necesario para ir a la cancha alrededor del estadio: el Gigante de Alberdi recreado en 3D por código, con medidas calibradas con fotos de dron y OpenStreetMap, el barrio Alberdi alrededor, público, banderas, carteles LED animados, vistas TV / Tribuna / Cancha / Aérea y modos noche/día y lleno/vacío. El hincha toca una tribuna y ve precio, disponibilidad y si es ubicación libre o butaca numerada, mira la cancha desde su butaca en primera persona y compra entradas, abonos o la cuota social con Mercado Pago Checkout Pro y débito automático. El precio siempre lo calcula el servidor, las butacas se retienen mientras se paga, el webhook verifica la firma y cada entrada lleva un QR firmado con HMAC para el control de acceso. Suma noticias en vivo desde la web del club, fixture exportable a calendario, Mi cuenta con link mágico por email y 23 pruebas de UX automatizadas en PC y celular, con accesibilidad WCAG 2 A/AA.",
      en: "Website proposal for Club Atlético Belgrano that brings everything a fan needs for match day together around the stadium itself: the Gigante de Alberdi rebuilt in 3D from code, with measurements calibrated against drone photos and OpenStreetMap, the surrounding Alberdi neighborhood, crowd, flags, animated LED boards, TV / Stand / Pitch / Aerial views and night/day and full/empty modes. Fans tap a stand to see price, availability and whether it's general admission or a numbered seat, look at the pitch from their seat in first person, and buy match tickets, season passes or membership with Mercado Pago Checkout Pro and recurring billing. Prices are always computed on the server, seats are held during checkout, the webhook verifies its signature and every ticket carries an HMAC-signed QR code for gate access. It adds live news from the club's website, a fixture list exportable to calendars, a passwordless account area via magic link, and 23 automated UX tests on desktop and mobile, including WCAG 2 A/AA accessibility.",
    },
    note: {
      es: "Concepto de diseño no oficial, presentado al club. Los precios son los publicados por Belgrano y, sin credenciales de Mercado Pago, los pagos son simulados.",
      en: "Unofficial design concept, pitched to the club. Prices are the ones Belgrano publishes, and without Mercado Pago credentials, payments are simulated.",
    },
    status: "In development",
    tech: "React, TypeScript, Three.js, React Three Fiber, Vite, Tailwind CSS, Node.js, Mercado Pago, Zustand, Playwright, axe-core",
    image: "/images/belgrano.jpg",
    demoUrl: "https://github.com/octi35/belgrano-estadio-3d",
    demoLabel: { es: "Ver repositorio en GitHub", en: "View repository on GitHub" },
    repoUrl: "https://github.com/octi35/belgrano-estadio-3d",
  },
  {
    id: 3,
    title: {
      es: "Respondo – SaaS de Atención al Cliente con IA",
      en: "Respondo – AI Customer Service SaaS",
    },
    subtitle: {
      es: "SaaS de atención al cliente · IA & Supabase",
      en: "Customer service SaaS · AI & Supabase",
    },
    category: { es: "IA conversacional", en: "Conversational AI" },
    description: {
      es: "SaaS full-stack de atención al cliente y ventas potenciado por IA, pensado para pymes que venden por chat. Un agente conversacional con Gemini, fallback a OpenRouter y motor de reglas local atiende WhatsApp, Instagram Direct, Facebook Messenger y Email en una bandeja unificada, entendiendo texto, imágenes y notas de voz. Cada conversación alimenta un CRM integrado con scoring de intención de compra, etapas de embudo y handoff a un humano en cualquier momento. El sistema genera links de pago reales de Mercado Pago, sincroniza catálogo con TiendaNube, Shopify y WooCommerce, corre campañas de difusión y seguimientos automáticos para recuperar carritos abandonados, y expone métricas de conversión y facturación.",
      en: "Full-stack AI-powered customer service and sales SaaS, built for small businesses that sell over chat. A conversational agent running on Gemini, with an OpenRouter fallback and a local rules engine, handles WhatsApp, Instagram Direct, Facebook Messenger and Email from a unified inbox, understanding text, images and voice notes. Every conversation feeds a built-in CRM with purchase-intent scoring, funnel stages and handoff to a human at any time. The system generates real Mercado Pago payment links, syncs the catalog with TiendaNube, Shopify and WooCommerce, runs broadcast campaigns and automated follow-ups to recover abandoned carts, and surfaces conversion and revenue metrics.",
    },
    note: {
      es: "Está en producción atendiendo el WhatsApp de JoinMe. Escribile como si fueras un cliente y vas a hablar con el chatbot en vivo.",
      en: "It's live in production, answering JoinMe's WhatsApp. Message it as if you were a customer and you'll be chatting with the bot in real time (it replies in Spanish).",
    },
    status: "Deployed",
    tech: "React 19, TypeScript, Vite, Tailwind 4, Express, Supabase, PostgreSQL, Auth, RLS, Docker, Render, Railway",
    image: "/images/respondo.jpeg",
    demoUrl:
      "https://wa.me/5493513453579?text=%C2%A1Hola!%20Quiero%20consultar%20por%20una%20invitaci%C3%B3n%20digital.",
    demoLabel: { es: "Probar el chatbot en WhatsApp", en: "Try the chatbot on WhatsApp" },
    links: [
      {
        label: { es: "Ver repositorio", en: "View repository" },
        href: "https://github.com/octi35/Proyecto-chatbot-y-prospectador-con-ia",
      },
    ],
    repoUrl: "https://github.com/octi35/Proyecto-chatbot-y-prospectador-con-ia.git",
  },
  {
    id: 6,
    title: {
      es: "Blanca Patagonia – Sitio y Gestión Hotelera",
      en: "Blanca Patagonia – Hotel Website & PMS",
    },
    subtitle: {
      es: "Reservas y gestión hotelera · Next.js & Supabase",
      en: "Booking & hotel management · Next.js & Supabase",
    },
    category: { es: "Cliente real · Hotelería", en: "Real client · Hospitality" },
    description: {
      es: "Sistema integral de gestión hotelera full-stack desarrollado para una hostería boutique y cabañas de El Calafate. Reemplaza al software heredado WinPax y reduce la dependencia de Booking mediante un motor de reservas propio. La aplicación separa dos vistas: un panel interno por roles para administración, gerencia, recepción y housekeeping, y un portal público de reservas para huéspedes. Su núcleo es un motor de disponibilidad que hace imposible el overbooking, resuelto con una restricción de exclusión de PostgreSQL. Está construido con Next.js 16 y Supabase, con seguridad por Row Level Security en todas las tablas, cobertura de tests y documentación de arquitectura al estilo de una entrega profesional.",
      en: "Full-stack hotel management system built for a boutique inn and cabins in El Calafate. It replaces the legacy WinPax software and reduces dependence on Booking through an in-house booking engine. The app is split into two views: a role-based internal dashboard for administration, management, front desk and housekeeping, and a public booking portal for guests. Its core is an availability engine that makes overbooking impossible, enforced with a PostgreSQL exclusion constraint. It's built with Next.js 16 and Supabase, with Row Level Security on every table, test coverage and architecture documentation to the standard of a professional delivery.",
    },
    status: "Deployed",
    tech: "Next.js 16, Supabase, PostgreSQL, RLS, TypeScript, Tests, ADRs",
    image: "/images/blancapatagonia.jpg",
    demoUrl: "https://www.blancapatagonia.com/",
    demoLabel: { es: "Ver sitio web", en: "Visit website" },
    links: [
      {
        label: { es: "Ver repositorio", en: "View repository" },
        href: "https://github.com/octi35/BlancaPatgoniaHotelApp.git",
      },
    ],
    repoUrl: "https://github.com/octi35/BlancaPatgoniaHotelApp.git",
  },
  {
    id: 1,
    title: {
      es: "JoinMe – Invitaciones Digitales",
      en: "JoinMe – Digital Invitations",
    },
    subtitle: {
      es: "Plataforma de eventos · React & SQL",
      en: "Event platform · React & SQL",
    },
    category: { es: "Producto en producción", en: "Product in production" },
    description: {
      es: "Plataforma web integral para crear y gestionar invitaciones digitales y organizar eventos de principio a fin. Incluye un panel de administración completo, manejo de listas de invitados con confirmación de asistencia (RSVP) en tiempo real, generación de invitaciones personalizadas y automatización de notificaciones por email y mensajería. Pensada para que organizadores de eventos centralicen toda la gestión en un solo lugar, con métricas de respuesta y recordatorios automáticos.",
      en: "End-to-end web platform for creating and managing digital invitations and organizing events from start to finish. It includes a full admin panel, guest list management with real-time RSVP tracking, personalized invitation generation and automated email and messaging notifications. Built so event organizers can run everything from one place, with response metrics and automatic reminders.",
    },
    status: "Deployed",
    tech: {
      es: "React, TypeScript, Node.js, SQL, Tailwind CSS, Automatización, Email API",
      en: "React, TypeScript, Node.js, SQL, Tailwind CSS, Automation, Email API",
    },
    image: "/images/joinme.png",
    demoUrl: "https://www.joinmear.com/",
    repoUrl: "#",
  },
  {
    id: 12,
    title: {
      es: "Brooke Nunes – Sitio para Estilista",
      en: "Brooke Nunes – Hair Stylist Website",
    },
    subtitle: {
      es: "Sitio con reservas online · JavaScript & Playwright",
      en: "Website with online booking · JavaScript & Playwright",
    },
    category: { es: "Cliente real · EE.UU.", en: "Real client · USA" },
    description: {
      es: "Sitio web para Brooke Nunes, estilista en South Lake Tahoe (California), hecho para un cliente real de Estados Unidos. Incluye menú de servicios con precios, portfolio con galería y un flujo de reserva online que calcula turnos disponibles según horarios, duración de cada servicio, zonas horarias y cambios de horario de verano, y envía la solicitud a Brooke por mensaje o email con links para agendarla en Google Calendar o Apple Calendar (función serverless que genera el archivo .ics). Está escrito en JavaScript sin frameworks y respaldado por una suite de Playwright con tests unitarios, de integración, end-to-end en Chrome, Safari de iPhone y Chrome de Android, accesibilidad WCAG 2.1 AA con axe-core, rendimiento (LCP/CLS en celular), carga y seguridad (CSP, XSS y headers).",
      en: "Website for Brooke Nunes, a hairstylist in South Lake Tahoe, California, built for a real US client. It includes a service menu with pricing, a portfolio gallery and an online booking flow that computes available slots from opening hours, service duration, time zones and daylight saving changes, then sends the request to Brooke by text or email with links to add it to Google Calendar or Apple Calendar (a serverless function generates the .ics file). It's written in framework-free JavaScript and backed by a Playwright suite with unit, integration and end-to-end tests on desktop Chrome, iPhone Safari and Android Chrome, WCAG 2.1 AA accessibility checks with axe-core, performance (LCP/CLS on mobile), load and security tests (CSP, XSS and headers).",
    },
    status: "Deployed",
    tech: {
      es: "JavaScript, HTML, CSS, Vercel Serverless, Playwright, axe-core, WCAG 2.1 AA, SEO",
      en: "JavaScript, HTML, CSS, Vercel Serverless, Playwright, axe-core, WCAG 2.1 AA, SEO",
    },
    image: "/images/brooke.jpg",
    demoUrl: "https://brooke-nunes-hair.vercel.app/",
    demoLabel: { es: "Ver sitio web", en: "Visit website" },
    repoUrl: "#",
  },
  {
    id: 8,
    title: {
      es: "CV Analyzer – Análisis de CVs con IA",
      en: "CV Analyzer – AI-Powered Resume Screening",
    },
    subtitle: {
      es: "Análisis de CVs con IA · Llama 3.3",
      en: "AI resume screening · Llama 3.3",
    },
    category: { es: "IA aplicada", en: "Applied AI" },
    description: {
      es: "Herramienta impulsada por inteligencia artificial que ayuda a reclutadores y equipos de RR.HH. a analizar currículums de forma rápida y objetiva. Integra el modelo Llama 3.3 para leer y comprender el contenido de cada CV, extraer experiencia, habilidades y formación, evaluar el grado de coincidencia con un puesto y generar un resumen con puntos fuertes y áreas a revisar. Acelera el proceso de selección, reduce el sesgo en la primera filtración y permite comparar candidatos de manera consistente.",
      en: "AI-powered tool that helps recruiters and HR teams analyze resumes quickly and objectively. It integrates the Llama 3.3 model to read and understand each CV, extract experience, skills and education, assess how well the candidate matches a role and generate a summary with strengths and areas to review. It speeds up the hiring process, reduces bias in the first screening and makes it possible to compare candidates consistently.",
    },
    status: "Deployed",
    tech: {
      es: "React, TypeScript, Llama 3.3, IA, LLM, Node.js, REST API, Tailwind CSS",
      en: "React, TypeScript, Llama 3.3, AI, LLM, Node.js, REST API, Tailwind CSS",
    },
    image: "/images/cvanalizar.png",
    demoUrl: "https://analizador-cva.vercel.app/",
    repoUrl: "#",
  },
  {
    id: 4,
    title: {
      es: "StockPro – Gestión de Depósitos",
      en: "StockPro – Warehouse Management",
    },
    subtitle: {
      es: "Gestión de depósitos · React & Node.js",
      en: "Warehouse management · React & Node.js",
    },
    category: { es: "Sistema de gestión", en: "Management system" },
    description: {
      es: "Sistema de gestión de inventarios y depósitos (warehouse management) orientado a empresas que manejan grandes volúmenes de productos. Ofrece un dashboard con métricas clave, control de stock en tiempo real, alertas de productos críticos o por debajo del mínimo, registro de movimientos de entrada y salida, gestión de proveedores y un módulo de auditoría para trazabilidad completa. Diseñado para minimizar quiebres de stock y optimizar la logística del depósito.",
      en: "Inventory and warehouse management system aimed at companies that handle large product volumes. It offers a dashboard with key metrics, real-time stock control, alerts for critical or below-minimum products, inbound and outbound movement logs, supplier management and an audit module for full traceability. Designed to minimize stockouts and optimize warehouse logistics.",
    },
    status: "Deployed",
    tech: "React, TypeScript, Node.js, SQL, Tailwind CSS, Recharts, REST API",
    image: "/images/stockpro.png",
    demoUrl: "#",
    repoUrl: "#",
  },
  {
    id: 7,
    title: {
      es: "Sistema Contable – Automatización para Contadores",
      en: "Accounting System – Automation for Accountants",
    },
    subtitle: {
      es: "Sistema contable · Automatización & APIs",
      en: "Accounting system · Automation & APIs",
    },
    category: { es: "Automatización", en: "Automation" },
    description: {
      es: "Plataforma pensada para estudios contables que buscan automatizar las tareas repetitivas del día a día. Permite la carga automática de comprobantes, conciliaciones bancarias asistidas, generación de reportes contables e impositivos y flujos de trabajo integrados con APIs de organismos y bancos. Centraliza la información de múltiples clientes en un solo sistema, reduciendo errores manuales y liberando tiempo del equipo para tareas de mayor valor.",
      en: "Platform for accounting firms looking to automate their repetitive day-to-day tasks. It supports automatic upload of receipts and invoices, assisted bank reconciliation, accounting and tax report generation, and workflows integrated with government agency and bank APIs. It centralizes information from multiple clients in a single system, reducing manual errors and freeing up the team's time for higher-value work.",
    },
    status: "In development",
    tech: {
      es: "React, TypeScript, Node.js, SQL, n8n, REST API, Automatización",
      en: "React, TypeScript, Node.js, SQL, n8n, REST API, Automation",
    },
    image: "/images/sistemacontable.png",
    demoUrl: "https://estudiocontable-kappa.vercel.app/login",
    repoUrl: "#",
  },
  {
    id: 5,
    title: {
      es: "AURA Pro X – Landing 3D",
      en: "AURA Pro X – 3D Landing Page",
    },
    subtitle: {
      es: "Landing 3D · Three.js & React",
      en: "3D landing page · Three.js & React",
    },
    category: { es: "Experiencia 3D", en: "3D experience" },
    description: {
      es: "Página web 3D inmersiva para el lanzamiento de auriculares premium, donde el producto es el protagonista. Combina una escena 3D interactiva renderizada en tiempo real, animaciones de scroll storytelling que revelan características a medida que el usuario navega y un diseño minimalista de alto impacto visual. El objetivo es transmitir la calidad del producto mediante una experiencia cinematográfica y fluida en cualquier dispositivo.",
      en: "Immersive 3D website for the launch of premium headphones, where the product takes center stage. It combines an interactive 3D scene rendered in real time, scroll-driven storytelling animations that reveal features as the user navigates, and a high-impact minimalist design. The goal is to convey the product's quality through a smooth, cinematic experience on any device.",
    },
    status: "Deployed",
    tech: "Three.js, React, React Three Fiber, GSAP, WebGL, Framer Motion, Tailwind CSS",
    image: "/images/aura.png",
    demoUrl: "https://3dwebscroll.vercel.app",
    repoUrl: "#",
  },
];
