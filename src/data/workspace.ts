import { projects } from './projects';
import { skills } from './skills';
import weatherDashboardEs from '../assets/images/projects/titanium-dashboard-es-full.webp';
import weatherDashboardEn from '../assets/images/projects/titanium-dashboard-en-full.webp';
import weatherDashboardCardEs from '../assets/images/projects/titanium-dashboard-es-960.webp';
import weatherDashboardCardEn from '../assets/images/projects/titanium-dashboard-en-960.webp';
import weatherDashboardSmallEs from '../assets/images/projects/titanium-dashboard-es-480.webp';
import weatherDashboardSmallEn from '../assets/images/projects/titanium-dashboard-en-480.webp';
import weatherDashboardSkeleton from '../assets/images/projects/titanium-dashboard-es-skeleton.webp';
import weatherForecast from '../assets/images/projects/titanium-forecast-full.webp';
import weatherForecastCard from '../assets/images/projects/titanium-forecast-960.webp';
import weatherForecastSmall from '../assets/images/projects/titanium-forecast-480.webp';
import weatherForecastSkeleton from '../assets/images/projects/titanium-forecast-skeleton.webp';
import weatherMetrics from '../assets/images/projects/titanium-metrics-full.webp';
import weatherMetricsCard from '../assets/images/projects/titanium-metrics-960.webp';
import weatherMetricsSmall from '../assets/images/projects/titanium-metrics-480.webp';
import weatherMetricsSkeleton from '../assets/images/projects/titanium-metrics-skeleton.webp';
import weatherMobile from '../assets/images/projects/titanium-mobile-full.webp';
import weatherMobileCard from '../assets/images/projects/titanium-mobile-960.webp';
import weatherMobileSmall from '../assets/images/projects/titanium-mobile-480.webp';
import weatherMobileSkeleton from '../assets/images/projects/titanium-mobile-skeleton.webp';
import restaurantSmall from '../assets/images/projects/restaurant-640.webp';
import cineverseCover from '../assets/images/projects/cineverse-inicio.webp';
import cineverseSmall from '../assets/images/projects/cineverse-inicio-640.webp';
import cineverseBillboard from '../assets/images/projects/cineverse-cartelera.webp';
import cineverseMovie from '../assets/images/projects/cineverse-ficha.webp';
import cineverseSeats from '../assets/images/projects/cineverse-butacas.webp';
import cineverseCart from '../assets/images/projects/cineverse-carrito.webp';
import cineverseAdmin from '../assets/images/projects/cineverse-admin.webp';
import cineverseMobile from '../assets/images/projects/cineverse-movil.webp';
import cineverseMobileCard from '../assets/images/projects/cineverse-movil-card.webp';
import reminderAgenda from '../assets/images/projects/reminder-agenda.webp';
import reminderAgendaSmall from '../assets/images/projects/reminder-agenda-640.webp';
import reminderAgendaPlaceholder from '../assets/images/projects/reminder-agenda-preview.webp';
import reminderMonth from '../assets/images/projects/reminder-calendario-mensual.webp';
import reminderMonthPlaceholder from '../assets/images/projects/reminder-calendario-mensual-preview.webp';
import reminderWeek from '../assets/images/projects/reminder-calendario-semanal.webp';
import reminderWeekPlaceholder from '../assets/images/projects/reminder-calendario-semanal-preview.webp';
import reminderFocus from '../assets/images/projects/reminder-enfoque.webp';
import reminderFocusPlaceholder from '../assets/images/projects/reminder-enfoque-preview.webp';
import reminderStats from '../assets/images/projects/reminder-estadisticas.webp';
import reminderStatsPlaceholder from '../assets/images/projects/reminder-estadisticas-preview.webp';
import reminderTask from '../assets/images/projects/reminder-nueva-tarea.webp';
import reminderTaskPlaceholder from '../assets/images/projects/reminder-nueva-tarea-preview.webp';
import reminderMobile from '../assets/images/projects/reminder-enfoque-movil.webp';
import reminderMobileCard from '../assets/images/projects/reminder-enfoque-movil-card.webp';
import reminderMobilePlaceholder from '../assets/images/projects/reminder-enfoque-movil-preview.webp';
import organizatorAgenda from '../assets/images/projects/organizator-agenda.webp';
import organizatorSmall from '../assets/images/projects/organizator-agenda-640.webp';
import organizatorTasks from '../assets/images/projects/organizator-tareas.webp';
import organizatorTasksSmall from '../assets/images/projects/organizator-tareas-640.webp';
import organizatorTablet from '../assets/images/projects/organizator-tablet.webp';
import organizatorTabletCard from '../assets/images/projects/organizator-tablet-card.webp';
import organizatorMobile from '../assets/images/projects/organizator-movil.webp';
import organizatorMobileCard from '../assets/images/projects/organizator-movil-card.webp';
import organizatorLoading from '../assets/images/projects/organizator-carga.webp';
import organizatorLoadingCard from '../assets/images/projects/organizator-carga-card.webp';
import organizatorInitial from '../assets/images/projects/organizator-inicio.webp';
import organizatorInitialSmall from '../assets/images/projects/organizator-inicio-640.webp';
import portfolioSmall from '../assets/images/projects/imgporfolio-640.webp';
import agentflowWorkflowEs from '../assets/images/projects/agentflow-es-workflow-1600.webp';
import agentflowWorkflowEn from '../assets/images/projects/agentflow-en-workflow-1600.webp';
import agentflowWorkflowSmallEs from '../assets/images/projects/agentflow-es-workflow-640.webp';
import agentflowWorkflowSmallEn from '../assets/images/projects/agentflow-en-workflow-640.webp';
import agentflowKnowledgeEs from '../assets/images/projects/agentflow-es-knowledge-1280.webp';
import agentflowKnowledgeEn from '../assets/images/projects/agentflow-en-knowledge-1280.webp';
import agentflowTraceEs from '../assets/images/projects/agentflow-es-trace-1280.webp';
import agentflowTraceEn from '../assets/images/projects/agentflow-en-trace-1280.webp';

