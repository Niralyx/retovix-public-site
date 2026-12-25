import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AppLogo } from '@/components/layout/logo';
import { Button, ButtonLink } from '@/components/ui/button';
import { APP_LINKS } from '@/config/app-links';
import { ROUTES } from '@/config/routes';
import { AccountMenu, useAuth } from '@/features/auth';
import { cn } from '@/lib/cn';

const NAV_LINKS = [
  { label: 'Retail', to: '/#retail' },
  { label: 'Bakeries and cafes', to: '/#restaurants' },
  { label: 'Features', to: '/#features' },
  { label: 'Pricing', to: ROUTES.pricing },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { status } = useAuth();
  const signedIn = status === 'signedIn';

  return (
    <header className="sticky top-0 z-(--z-sticky) border-b border-line bg-surface">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link to={ROUTES.home} className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
          <AppLogo />
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                key={item.label}
                to={item.to}
                className={cn(
                  'rounded-md font-medium underline-offset-8 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus',
                  active && 'underline decoration-primary decoration-2',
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
              <a href={APP_LINKS.login} className="rounded-md px-2 font-medium underline-offset-8 hover:underline focus-visible:outline-2 focus-visible:outline-focus">
                Sign in
              </a>
              <ButtonLink to={APP_LINKS.signup}>Sign Up Now</ButtonLink>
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
                className="rounded-md px-3 py-2.5 font-medium hover:bg-subtle focus-visible:outline-2 focus-visible:outline-focus"
              >
                {item.label}
              </Link>
            ))}
            {!signedIn && status !== 'loading' && (
              <div className="mt-2 flex flex-col gap-2 border-t border-line pt-3">
                <ButtonLink look="outline" to={APP_LINKS.login} onClick={() => setOpen(false)}>Sign in</ButtonLink>
                <ButtonLink to={APP_LINKS.signup} onClick={() => setOpen(false)}>Sign Up Now</ButtonLink>
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
