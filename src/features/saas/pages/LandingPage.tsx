import { ArrowRight, BarChart3, Boxes, Check, Layers, ShieldCheck, Store, UtensilsCrossed } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ROUTES } from '@/config/routes';
import { PricingSection } from '../components/PricingSection';
import { SiteFooter } from '../components/SiteFooter';
import { SiteHeader } from '../components/SiteHeader';

const HIGHLIGHTS = [
  { icon: Store, title: 'Multi-branch billing', desc: 'Fast barcode checkout, weighed items, split payments, and offline-ready registers across every counter.' },
  { icon: Boxes, title: 'Real-time stock ledger', desc: 'Branch-level moving-average valuation, inter-branch transfers, low-stock alerts, and expiry control.' },
  { icon: BarChart3, title: 'Owner console & GST reports', desc: 'Consolidated all-branch revenue, P&L, tax summaries, and register variance from anywhere.' },
  { icon: ShieldCheck, title: 'Isolated tenant database', desc: 'Every organization gets a dedicated private database provisioned automatically at signup.' },
];

export function LandingPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-page text-foreground">
      <SiteHeader />

      <main className="flex-1">
        <section className="border-b border-line bg-surface">
          <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-2">
            <div>
              <Badge variant="primary" size="md">15-day free trial &middot; No card required</Badge>
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
                One POS built for every retail shop and branch.
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
                Bill customers in seconds, track branch inventory in real time, manage suppliers and GST invoices, and monitor every store from one owner dashboard.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link to={`${ROUTES.signup}?plan=professional&billing=yearly`}>
                  <Button size="lg" rightIcon={ArrowRight}>Start Free Trial</Button>
                </Link>
                <Link to={ROUTES.pricing}>
                  <Button size="lg" variant="outline">View Pricing</Button>
                </Link>
              </div>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <Check aria-hidden className="size-3.5 text-primary" /> Dedicated tenant DB per shop
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check aria-hidden className="size-3.5 text-primary" /> GST &amp; E-way bill ready
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check aria-hidden className="size-3.5 text-primary" /> Setup in under 60 seconds
                </span>
              </div>
            </div>

            <div className="rounded-md border border-line bg-page p-5 sm:p-6">
              <div className="flex items-center justify-between border-b border-line pb-3">
                <span className="text-sm font-semibold text-foreground">How Retovix onboarding works</span>
                <Badge variant="neutral">4 steps</Badge>
              </div>
              <ol className="mt-4 space-y-3 text-sm">
                {[
                  ['1. Pick a plan & sign up', 'Choose Free or start a 15-day Standard, Professional, or Premium trial.'],
                  ['2. Verify your email', 'Confirm your account with a 6-digit OTP verification code.'],
                  ['3. Set up business profile', 'Choose Retail or Restaurant, state, currency, GSTIN, and fiscal year.'],
                  ['4. Open your tenant dashboard', 'Your private database is provisioned with a dedicated workspace URL.'],
                ].map(([title, copy]) => (
                  <li key={title} className="rounded-md border border-line bg-surface p-3.5">
                    <p className="font-semibold text-foreground">{title}</p>
                    <p className="mt-0.5 text-xs text-muted">{copy}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section id="features" className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HIGHLIGHTS.map((item) => (
              <div key={item.title} className="rounded-md border border-line bg-surface p-5">
                <item.icon aria-hidden className="size-5 text-primary" />
                <h2 className="mt-3 text-base font-semibold text-foreground">{item.title}</h2>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="retail" className="border-y border-line bg-surface">
          <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-6 px-4 py-12 sm:px-6 md:grid-cols-2">
            <div className="rounded-md border border-line bg-page p-6">
              <div className="flex items-center gap-2">
                <Layers aria-hidden className="size-5 text-primary" />
                <h2 className="text-lg font-semibold text-foreground">Retail stores</h2>
              </div>
              <p className="mt-2 text-sm text-muted">
                Grocery, supermarkets, bakeries, clothing, electronics, and hardware stores get barcode billing, batches, size/color variants, and serial tracking.
              </p>
            </div>
            <div id="restaurants" className="rounded-md border border-line bg-page p-6">
              <div className="flex items-center gap-2">
                <UtensilsCrossed aria-hidden className="size-5 text-primary" />
                <h2 className="text-lg font-semibold text-foreground">Restaurants &amp; cafes</h2>
              </div>
              <p className="mt-2 text-sm text-muted">
                Fast counter billing, combos, cash register shifts, and expandable kitchen/table workflows designed to grow across locations.
              </p>
            </div>
          </div>
        </section>

        <div id="solutions">
          <PricingSection />
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
