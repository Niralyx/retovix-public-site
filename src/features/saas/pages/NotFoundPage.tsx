import { ButtonLink } from '@/components/ui/button';
import { ROUTES } from '@/config/routes';
import { SiteFooter } from '../components/SiteFooter';
import { SiteHeader } from '../components/SiteHeader';

/** For addresses that do not exist. */
export function NotFoundPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-page text-foreground">
      <title>Page not found · Retovix POS</title>
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col items-start justify-center px-4 py-20 sm:px-6">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">This page does not exist</h1>
        <p className="mt-3 text-muted">The address may be wrong, or the page was moved.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink to={ROUTES.home}>Go to the start page</ButtonLink>
          <ButtonLink look="outline" to={ROUTES.pricing}>See Pricing</ButtonLink>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
