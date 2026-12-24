import type { RouteObject } from 'react-router-dom';
import { ROUTES } from '@/config/routes';

/** Public SaaS website, pricing, signup, email verification, business setup, and tenant launcher. */
export const appRoutes: RouteObject[] = [
  { path: ROUTES.home, lazy: async () => ({ Component: (await import('@/features/saas/pages/LandingPage')).LandingPage }) },
  { path: ROUTES.pricing, lazy: async () => ({ Component: (await import('@/features/saas/pages/PricingPage')).PricingPage }) },
  { path: ROUTES.signup, lazy: async () => ({ Component: (await import('@/features/saas/pages/SignupPage')).SignupPage }) },
  { path: ROUTES.verifyEmail, lazy: async () => ({ Component: (await import('@/features/saas/pages/VerifyEmailPage')).VerifyEmailPage }) },
  { path: ROUTES.setupBusiness, lazy: async () => ({ Component: (await import('@/features/saas/pages/BusinessSetupPage')).BusinessSetupPage }) },
  { path: ROUTES.organizations, lazy: async () => ({ Component: (await import('@/features/saas/pages/OrganizationsPage')).OrganizationsPage }) },
];
