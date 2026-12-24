import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { AppLogo } from '@/components/layout/logo';
import { ROUTES } from '@/config/routes';
import { AccountMenu } from './AccountMenu';

/** Header and page area of the signed-in pages. */
export function OrganizationPageFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex min-h-dvh flex-col bg-page text-foreground">
      <img
        src="/images/auth-street-bg.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none fixed bottom-0 left-1/2 z-0 max-h-[28vh] w-full min-w-[960px] -translate-x-1/2 select-none object-cover object-bottom opacity-90 md:left-0 md:translate-x-0"
      />
      <header className="relative z-10 border-b border-line bg-surface">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link to={ROUTES.home}>
            <AppLogo />
          </Link>
          <AccountMenu />
        </div>
      </header>
      <main className="relative z-10 mx-auto w-full max-w-4xl flex-1 px-4 py-6 sm:px-6 sm:py-8">{children}</main>
    </div>
  );
}
