import { Project } from '../types';

import weatherImg from '../assets/images/projects/titanium-dashboard-es-960.webp';
import restaurantImg from '../assets/images/projects/restaurant.webp';
import cinemaImg from '../assets/images/projects/cineverse-inicio.webp';
import calendarImg from '../assets/images/projects/reminder-agenda.webp';
import organizatorImg from '../assets/images/projects/organizator-agenda.webp';
import portfolioImg from '../assets/images/projects/imgporfolio.webp';

export const projects: Project[] = [
    {
        id: 'p1',
        number: '01',
        title: 'Weather Mood Titanium',
        description: 'Dashboard meteorológico con diseño Titanium Bento Grid, previsiones interactivas y calidad del aire. Consulta tu ubicación, guarda favoritos y recupera búsquedas recientes.',
        stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS 4', 'Framer Motion', 'Recharts', 'Lucide', 'Open-Meteo'],
        demoUrl: 'https://weatherappui.vercel.app/',
        githubUrl: 'https://github.com/samuelmeleroWEB/weather-app',
        image: weatherImg
    },
    {
        id: 'p2',
        number: '02',
        title: 'Restaurant Manager',
        description: 'Sistema de gestión de mesas, pedidos y carta para restaurantes.',
        stack: ['React', 'Node.js', 'MongoDB'],
        demoUrl: '#',
        githubUrl: 'https://github.com/samuelmeleroWEB/restaurant-manager',
        image: restaurantImg,
        badge: 'En Desarrollo',
        badgeType: 'warning'
    },
    {
        id: 'p3',
        number: '03',
        title: 'Cineverse',
        description: 'Rediseño en React y TypeScript de la web de reservas de cine y su panel privado de administración.',
        stack: ['React', 'TypeScript', 'Node.js', 'MongoDB'],
        demoUrl: 'https://frontend-cineverse.vercel.app/',
        githubUrl: 'https://github.com/samuelmeleroWEB/Cineverse',
        image: cinemaImg
    },
    {
        id: 'p4',
        number: '04',
        title: 'Reminder Calendar',
        description: 'Planificador instalable en grafito y lima con agenda, calendario semanal y mensual, Pomodoro y estadísticas. Funciona sin conexión tras la primera carga.',
        stack: ['Angular 17', 'TypeScript', 'SCSS', 'Signals', 'RxJS', 'PWA', 'localStorage'],
        demoUrl: 'https://samuelmeleroweb.github.io/ReminderCalendar/',
        githubUrl: 'https://github.com/samuelmeleroWEB/ReminderCalendar',
        image: calendarImg
    },
    {
        id: 'p5',
        number: '05',
        title: 'Organizator',
        description: 'Planificador diario que valida horarios, detecta conflictos y genera la agenda con GroqCloud o con un sistema local de respaldo. Mantiene visibles las tareas pendientes que quedan sin asignar.',
        stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Clerk', 'GroqCloud'],
        demoUrl: 'https://organizator-web.vercel.app/',
        githubUrl: 'https://github.com/samuelmeleroWEB/organizator-web',
        image: organizatorImg,
        badge: 'Mejorando',
        badgeType: 'info'
    },
    {
        id: 'p6',
        number: '06',
        title: 'Portfolio Personal',
        description: 'Este mismo portafolio — diseño terminal futurista, animaciones y Web Components.',
        stack: ['React', 'TypeScript', 'SCSS', 'Framer Motion'],
        demoUrl: 'https://portfoliosamuelmelero.vercel.app/',
        githubUrl: 'https://github.com/samuelmeleroWEB/portfolio',
        image: portfolioImg
    }
];
