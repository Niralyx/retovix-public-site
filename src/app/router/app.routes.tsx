import type { RouteObject } from 'react-router-dom';
import { ROUTES } from '@/config/routes';

/** Marketing pages, open to everyone. */
export const appRoutes: RouteObject[] = [
  { path: ROUTES.home, lazy: async () => ({ Component: (await import('@/features/saas/pages/LandingPage')).LandingPage }) },
  { path: ROUTES.pricing, lazy: async () => ({ Component: (await import('@/features/saas/pages/PricingPage')).PricingPage }) },
];
