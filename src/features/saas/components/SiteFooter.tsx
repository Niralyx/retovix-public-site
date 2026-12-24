import { Link } from 'react-router-dom';
import { AppLogo } from '@/components/layout/logo';
import { env } from '@/config/env';
import { ROUTES } from '@/config/routes';

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-foreground text-surface">
      <div className="mx-auto flex w-full max-w-7xl flex-col justify-between gap-8 px-4 py-10 sm:px-6 md:flex-row md:items-center">
        <div>
          <AppLogo inverted />
          <p className="mt-3 max-w-sm text-xs leading-relaxed text-surface/70">
            Multi-branch cloud POS built for retail, grocery, bakery, electronics, fashion, and hospitality businesses.
          </p>
        </div>
        <div className="flex flex-wrap gap-6 text-sm text-surface/80">
          <Link to={ROUTES.pricing} className="hover:text-surface">Pricing</Link>
          <Link to={ROUTES.signup} className="hover:text-surface">Free trial</Link>
          <Link to={ROUTES.organizations} className="hover:text-surface">Organizations</Link>
          <a href={`${env.appUrl}/login`} className="hover:text-surface">Sign in</a>
        </div>
      </div>
      <div className="border-t border-surface/15">
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-4 text-xs text-surface/60 sm:px-6">
          <span>&copy; {new Date().getFullYear()} Retovix POS. All rights reserved.</span>
          <span>Data region: India (IN)</span>
        </div>
      </div>
    </footer>
  );
}