export type Translate = (es: string, en: string) => string;
type Copy = readonly [string, string];
type ArchitectureNode = { name: string | Copy; detail: Copy };
export type ProjectVideo = { src: string; type: 'video/webm' | 'video/mp4' };
export type ProjectScreenshot = {
  images: Copy;
  thumbnails?: Copy;
  cardImage?: string;
  card?: { images: Copy; thumbnails: Copy };
  placeholder?: string;
  caption: Copy;
  width: number;
  height: number;
  video?: ProjectVideo;
};
type ProjectGallery = [ProjectScreenshot, ...ProjectScreenshot[]];
const weatherGallery: ProjectGallery = [
  {
    images: [weatherDashboardEs, weatherDashboardEn],
    card: { images: [weatherDashboardCardEs, weatherDashboardCardEn], thumbnails: [weatherDashboardSmallEs, weatherDashboardSmallEn] },
    placeholder: weatherDashboardSkeleton,
    caption: ['Dashboard Titanium Bento Grid con el tiempo actual en Madrid', 'Titanium Bento Grid dashboard with current conditions in Madrid'],
    width: 1440, height: 1371,
  },
  {
    images: [weatherForecast, weatherForecast],
    card: { images: [weatherForecastCard, weatherForecastCard], thumbnails: [weatherForecastSmall, weatherForecastSmall] },
    placeholder: weatherForecastSkeleton,
    caption: ['Previsión por horas, tendencia térmica y próximos siete días', 'Hourly forecast, temperature trend, and the next seven days'],
    width: 1024, height: 1371,
  },
  {
    images: [weatherMetrics, weatherMetrics],
    card: { images: [weatherMetricsCard, weatherMetricsCard], thumbnails: [weatherMetricsSmall, weatherMetricsSmall] },
    placeholder: weatherMetricsSkeleton,
    caption: ['Dashboard panorámico con métricas meteorológicas y calidad del aire (US AQI)', 'Widescreen dashboard with weather metrics and air quality (US AQI)'],
    width: 1920, height: 1371,
  },
  {
    images: [weatherMobile, weatherMobile],
    card: { images: [weatherMobileCard, weatherMobileCard], thumbnails: [weatherMobileSmall, weatherMobileSmall] },
    placeholder: weatherMobileSkeleton,
    caption: ['Dashboard completo en móvil a 375 px', 'Full mobile dashboard at 375 px'],
    width: 375, height: 2225,
  },
];
const cineverseGallery: ProjectGallery = [
  { images: [cineverseCover, cineverseCover], thumbnails: [cineverseSmall, cineverseSmall], caption: ['Inicio con el estreno destacado y la cartelera del día', 'Home with a featured release and today’s screenings'], width: 1440, height: 1000 },
  { images: [cineverseBillboard, cineverseBillboard], caption: ['Cartelera con buscador y selector de fecha', 'Now showing with search and a date picker'], width: 1440, height: 1000 },
  { images: [cineverseMovie, cineverseMovie], caption: ['Ficha de película con sinopsis y sesiones', 'Film details with synopsis and screenings'], width: 1440, height: 1000 },
  { images: [cineverseSeats, cineverseSeats], caption: ['Plano de butacas y resumen de la selección', 'Seat map and selection summary'], width: 1440, height: 1000 },
  { images: [cineverseCart, cineverseCart], caption: ['Carrito con una entrada y resumen del pedido', 'Cart with one ticket and an order summary'], width: 1440, height: 1000 },
  { images: [cineverseAdmin, cineverseAdmin], caption: ['Listado de películas del panel privado con datos simulados', 'Film list in the private admin panel with simulated data'], width: 1425, height: 1000 },
  { images: [cineverseMobile, cineverseMobile], cardImage: cineverseMobileCard, caption: ['Inicio en móvil a 375 px', 'Mobile home at 375 px'], width: 375, height: 812 },
];
const organizatorGallery: ProjectGallery = [
  { images: [organizatorAgenda, organizatorAgenda], thumbnails: [organizatorSmall, organizatorSmall], caption: ['Agenda de ejemplo con resumen, horarios y prioridades', 'Sample agenda with a summary, times, and priorities'], width: 1440, height: 1143 },
  { images: [organizatorTasks, organizatorTasks], thumbnails: [organizatorTasksSmall, organizatorTasksSmall], caption: ['Configuración de tareas, turnos y bloques fijos junto a la agenda', 'Task, work-hour, and fixed-block settings alongside the agenda'], width: 1600, height: 1103 },
  { images: [organizatorTablet, organizatorTablet], cardImage: organizatorTabletCard, caption: ['Configuración y agenda en una columna a 768 px', 'Settings and agenda in a single column at 768 px'], width: 768, height: 1710 },
  { images: [organizatorMobile, organizatorMobile], cardImage: organizatorMobileCard, caption: ['Cronología con tareas, descanso y reunión a 320 px', 'Timeline with tasks, a break, and a meeting at 320 px'], width: 320, height: 1212 },
  { images: [organizatorLoading, organizatorLoading], cardImage: organizatorLoadingCard, caption: ['Skeleton de carga con la estructura de la agenda a 375 px', 'Loading skeleton that follows the agenda layout at 375 px'], width: 375, height: 1168 },
  { images: [organizatorInitial, organizatorInitial], thumbnails: [organizatorInitialSmall, organizatorInitialSmall], caption: ['Estado inicial con la configuración y la agenda vacía', 'Initial state with settings and an empty agenda'], width: 1280, height: 1016 },
];
const reminderGallery: ProjectGallery = [
  { images: [reminderAgenda, reminderAgenda], thumbnails: [reminderAgendaSmall, reminderAgendaSmall], placeholder: reminderAgendaPlaceholder, caption: ['Agenda diaria con tareas y progreso del día', 'Daily agenda with tasks and progress'], width: 1440, height: 1040 },
  { images: [reminderMonth, reminderMonth], placeholder: reminderMonthPlaceholder, caption: ['Calendario mensual con las tareas del día seleccionado', 'Monthly calendar with tasks for the selected day'], width: 1440, height: 1040 },
  { images: [reminderWeek, reminderWeek], placeholder: reminderWeekPlaceholder, caption: ['Calendario semanal con tareas por día y hora', 'Weekly calendar with tasks organized by day and time'], width: 1440, height: 1040 },
  { images: [reminderFocus, reminderFocus], placeholder: reminderFocusPlaceholder, caption: ['Temporizador Pomodoro con descansos y actividad del día', 'Pomodoro timer with breaks and daily activity'], width: 1440, height: 1040 },
  { images: [reminderStats, reminderStats], placeholder: reminderStatsPlaceholder, caption: ['Estadísticas de tareas, concentración y productividad semanal', 'Task, focus, and weekly productivity statistics'], width: 1440, height: 1040 },
  { images: [reminderTask, reminderTask], placeholder: reminderTaskPlaceholder, caption: ['Formulario de nueva tarea con fecha, hora, duración y prioridad', 'New task form with date, time, duration, and priority'], width: 1440, height: 1040 },
  { images: [reminderMobile, reminderMobile], cardImage: reminderMobileCard, placeholder: reminderMobilePlaceholder, caption: ['Temporizador Pomodoro y navegación en móvil', 'Pomodoro timer and navigation on mobile'], width: 375, height: 940 },
];
const agentflowTrace: ProjectScreenshot = {
  images: [agentflowTraceEs, agentflowTraceEn],
  caption: ['Historial de una devolución con consulta documental y aprobación humana', 'Return workflow history with document lookup and human approval'],
  width: 1280,
  height: 720,
};

