import type { BillingCycle, PlanCode } from '@/features/saas/data/plans';
import { env } from './env';

/** Pages of the app (project `web`, src/config/routes.ts), on its own domain. Use plain links, not the router. */
export const APP_LINKS = {
  signup: `${env.appUrl}/organization/signup`,
  login: `${env.appUrl}/organization/login`,
  organizations: `${env.appUrl}/organizations`,
  newOrganization: `${env.appUrl}/organization/setup`,
};

/** Signed-in people come out at a new business with this plan. */
export const signupLink = (plan: PlanCode, billing: BillingCycle) => `${APP_LINKS.signup}?plan=${plan}&billing=${billing}`;
