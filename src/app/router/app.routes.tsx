import { redirect, type RouteObject } from 'react-router-dom';
import { env } from '@/config/env';
import { ROUTES } from '@/config/routes';

/** These pages moved to the app. Old links keep working. */
const toApp: NonNullable<RouteObject['loader']> = ({ request }) => {
  const { pathname, search } = new URL(request.url);
  return redirect(env.appUrl + pathname + search);
};

/** Marketing pages, open to everyone. */
export const appRoutes: RouteObject[] = [
  { path: ROUTES.home, lazy: async () => ({ Component: (await import('@/features/saas/pages/LandingPage')).LandingPage }) },
  { path: ROUTES.pricing, lazy: async () => ({ Component: (await import('@/features/saas/pages/PricingPage')).PricingPage }) },
  { path: ROUTES.terms, lazy: async () => ({ Component: (await import('@/features/legal/TermsPage')).TermsPage }) },
  { path: ROUTES.privacy, lazy: async () => ({ Component: (await import('@/features/legal/PrivacyPage')).PrivacyPage }) },
  { path: ROUTES.contact, lazy: async () => ({ Component: (await import('@/features/legal/ContactPage')).ContactPage }) },
  { path: '/organization/*', loader: toApp },
  { path: '/organizations', loader: toApp },
  { path: '*', lazy: async () => ({ Component: (await import('@/features/saas/pages/NotFoundPage')).NotFoundPage }) },
];