const projectFacts: Record<string, { title: Copy; problem: Copy; features: Copy[]; architecture?: ArchitectureNode[]; gallery?: ProjectGallery }> = {
  p3: {
    title: ['Cineverse', 'Cineverse'],
    problem: ['Rediseño responsive en React y TypeScript de la web de reservas de cine y su panel privado de administración. La experiencia pública va de la cartelera y los horarios a la selección de butacas y el carrito.', 'Responsive redesign of a cinema booking site and its private admin panel using React and TypeScript. The public experience runs from film listings and showtimes to seat selection and the cart.'],
    features: [
      ['Selección de butacas por teclado, gestión del foco en modales y skeletons adaptados al contenido y a la preferencia de movimiento reducido.', 'Keyboard seat selection, dialog focus management, and loading skeletons that match the content and respect reduced-motion preferences.'],
      ['Panel privado con vistas de películas, salas, sesiones y usuarios. La galería muestra datos simulados de administración.', 'Private panel with views for films, screens, screenings, and users. The gallery shows simulated admin data.'],
      ['La auditoría pública cubrió la selección de butacas y el carrito local. La compra efectiva, el perfil, las reservas y la administración con sesión autorizada siguen pendientes de verificación.', 'The public audit covered seat selection and the local cart. Checkout, profiles, reservations, and administration with an authorized session are still pending verification.'],
    ],
    gallery: cineverseGallery,
    architecture: [
      { name: 'React · TypeScript', detail: ['Interfaz web para el catálogo, las reservas y la administración.', 'Web interface for the catalog, bookings and administration.'] },
      { name: 'Node.js · Express', detail: ['API REST con autenticación JWT y autorización por roles.', 'REST API with JWT authentication and role-based authorization.'] },
      { name: 'MongoDB', detail: ['Base de datos de la aplicación.', 'Application database.'] },
    ],
  },
  p5: {
    title: ['Organizator', 'Organizator'],
    problem: ['Planificador diario que valida horarios, detecta conflictos y genera la agenda con GroqCloud o con un sistema local de respaldo. Mantiene visibles las tareas pendientes que quedan sin asignar.', 'A daily planner that validates schedules, detects conflicts, and builds an agenda with GroqCloud or a local fallback. Tasks that could not be scheduled remain visible as pending.'],
    features: [
      ['Configura turnos, bloques fijos y tareas con duración y prioridad. Organizator comprueba los horarios y señala los solapamientos.', 'Set work hours, fixed blocks, and tasks with durations and priorities. Organizator validates time ranges and flags overlaps.'],
      ['GroqCloud genera una agenda cronológica con tareas, descansos y compromisos. Si el servicio no está disponible, el planificador local genera la agenda.', 'GroqCloud builds a timeline for tasks, breaks, and commitments. If the service is unavailable, the local scheduler builds the agenda.'],
      ['Revisa las tareas que quedan pendientes cuando no hay hueco en la agenda.', 'Review tasks that remain pending when they do not fit into the schedule.'],
      ['Controles con etiquetas accesibles, prioridades identificadas mediante texto e iconos y skeletons que reservan el espacio de la agenda durante la carga.', 'Controls have accessible labels, priorities use text and icons, and loading skeletons reserve space for the agenda.'],
      ['La galería muestra una agenda de ejemplo. La autenticación con Clerk queda pendiente de verificación.', 'The gallery shows a sample agenda. Clerk authentication is pending verification.'],
    ],
    gallery: organizatorGallery,
    architecture: [
      { name: 'Next.js 16 · React 19 · TypeScript', detail: ['Interfaz del planificador y lógica de la agenda.', 'Planner interface and scheduling logic.'] },
      { name: 'GroqCloud', detail: ['Generación de agendas con IA y respaldo del planificador local.', 'AI-generated schedules with a local scheduler as a fallback.'] },
      { name: 'Tailwind CSS 4 · Framer Motion', detail: ['Estilos y transiciones de la interfaz editorial.', 'Styling and transitions for the editorial interface.'] },
    ],
  },
  p4: {
    title: ['Reminder Calendar', 'Reminder Calendar'],
    problem: [
      'Planificador instalable en grafito y lima con agenda, calendario semanal y mensual, Pomodoro y estadísticas. Funciona sin conexión tras la primera carga.',
      'Installable planner in graphite and lime with a daily agenda, weekly and monthly calendars, a Pomodoro timer, and activity statistics. Works offline after the first load.',
    ],
    features: [
      ['Crea y edita tareas con hora, duración y prioridad. Consulta el progreso diario y la semana en una línea de tiempo.', 'Create and edit tasks with a time, duration, and priority. Check daily progress and see the week on a timeline.'],
      ['Alterna sesiones Pomodoro con pausas cortas y largas. Consulta estadísticas calculadas a partir de tus tareas y sesiones de concentración.', 'Alternate Pomodoro sessions with short and long breaks. View statistics based on your tasks and focus sessions.'],
      ['La PWA permite trabajar sin conexión tras la primera carga. Las tareas y el progreso de Pomodoro se guardan en el navegador.', 'The PWA works offline after the first load. Tasks and Pomodoro progress are saved in the browser.'],
      ['Para recibir recordatorios, mantén la aplicación abierta y permite las notificaciones del navegador.', 'To receive reminders, keep the app open and allow browser notifications.'],
    ],
    gallery: reminderGallery,
    architecture: [
      { name: 'Angular 17 · TypeScript · SCSS', detail: ['Componentes standalone e interfaz adaptable a móvil y escritorio.', 'Standalone components and a responsive interface for mobile and desktop.'] },
      { name: 'Signals · RxJS', detail: ['Las vistas convierten el flujo de tareas de RxJS en Signals para actualizar la agenda, el calendario y las estadísticas.', 'Views convert the RxJS task stream into Signals to update the agenda, calendar, and statistics.'] },
      { name: 'PWA · localStorage', detail: ['Un service worker almacena los recursos para acceder sin conexión. localStorage guarda los datos en el navegador.', 'A service worker caches assets for offline access. localStorage saves data in the browser.'] },
    ],
  },
  p1: {
    title: ['Weather Mood Titanium', 'Weather Mood Titanium'],
    problem: [
      'Dashboard meteorológico con diseño Titanium Bento Grid, previsiones interactivas y calidad del aire. Consulta tu ubicación, guarda favoritos y recupera búsquedas recientes.',
      'Weather dashboard with a Titanium Bento Grid layout, interactive forecasts, and air quality. Check local conditions, save favorites, and revisit recent searches.',
    ],
    features: [
      ['Selecciona un día de la previsión de siete días para explorar su evolución horaria y actualizar las métricas del dashboard.', 'Select a day in the seven-day forecast to explore hourly conditions and update the dashboard metrics.'],
      ['Consulta humedad, viento, sensación térmica, presión, visibilidad, índice UV y calidad del aire en la escala US AQI.', 'View humidity, wind, feels-like temperature, pressure, visibility, UV index, and air quality on the US AQI scale.'],
      ['Busca ciudades o usa la geolocalización del navegador. Los favoritos y el historial de búsquedas se guardan en el dispositivo.', 'Search for cities or use browser geolocation. Favorites and search history are saved on the device.'],
    ],
    gallery: weatherGallery,
    architecture: [
      { name: 'React 19 · TypeScript · Vite', detail: ['Componentes tipados, estado de la previsión y persistencia local de favoritos e historial.', 'Typed components, forecast state, and browser storage for favorites and search history.'] },
      { name: 'Tailwind CSS 4 · Framer Motion · Recharts · Lucide', detail: ['Cuadrícula Titanium Bento Grid adaptable, transiciones, gráficos de temperatura e iconos.', 'Responsive Titanium Bento Grid layout, transitions, temperature charts, and icons.'] },
      { name: 'Open-Meteo · CAMS · GeoNames', detail: ['Open-Meteo sirve la previsión, la calidad del aire basada en CAMS y la búsqueda de ciudades basada en GeoNames.', 'Open-Meteo serves forecasts, CAMS-based air quality, and GeoNames-powered city search.'] },
      { name: 'BigDataCloud', detail: ['Geocodificación inversa para obtener el nombre de la ubicación cuando el navegador comparte las coordenadas.', 'Reverse geocoding resolves the location name when the browser shares coordinates.'] },
    ],
  },
  p2: {
    title: ['Restaurant Manager', 'Restaurant Manager'],
    problem: ['Centralizar la gestión de mesas, pedidos y carta en un restaurante.', 'Centralize table, order and menu management for a restaurant.'],
    features: [['Ámbito del proyecto en desarrollo: mesas, pedidos y carta.', 'Scope of the work in progress: tables, orders and menus.']],
  },
  p6: {
    title: ['Portfolio personal', 'Personal portfolio'],
    problem: ['Dar acceso a mi trabajo, trayectoria y datos de contacto desde un mismo sitio.', 'Provide a single place for my work, background and contact details.'],
    features: [['Contenido en español e inglés, navegación por secciones y descarga del CV.', 'Spanish and English content, section navigation and a CV download.']],
  },
};

