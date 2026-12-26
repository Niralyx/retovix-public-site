import { Link } from 'react-router-dom';
import { AppLogo } from '@/components/layout/logo';
import { APP_LINKS } from '@/config/app-links';
import { ROUTES } from '@/config/routes';

const link = 'rounded-md hover:text-on-ink hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-ink';

export function SiteFooter() {
  return (
    <footer className="bg-ink text-on-ink">
      <div className="mx-auto flex w-full max-w-7xl flex-col justify-between gap-8 px-4 py-10 sm:px-6 md:flex-row md:items-center">
        <div>
          <AppLogo inverted />
          <p className="mt-3 max-w-sm text-sm text-on-ink/75">
            Billing, stock and reports for shops, bakeries and cafes.
          </p>
        </div>
        <div className="flex flex-wrap gap-6 text-sm text-on-ink/80">
          <Link to={ROUTES.pricing} className={link}>Pricing</Link>
          <a href={APP_LINKS.signup} className={link}>Free trial</a>
          <a href={APP_LINKS.organizations} className={link}>Organizations</a>
          <a href={APP_LINKS.login} className={link}>Sign in</a>
          <Link to={ROUTES.contact} className={link}>Contact</Link>
        </div>
      </div>
      <div className="border-t border-on-ink/15">
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-4 text-xs text-on-ink/75 sm:px-6">
          <span>&copy; {new Date().getFullYear()} Retovix POS. All rights reserved.</span>
          <span className="flex gap-4"><Link to={ROUTES.terms} className={link}>Terms of Service</Link><Link to={ROUTES.privacy} className={link}>Privacy Policy</Link></span>
        </div>
      </div>
    </footer>
  );
}
