import { PricingSection } from '../components/PricingSection';
import { SiteFooter } from '../components/SiteFooter';
import { SiteHeader } from '../components/SiteHeader';

export function PricingPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-surface text-foreground">
      <title>Plans and pricing · Retovix POS</title>
      <SiteHeader />
      <main className="flex-1"><PricingSection page /></main>
      <SiteFooter />
    </div>
  );
}