const previews = {
  p3: [cineverseSmall, 1440, 1000],
  p5: [organizatorSmall, 1440, 1143],
  p4: [reminderAgendaSmall, 1440, 1040],
  p2: [restaurantSmall, 1440, 960],
  p6: [portfolioSmall, 1440, 870],
} as const;

const projectOrder = ['p3', 'p5', 'p4', 'p1', 'p2', 'p6'] as const;

const otherProjects = projectOrder.map((id, index) => {
  const project = projects.find((item) => item.id === id)!;
  const preview = id === 'p1' ? undefined : previews[id];
  return {
    ...project,
    ...projectFacts[id],
    number: String(index + 1).padStart(2, '0'),
    preview: preview && { src: project.image, srcSet: `${preview[0]} 640w, ${project.image} ${preview[1]}w`, width: preview[1], height: preview[2] },
  };
});
export type WorkspaceProject = Omit<(typeof otherProjects)[number], 'description' | 'preview'> & {
  preview?: (typeof otherProjects)[number]['preview'];
  galleryVideo?: ProjectVideo;
  featured?: {
    cover: ProjectScreenshot;
    galleryLead?: ProjectScreenshot;
    screenshots: ProjectScreenshot[];
    demoNote: Copy;
    tests: Copy;
  };
};

export const workspaceProjects: WorkspaceProject[] = [
  {
    id: 'agentflow-ai',
    number: '00',
    title: ['AgentFlow AI', 'AgentFlow AI'],
    problem: [
      'Plataforma de automatización empresarial con agentes de IA, flujos visuales y gestión documental. Permite coordinar tareas y revisar decisiones antes de aprobarlas.',
      'A business automation platform with AI agents, visual workflows, and document management. It coordinates tasks and lets people review decisions before approving them.',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'React Flow', 'Python', 'FastAPI', 'SQLAlchemy', 'SQLite', 'Alembic', 'OpenAI API', 'LangGraph', 'RAG', 'MCP', 'Vitest', 'Playwright', 'pytest'],
    demoUrl: 'https://agentflow-ai-demo-fiea.onrender.com/demo',
    features: [
      ['Editor visual con pasos de agente, herramientas, condiciones y aprobaciones humanas.', 'Visual editor with agent steps, tools, conditions, and human approvals.'],
      ['Diseño de agentes y biblioteca documental con búsqueda semántica y citas de las fuentes.', 'Agent design and a document library with semantic search and source citations.'],
      ['Automatización de flujos mediante una cola persistente e historial con estados por paso y resultados de herramientas.', 'Workflow automation backed by a persistent queue, with a run history that records step status and tool results.'],
    ],
    featured: {
      galleryLead: agentflowTrace,
      cover: {
        images: [agentflowWorkflowEs, agentflowWorkflowEn],
        thumbnails: [agentflowWorkflowSmallEs, agentflowWorkflowSmallEn],
        caption: ['Editor visual de flujos con nodos y ramas', 'Visual workflow editor with nodes and branches'],
        width: 1600,
        height: 900,
      },
      screenshots: [
        { images: [agentflowKnowledgeEs, agentflowKnowledgeEn], caption: ['Biblioteca documental con búsqueda y visor de extractos', 'Document library with search and a passage viewer'], width: 1280, height: 720 },
        agentflowTrace,
      ],
      demoNote: ['La demo utiliza ejecuciones simuladas.', 'The demo uses simulated runs.'],
      tests: ['Backend · 76 pruebas y 26 subpruebas superadas.', 'Backend · 76 tests and 26 subtests passed.'],
    },
  },
  ...otherProjects,
];

