import dashboard from '../assets/images/projects/restaurant-manager/dashboard-full.webp';
import dashboardSmall from '../assets/images/projects/restaurant-manager/dashboard-small.webp';
import dashboardPlaceholder from '../assets/images/projects/restaurant-manager/dashboard-placeholder.webp';
import tables from '../assets/images/projects/restaurant-manager/tables-full.webp';
import tablesSmall from '../assets/images/projects/restaurant-manager/tables-small.webp';
import tablesPlaceholder from '../assets/images/projects/restaurant-manager/tables-placeholder.webp';
import pos from '../assets/images/projects/restaurant-manager/pos-full.webp';
import posSmall from '../assets/images/projects/restaurant-manager/pos-small.webp';
import posPlaceholder from '../assets/images/projects/restaurant-manager/pos-placeholder.webp';
import kitchen from '../assets/images/projects/restaurant-manager/kitchen-full.webp';
import kitchenSmall from '../assets/images/projects/restaurant-manager/kitchen-small.webp';
import kitchenPlaceholder from '../assets/images/projects/restaurant-manager/kitchen-placeholder.webp';
import sales from '../assets/images/projects/restaurant-manager/sales-full.webp';
import salesSmall from '../assets/images/projects/restaurant-manager/sales-small.webp';
import salesPlaceholder from '../assets/images/projects/restaurant-manager/sales-placeholder.webp';
import statistics from '../assets/images/projects/restaurant-manager/statistics-full.webp';
import statisticsSmall from '../assets/images/projects/restaurant-manager/statistics-small.webp';
import statisticsPlaceholder from '../assets/images/projects/restaurant-manager/statistics-placeholder.webp';
import staff from '../assets/images/projects/restaurant-manager/staff-full.webp';
import staffSmall from '../assets/images/projects/restaurant-manager/staff-small.webp';
import staffPlaceholder from '../assets/images/projects/restaurant-manager/staff-placeholder.webp';
import mobile from '../assets/images/projects/restaurant-manager/mobile-full.webp';
import mobileSmall from '../assets/images/projects/restaurant-manager/mobile-small.webp';
import mobilePlaceholder from '../assets/images/projects/restaurant-manager/mobile-placeholder.webp';
import type { ProjectGallery, ProjectScreenshot } from './workspace';

function screenshot(
  src: string, thumbnail: string, placeholder: string, caption: ProjectScreenshot['caption'],
  width = 1440, height = 1000, thumbnailWidth = 640,
): ProjectScreenshot {
  return {
    images: [src, src], thumbnails: [thumbnail, thumbnail], thumbnailWidth,
    placeholder, caption, width, height, fit: 'contain',
  };
}

export const restaurantGallery: ProjectGallery = [
  screenshot(dashboard, dashboardSmall, dashboardPlaceholder, ['Panel de administración con ventas, ocupación e indicadores del servicio', 'Admin dashboard with sales, occupancy, and service metrics']),
  screenshot(tables, tablesSmall, tablesPlaceholder, ['Plano de mesas con estados de ocupación por zona', 'Floor plan with table occupancy by area']),
  screenshot(pos, posSmall, posPlaceholder, ['TPV con una comanda de platos y bebidas y sus observaciones', 'Point of sale with food, drinks, and notes on the same order']),
  screenshot(kitchen, kitchenSmall, kitchenPlaceholder, ['Cola de cocina con platos pendientes, en preparación y listos', 'Kitchen queue showing pending, in-progress, and ready dishes']),
  screenshot(sales, salesSmall, salesPlaceholder, ['Historial de ventas con filtros por fecha y forma de cobro', 'Sales history with date and payment-method filters']),
  screenshot(statistics, statisticsSmall, statisticsPlaceholder, ['Estadísticas de ventas, productos más vendidos y formas de cobro', 'Sales statistics, top-selling products, and payment methods']),
  screenshot(staff, staffSmall, staffPlaceholder, ['Directorio de empleados con perfiles y estados de acceso', 'Employee directory with roles and access status']),
  screenshot(mobile, mobileSmall, mobilePlaceholder, ['Plano de mesas en móvil a 375 px', 'Mobile floor plan at 375 px'], 375, 800, 192),
];

export const restaurantOverview = [
  'Aplicación full stack para coordinar el servicio de un restaurante desde la apertura de mesa hasta el cobro interno, con vistas para administración, sala y cocina.',
  'Full-stack restaurant management app that coordinates service from opening a table to recording payment, with dedicated views for managers, waitstaff, and kitchen staff.',
] as const;
