export const ROUTES = {
  home: '/',
  pricing: '/pricing',
  signup: '/organization/signup',
  verifyEmail: '/organization/verify-email',
  login: '/organization/login',
  forgotPassword: '/organization/forgot-password',
  resetPassword: '/organization/reset-password',
  setupBusiness: '/organization/setup',
  billing: '/organization/billing/:organizationId',
  organizations: '/organizations',
} as const;