type Group = 'frontend' | 'backend' | 'data' | 'tools' | 'ai' | 'security';
type Level = 'acquired' | 'basic' | 'learning' | 'practice' | 'interest';

export const groups: Record<Group, Copy> = {
  frontend: ['Frontend', 'Frontend'],
  backend: ['Backend', 'Backend'],
  data: ['Bases de datos', 'Databases'],
  tools: ['Herramientas', 'Tools'],
  ai: ['Inteligencia artificial', 'Artificial intelligence'],
  security: ['Ciberseguridad', 'Cybersecurity'],
};

export const levels: Record<Level, Copy> = {
  acquired: ['Adquirido', 'Acquired'],
  basic: ['Básico', 'Basic'],
  learning: ['En formación', 'Learning'],
  practice: ['Práctica actual', 'Current practice'],
  interest: ['Especialización e interés técnico', 'Specialization interests'],
};

export const relations: [keyof typeof groups, keyof typeof groups][] = [
  ['frontend', 'backend'], ['backend', 'data'], ['backend', 'ai'], ['backend', 'security'], ['frontend', 'tools'], ['tools', 'security'],
];

const skillNotes: Record<string, Copy> = {
  React: ['Interfaces basadas en componentes y hooks.', 'Component-based interfaces and hooks.'],
  Angular: ['Aplicaciones web con Angular 17, RxJS y Signals.', 'Web applications using Angular 17, RxJS, and Signals.'],
  JavaScript: ['Lógica de interfaz, DOM y código asíncrono.', 'Interface logic, the DOM and asynchronous code.'],
  TypeScript: ['Interfaces y tipado estático para JavaScript.', 'Interfaces and static typing for JavaScript.'],
  'Next.js': ['Framework de React con App Router y renderizado en servidor.', 'React framework with the App Router and server rendering.'],
  HTML5: ['Estructura semántica y accesibilidad.', 'Semantic structure and accessibility.'],
  CSS3: ['Composición con Grid y Flexbox y animación CSS.', 'Layout with Grid and Flexbox, and CSS animation.'],
  'Tailwind CSS': ['Estilos de interfaz mediante clases utilitarias.', 'Interface styling with utility classes.'],
  Bootstrap: ['Componentes de interfaz y diseño responsive.', 'UI components and responsive layout.'],
  SCSS: ['Variables, mixins y reglas anidadas.', 'Variables, mixins and nested rules.'],
  'Web Components': ['Elementos personalizados y Shadow DOM.', 'Custom elements and Shadow DOM.'],
  'Node.js': ['Servicios de backend con Express y APIs REST.', 'Backend services using Express and REST APIs.'],
  MongoDB: ['Bases de datos documentales y Mongoose.', 'Document databases and Mongoose.'],
  MySQL: ['Bases de datos relacionales y consultas SQL.', 'Relational databases and SQL queries.'],
  Git: ['Control de versiones y colaboración.', 'Version control and collaboration.'],
  GitFlow: ['Organización del trabajo con ramas.', 'Organizing work with branches.'],
  'GitHub / GitLab': ['Almacenamiento de repositorios y colaboración.', 'Repository hosting and collaboration.'],
  Jira: ['Seguimiento de tareas y gestión ágil.', 'Issue tracking and agile project management.'],
  Postman: ['Pruebas y diagnóstico de APIs REST.', 'Testing and debugging REST APIs.'],
  'VS Code': ['Editor de código.', 'Code editor.'],
  npm: ['Gestión de paquetes JavaScript.', 'JavaScript package management.'],
};

