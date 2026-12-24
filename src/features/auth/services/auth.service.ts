import { api, type ApiAnswer } from '@/services/api';
import { session } from '@/services/session';
import type { AuthUser } from '../types/auth.types';

export const authService = {
  /** Who is signed in to the app, or null. The app and this site share the cookie of the API. */
  async current(): Promise<AuthUser | null> {
    if (!session.getToken() && !(await api.refresh())) return null;
    const { name, email } = (await api.get<ApiAnswer<AuthUser>>('/organization/account')).data;
    return { name, email };
  },

  async signOut(): Promise<void> {
    await api.post('/organization/auth/logout', undefined, { skipAuth: true });
  },
};
