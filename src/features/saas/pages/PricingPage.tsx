import { PricingSection } from '../components/PricingSection';
import { SiteFooter } from '../components/SiteFooter';
import { SiteHeader } from '../components/SiteHeader';

export function PricingPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-page text-foreground">
      <SiteHeader />
      <main className="flex-1">
        <PricingSection />
      </main>
      <SiteFooter />
    </div>
  );
}
