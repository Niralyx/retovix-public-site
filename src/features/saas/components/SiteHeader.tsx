import { Menu, Phone, X } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AppLogo } from '@/components/layout/logo';
import { Button } from '@/components/ui/button';
import { ROUTES } from '@/config/routes';
import { useAuth } from '@/features/auth';
import { AccountMenu } from '@/features/organization/components/AccountMenu';
import { cn } from '@/lib/cn';

const NAV_LINKS = [
  { label: 'Retail', to: '/#retail' },
  { label: 'Restaurants', to: '/#restaurants' },
  { label: 'Features', to: '/#features' },
  { label: 'Pricing', to: ROUTES.pricing },
  { label: 'Solutions', to: '/#solutions' },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { status } = useAuth();
  const signedIn = status === 'signedIn';

  return (
    <header className="sticky top-0 z-(--z-sticky) border-b border-line bg-surface/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link to={ROUTES.home} className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
          <AppLogo />
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted">
            <Phone aria-hidden className="size-3.5 text-foreground" />
            Toll free - 1800 102 9944
          </span>
          {NAV_LINKS.map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                key={item.label}
                to={item.to}
                className={cn(
                  'text-sm font-medium transition-colors',
                  active ? 'text-primary' : 'text-foreground/80 hover:text-primary',
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-3 lg:ml-0">
          {status === 'loading' ? (
            // Keeps the place, so the links do not flash for signed-in people.
            <span aria-hidden className="size-9 rounded-full bg-subtle" />
          ) : signedIn ? (
            <AccountMenu />
          ) : (
            <div className="hidden items-center gap-3 md:flex">
              <Link to={ROUTES.login} className="text-sm font-medium text-foreground transition-colors hover:text-primary">
                Sign in
              </Link>
              <Link to={ROUTES.signup}>
                <Button size="sm">Sign Up Now</Button>
              </Link>
            </div>
          )}
        </div>

        <Button
          type="button"
          variant="ghost"
          size="sm"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden"
        >
          {open ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
        </Button>
      </div>

      {open && (
        <div className="border-t border-line bg-surface px-4 py-4 lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-medium text-foreground hover:bg-subtle"
              >
                {item.label}
              </Link>
            ))}
            {!signedIn && status !== 'loading' && (
              <div className="mt-2 flex flex-col gap-2 border-t border-line pt-3">
                <Link
                  to={ROUTES.login}
                  onClick={() => setOpen(false)}
                  className="inline-flex h-control items-center justify-center rounded-md border border-control-line bg-surface px-4 text-sm font-medium text-foreground"
                >
                  Sign in
                </Link>
                <Link to={ROUTES.signup} onClick={() => setOpen(false)}>
                  <Button fullWidth>Sign Up Now</Button>
                </Link>
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
