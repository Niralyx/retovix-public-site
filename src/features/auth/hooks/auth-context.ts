import { createContext, useContext } from 'react';
import type { AuthUser } from '../types/auth.types';

export interface Auth {
  status: 'loading' | 'signedIn' | 'signedOut';
  user: AuthUser | null;
  signOut: () => Promise<void>;
}

export const AuthContext = createContext<Auth | null>(null);

export function useAuth() {
  const auth = useContext(AuthContext);
  if (!auth) throw new Error('useAuth needs AuthProvider');
  return auth;
}
