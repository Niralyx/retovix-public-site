import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { session } from '@/services/session';
import { AuthContext, type Auth } from '../hooks/auth-context';
import { authService } from '../services/auth.service';

type State = Pick<Auth, 'status' | 'user'>;
const signedOut: State = { status: 'signedOut', user: null };
/** Switching tabs quickly must not ask the server each time. */
const CHECK_AFTER = 5_000;

/** Only for the profile icon. Signing in happens in the app. */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>({ status: 'loading', user: null });

  useEffect(() => {
    let checkedAt = 0;
    const check = () => {
      if (document.visibilityState !== 'visible' || Date.now() - checkedAt < CHECK_AFTER) return;
      checkedAt = Date.now();
      authService.current().then(
        (user) => setState(user ? { status: 'signedIn', user } : signedOut),
        // An unreachable server must not hide the sign-in links, nor sign anyone out.
        () => setState((before) => (before.status === 'loading' ? signedOut : before)),
      );
    };
    check();
    // Coming back from the app, where the person may have signed in or out.
    document.addEventListener('visibilitychange', check);
    const stopListening = session.onEnd(() => setState(signedOut));
    return () => {
      document.removeEventListener('visibilitychange', check);
      stopListening();
    };
  }, []);

  const auth = useMemo<Auth>(
    () => ({
      ...state,
      signOut: async () => {
        try {
          await authService.signOut();
        } finally {
          session.end();
        }
      },
    }),
    [state],
  );
  return <AuthContext value={auth}>{children}</AuthContext>;
}