type Technology = { name: string; label?: Copy; group: Group; level: Level; detail: Copy; projectIds?: string[] };
export const technologyName = (item: Technology, tr: Translate) => item.label ? tr(...item.label) : item.name;

export const technologies: Technology[] = [
  ...skills.map<Technology>(({ name, category }) => ({
    name,
    group: ['MongoDB', 'MySQL'].includes(name) ? 'data' : category === 'Frontend' ? 'frontend' : category === 'Backend' ? 'backend' : 'tools',
    level: 'acquired',
    detail: skillNotes[name],
    projectIds: name === 'Angular' ? ['p4'] : ['React', 'Tailwind CSS'].includes(name) ? ['p1'] : undefined,
  })),
  { name: 'Express', group: 'backend', level: 'acquired', detail: ['Framework de Node.js para construir APIs.', 'Node.js framework for building APIs.'], projectIds: ['p3'] },
  { name: 'API REST', group: 'backend', level: 'acquired', detail: ['Comunicación HTTP entre aplicaciones y servicios.', 'HTTP communication between applications and services.'], projectIds: ['p3', 'p1'] },
  { name: 'Java', group: 'backend', level: 'basic', detail: ['Fundamentos del lenguaje.', 'Language fundamentals.'] },
  { name: 'React Flow', group: 'frontend', level: 'acquired', detail: ['Editor visual de flujos con nodos y conexiones.', 'Visual workflow editor with nodes and edges.'] },
  { name: 'Vite', group: 'frontend', level: 'acquired', detail: ['Servidor de desarrollo y compilación del frontend.', 'Development server and frontend builds.'] },
  { name: 'Framer Motion', group: 'frontend', level: 'acquired', detail: ['Transiciones entre los estados del dashboard.', 'Transitions between dashboard states.'], projectIds: ['p1'] },
  { name: 'Recharts', group: 'frontend', level: 'acquired', detail: ['Gráficos interactivos para la evolución de la temperatura.', 'Interactive charts for temperature trends.'] },
  { name: 'Lucide', group: 'frontend', level: 'acquired', detail: ['Iconos de la interfaz y de las condiciones meteorológicas.', 'Icons for the interface and weather conditions.'] },
  { name: 'Open-Meteo', group: 'backend', level: 'acquired', detail: ['Previsión meteorológica, búsqueda de ciudades con GeoNames y datos de calidad del aire de CAMS.', 'Weather forecasts, GeoNames city search, and CAMS air quality data.'] },
  { name: 'BigDataCloud', group: 'backend', level: 'acquired', detail: ['Geocodificación inversa a partir de las coordenadas del navegador.', 'Reverse geocoding using browser coordinates.'], projectIds: ['p1'] },
  { name: 'Signals', group: 'frontend', level: 'acquired', detail: ['Estado reactivo de Angular y valores derivados.', 'Reactive Angular state and derived values.'] },
  { name: 'RxJS', group: 'frontend', level: 'acquired', detail: ['Flujos observables para eventos y procesos asíncronos.', 'Observable streams for events and asynchronous processes.'] },
  { name: 'PWA', group: 'frontend', level: 'acquired', detail: ['Aplicaciones instalables con acceso sin conexión mediante service workers.', 'Installable apps with offline access through service workers.'] },
  { name: 'localStorage', group: 'frontend', level: 'acquired', detail: ['Persistencia de datos entre sesiones en el navegador.', 'Browser data persistence across sessions.'] },
  { name: 'Python', group: 'backend', level: 'acquired', detail: ['Servicios y lógica de ejecución de flujos.', 'Services and workflow execution logic.'] },
  { name: 'FastAPI', group: 'backend', level: 'acquired', detail: ['API HTTP del backend de AgentFlow AI.', 'HTTP API for the AgentFlow AI backend.'] },
  { name: 'SQLAlchemy', group: 'data', level: 'acquired', detail: ['Modelos ORM y acceso a bases de datos relacionales.', 'ORM models and relational database access.'] },
  { name: 'SQLite', group: 'data', level: 'acquired', detail: ['Persistencia local de la aplicación.', 'Local application persistence.'] },
  { name: 'Alembic', group: 'data', level: 'acquired', detail: ['Migraciones del esquema de la base de datos.', 'Database schema migrations.'] },
  { name: 'Vitest', group: 'tools', level: 'acquired', detail: ['Pruebas automatizadas del frontend.', 'Automated frontend tests.'] },
  { name: 'Playwright', group: 'tools', level: 'acquired', detail: ['Pruebas de extremo a extremo en navegador.', 'End-to-end browser tests.'] },
  { name: 'pytest', group: 'tools', level: 'acquired', detail: ['Pruebas automatizadas del backend de Python.', 'Automated tests for the Python backend.'] },
  { name: 'SQL', group: 'data', level: 'basic', detail: ['Consultas básicas en bases de datos relacionales.', 'Basic queries in relational databases.'] },
  { name: 'AI-Assisted Development', group: 'ai', level: 'practice', detail: ['Apoyo de IA para explorar enfoques, revisar código y documentar cambios.', 'Using AI to explore approaches, review code and document changes.'] },
  { name: 'Prompt Engineering', group: 'ai', level: 'practice', detail: ['Diseño de instrucciones con contexto, restricciones y criterios de verificación.', 'Writing prompts with context, constraints and verification criteria.'] },
  { name: 'VS Code coding assistants', label: ['Asistentes de programación en VS Code', 'Coding assistants in VS Code'], group: 'ai', level: 'practice', detail: ['Uso de asistentes integrados en el editor durante el desarrollo.', 'Using editor-integrated coding assistants during development.'] },
  { name: 'AI development automation', label: ['Automatización del desarrollo con IA', 'AI-powered development automation'], group: 'ai', level: 'practice', detail: ['Apoyo de IA en tareas repetitivas del flujo de desarrollo.', 'Using AI to assist with repetitive development tasks.'] },
  { name: 'LLMs', group: 'ai', level: 'interest', detail: ['Capacidades, límites y evaluación de los modelos de lenguaje.', 'Language model capabilities, limitations and evaluation.'] },
  { name: 'RAG', group: 'ai', level: 'practice', detail: ['Recuperación de fragmentos documentales para generar respuestas con citas.', 'Retrieving document passages to generate answers with citations.'] },
  { name: 'OpenAI API', group: 'ai', level: 'practice', detail: ['Integración de modelos de lenguaje y embeddings mediante el SDK de OpenAI.', 'Language model and embedding integration via the OpenAI SDK.'] },
  { name: 'GroqCloud', group: 'ai', level: 'practice', detail: ['Inferencia con modelos de lenguaje para generar la agenda de Organizator.', 'Language model inference for generating Organizator schedules.'], projectIds: ['p5'] },
  { name: 'LangGraph', group: 'ai', level: 'practice', detail: ['Orquestación de flujos y guardado de estados de ejecución.', 'Workflow orchestration and execution state checkpointing.'] },
  { name: 'MCP', group: 'ai', level: 'practice', detail: ['Descubrimiento y ejecución de herramientas con Model Context Protocol.', 'Tool discovery and execution with Model Context Protocol.'] },
  { name: 'LLM security', label: ['Seguridad de LLM', 'LLM security'], group: 'ai', level: 'interest', detail: ['Protección de datos y evaluación de riesgos en aplicaciones con modelos de lenguaje.', 'Data protection and risk evaluation for applications powered by language models.'] },
  { name: 'Ciberseguridad / Cybersecurity', group: 'security', level: 'learning', detail: ['Máster en Ciberseguridad en curso.', 'Master’s in Cybersecurity in progress.'] },
  { name: 'JWT', group: 'security', level: 'acquired', detail: ['Autenticación mediante tokens.', 'Token-based authentication.'], projectIds: ['p3'] },
];

