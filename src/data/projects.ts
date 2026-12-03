import { Project } from '../types';

import weatherImg from '../assets/images/projects/titanium-dashboard-es-960.webp';
import { restaurantGallery, restaurantOverview } from './restaurant';
import cinemaImg from '../assets/images/projects/cineverse-inicio.webp';
import calendarImg from '../assets/images/projects/reminder-agenda.webp';
import organizatorImg from '../assets/images/projects/organizator-agenda.webp';
import portfolioImg from '../assets/images/projects/imgporfolio.webp';

export const projects: Project[] = [
    {
        id: 'p1',
        number: '01',
        title: 'Weather Mood',
        description: 'Consulta el tiempo actual, la previsión por horas y a siete días, y la calidad del aire. Busca ciudades o guarda tus ubicaciones favoritas.',
        stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS 4', 'Framer Motion', 'Recharts', 'Lucide', 'Open-Meteo'],
        demoUrl: 'https://weatherappui.vercel.app/',
        githubUrl: 'https://github.com/samuelmeleroWEB/weather-app',
        image: weatherImg
    },
    {
        id: 'p2',
        number: '02',
        title: 'Restaurant Manager',
        description: restaurantOverview[0],
        stack: ['React', 'React Router', 'CSS Modules', 'Axios', 'Node.js', 'Express', 'MongoDB', 'Mongoose'],
        demoUrl: 'https://restaurant-manager-demo-theta.vercel.app/login',
        frontendUrl: 'https://github.com/samuelmeleroWEB/FrontRestaurant',
        githubUrl: 'https://github.com/samuelmeleroWEB/restaurant-manager',
        image: restaurantGallery[0].images[0]
    },
    {
        id: 'p3',
        number: '03',
        title: 'Cineverse',
        description: 'Web de reservas de cine con cartelera, sesiones, selección de butacas y un panel de administración.',
        stack: ['React', 'TypeScript', 'Node.js', 'MongoDB'],
        demoUrl: 'https://frontend-cineverse.vercel.app/',
        githubUrl: 'https://github.com/samuelmeleroWEB/Cineverse',
        image: cinemaImg
    },
    {
        id: 'p4',
        number: '04',
        title: 'Reminder Calendar',
        description: 'Planificador personal con agenda diaria, calendarios semanal y mensual, temporizador Pomodoro y estadísticas de actividad. Se puede instalar y usar sin conexión tras la primera carga.',
        stack: ['Angular 17', 'TypeScript', 'SCSS', 'Signals', 'RxJS', 'PWA', 'localStorage'],
        demoUrl: 'https://samuelmeleroweb.github.io/ReminderCalendar/',
        githubUrl: 'https://github.com/samuelmeleroWEB/ReminderCalendar',
        image: calendarImg
    },
    {
        id: 'p5',
        number: '05',
        title: 'Organizator',
        description: 'Planifica el día a partir de tus turnos, compromisos y tareas. Detecta solapamientos y muestra qué tareas quedan sin asignar.',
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
        description: 'Portfolio bilingüe con fichas de proyectos, CV y una vista para reclutadores.',
        stack: ['React', 'TypeScript', 'SCSS', 'Framer Motion'],
        demoUrl: 'https://portfoliosamuelmelero.vercel.app/',
        githubUrl: 'https://github.com/samuelmeleroWEB/portfolio',
        image: portfolioImg
    }
];
