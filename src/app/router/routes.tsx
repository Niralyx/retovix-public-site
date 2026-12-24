import type { RouteObject } from 'react-router-dom';
import { PageLoader } from '@/components/ui/loader';
import { appRoutes } from './app.routes';

/** The whole tree: who may open what, and which frame is around it. */
export const routes: RouteObject[] = [
  {
    HydrateFallback: PageLoader,
    children: [
      ...appRoutes,
    ],
  },
];
