import { Building2, LogOut, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { DropdownMenu } from '@/components/ui/dropdown-menu';
import { toast } from '@/components/ui/toast';
import { ROUTES } from '@/config/routes';
import { useAuth } from '@/features/auth';
import { initialsOf } from '../utils/format';

/** Profile icon of the signed-in person. Shows nothing for others. */
export function AccountMenu() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  if (!user) return null;

  const leave = async () => {
    // First to an open page, or the guard would ask to sign in again.
    await navigate(ROUTES.home);
    try {
      await signOut();
    } catch {
      toast.error('Signed out here, but the server did not answer. Sign in and out again to be sure.');
    }
  };

  return (
    <DropdownMenu
      placement="bottom-end"
      header={
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-foreground">{user.name}</p>
          <p className="truncate text-xs text-muted">{user.email}</p>
        </div>
      }
      items={[
        { label: 'My organizations', icon: Building2, href: ROUTES.organizations, onSelect: () => void navigate(ROUTES.organizations) },
        { label: 'New organization', icon: Plus, href: ROUTES.setupBusiness, onSelect: () => void navigate(ROUTES.setupBusiness) },
        { kind: 'separator' },
        { label: 'Sign out', icon: LogOut, onSelect: () => void leave() },
      ]}
      trigger={(props) => (
        <button
          type="button"
          {...props}
          aria-label={`Account of ${user.name}`}
          className="flex size-9 shrink-0 items-center justify-center rounded-full bg-foreground text-xs font-bold text-surface transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
        >
          {initialsOf(user.name)}
        </button>
      )}
    />
  );
}