export const aiSkills = technologies.filter((item) => item.group === 'ai');
export const aiLevels = ['practice', 'interest'] as const;

type Milestone = { id: string; date: string; organization?: string; title: Copy; detail?: Copy; kind: 'work' | 'education'; current?: boolean };
export const milestones: Milestone[] = [
  { id: 'wul4', date: '2025–2026', kind: 'work', organization: 'WUL4', title: ['Full Stack Developer · Prácticas', 'Full Stack Developer · Internship'], detail: ['Interfaces con React, backend con Node.js e integración de APIs REST. Colaboración con Git y resolución de incidencias.', 'React interfaces, Node.js backend work and REST API integration. Collaborated using Git and resolved issues.'] },
  { id: 'amascotados', date: '2018', kind: 'work', organization: 'Amascotados', title: ['Soporte E-commerce y Gestión Web', 'E-commerce Support and Web Administration'], detail: ['Gestión de contenidos web y atención al cliente online.', 'Managed web content and provided online customer support.'] },
  { id: 'master', date: '', kind: 'education', current: true, title: ['Máster en Ciberseguridad', 'Master’s in Cybersecurity'] },
  { id: 'neoland', date: '2025–2026', kind: 'education', organization: 'Neoland', title: ['Bootcamp de desarrollo web Full Stack', 'Full Stack Web Development Bootcamp'], detail: ['Formación en desarrollo de aplicaciones web.', 'Training in web application development.'] },
  { id: 'comercio-internacional', date: '2016–2018', kind: 'education', organization: 'IES Luis de Góngora', title: ['Técnico Superior en Comercio Internacional', 'Higher Technician in International Trade'], detail: ['Ciclo formativo de grado superior.', 'Advanced vocational qualification.'] },
];

export const profile: Copy = [
  'Desarrollador Full Stack. Construyo interfaces con React y TypeScript y desarrollo APIs REST con Node.js. Uso asistentes de IA en mi flujo de desarrollo y curso un Máster en Ciberseguridad.',
  'Full Stack Developer. I build interfaces with React and TypeScript and develop REST APIs with Node.js. I use AI assistants in my development workflow and am pursuing a master’s in cybersecurity.',
];
