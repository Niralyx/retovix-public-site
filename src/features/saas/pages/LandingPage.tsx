import { ArrowRight, Check, Layers, Play, ShieldCheck, Sparkles, Store, UtensilsCrossed, X } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { env } from '@/config/env';
import { ROUTES } from '@/config/routes';
import { AnimatedStat } from '../components/AnimatedStat';
import { InteractiveWorkflowShowcase } from '../components/InteractiveWorkflowShowcase';
import { PricingSection } from '../components/PricingSection';
import { ScrollReveal } from '../components/ScrollReveal';
import { SiteFooter } from '../components/SiteFooter';
import { SiteHeader } from '../components/SiteHeader';

const TRUSTED_BRANDS = [
  'Siva Bakery',
  'Madurai Fresh',
  'Kovai Organics',
  'Deccan Mart',
  'Nila Apparel',
  'SpiceRoute Cafe',
  'Urban Electronics',
  'Aarav Hardware',
];

const JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Pick a plan & sign up',
    desc: 'Start on Free or try Standard, Professional, or Premium free for 15 days — no credit card required.',
  },
  {
    step: '02',
    title: 'Verify email OTP',
    desc: 'Confirm your identity with a quick 6-digit verification code sent straight to your inbox.',
  },
  {
    step: '03',
    title: 'Set up business profile',
    desc: 'Choose Retail or Restaurant vertical, currency, GSTIN, state, fiscal year, and inventory start date.',
  },
  {
    step: '04',
    title: 'Open tenant dashboard',
    desc: 'Receive your dedicated isolated database, unique organization ID, and instant POS dashboard URL.',
  },
];

export function LandingPage() {
  const [demoOpen, setDemoOpen] = useState(false);

  return (
    <div className="flex min-h-dvh flex-col bg-page text-foreground">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero section inspired by modern dark-backdrop retail POS storytelling */}
        <section className="mx-auto w-full max-w-[1400px] px-3 pt-3 sm:px-6 sm:pt-4">
          <div className="relative overflow-hidden rounded-2xl border border-line bg-foreground text-surface">
            <img
              src="/images/hero-pos-scene.jpg"
              alt="Store owner handing over an order at a modern Retovix POS counter"
              className="animate-kenburns pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-55"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-foreground/65 via-foreground/55 to-foreground/90"
            />

            <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-4 pt-20 pb-12 text-center sm:px-8 sm:pt-28 sm:pb-14">
              <div className="inline-flex items-center gap-2 rounded-full border border-surface/20 bg-surface/10 px-4 py-1.5 text-sm font-medium text-surface">
                <Sparkles aria-hidden className="size-4 text-primary" />
                <span>Multi-Tenant Cloud POS for Growing Businesses</span>
              </div>

              <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-surface sm:text-5xl lg:text-[56px] lg:leading-[1.08]">
                Does your POS give you more time with your customers?
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-surface/90 sm:text-lg">
                Your POS should do more than process transactions. Retovix POS handles billing, stock, branch transfers, and GST reports — so you spend less time managing details and more time growing your store.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Link to={`${ROUTES.signup}?plan=professional&billing=yearly`}>
                  <Button size="lg" rightIcon={ArrowRight} className="px-7 font-semibold uppercase tracking-wide">
                    Access Retovix POS
                  </Button>
                </Link>
                <Button
                  type="button"
                  size="lg"
                  variant="outline"
                  leftIcon={Play}
                  onClick={() => setDemoOpen(true)}
                  className="border-surface/40 bg-foreground/40 text-surface hover:bg-surface/15"
                >
                  Watch Demo Flow
                </Button>
              </div>
            </div>

            <div className="relative z-10 border-t border-surface/15 bg-foreground/50 py-5">
              <p className="px-4 text-center text-xs font-medium tracking-wide text-surface/75">
                Trusted by fast-growing retail &amp; hospitality brands
              </p>
              <div className="mt-4 overflow-hidden">
                <div className="animate-marquee items-center gap-10 px-4">
                  {[...TRUSTED_BRANDS, ...TRUSTED_BRANDS].map((brand, idx) => (
                    <span
                      key={`${brand}-${idx}`}
                      className="inline-flex shrink-0 items-center gap-2 text-sm font-bold tracking-tight text-surface/70 transition-colors hover:text-surface sm:text-base"
                    >
                      <span className="size-1.5 rounded-full bg-primary" />
                      {brand}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Scroll-animated proof metrics */}
        <section className="mx-auto w-full max-w-7xl px-4 pt-10 sm:px-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <ScrollReveal delayMs={0}>
              <AnimatedStat target={300} suffix=" ms" label="Barcode lookup" detail="Instant cart add even on large branch catalogs." />
            </ScrollReveal>
            <ScrollReveal delayMs={80}>
              <AnimatedStat target={60} suffix=" sec" label="Workspace provisioning" detail="Isolated tenant DB and branch template ready fast." />
            </ScrollReveal>
            <ScrollReveal delayMs={160}>
              <AnimatedStat target={15} suffix=" days" label="Full-access free trial" detail="Test multi-branch stock, GST & SMTP risk-free." />
            </ScrollReveal>
            <ScrollReveal delayMs={240}>
              <AnimatedStat target={100} suffix="%" label="Tenant isolation" detail="Dedicated database per organization with meta lock." />
            </ScrollReveal>
          </div>
        </section>

        {/* Interactive workflow preview tabs */}
        <ScrollReveal>
          <InteractiveWorkflowShowcase />
        </ScrollReveal>

        {/* Vertical showcases: Retail & Restaurants */}
        <section id="retail" className="border-y border-line bg-surface">
          <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-6 px-4 py-14 sm:px-6 md:grid-cols-2">
            <ScrollReveal direction="left">
              <article className="group flex h-full flex-col justify-between overflow-hidden rounded-md border border-line bg-page">
                <div className="aspect-[16/9] overflow-hidden border-b border-line bg-foreground">
                  <img
                    src="/images/retail-showroom.jpg"
                    alt="Modern retail checkout counter with Retovix POS terminal and barcode scanner"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="p-6 sm:p-7">
                  <div className="flex items-center gap-2.5">
                    <div className="flex size-9 items-center justify-center rounded-md bg-primary-subtle text-primary">
                      <Store aria-hidden className="size-5" />
                    </div>
                    <h2 className="text-xl font-bold text-foreground">Built for Retail &amp; Chains</h2>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    Grocery marts, supermarkets, bakeries, clothing boutiques, electronics, and hardware stores get barcode billing, batches, size/color variants, weighed loose goods, and IMEI tracking.
                  </p>
                  <ul className="mt-4 space-y-2 text-xs font-medium text-foreground">
                    <li className="flex items-center gap-2"><Check aria-hidden className="size-3.5 text-primary" /> Multi-branch stock transfers with transit verification</li>
                    <li className="flex items-center gap-2"><Check aria-hidden className="size-3.5 text-primary" /> HSN codes, CGST/SGST/IGST &amp; E-way bill readiness</li>
                    <li className="flex items-center gap-2"><Check aria-hidden className="size-3.5 text-primary" /> Same core platform configured per branch vertical</li>
                  </ul>
                </div>
                <div className="border-t border-line bg-surface px-6 py-3.5">
                  <Link to={`${ROUTES.signup}?plan=professional&billing=yearly`} className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline">
                    Start retail trial <ArrowRight aria-hidden className="size-3.5" />
                  </Link>
                </div>
              </article>
            </ScrollReveal>

            <ScrollReveal direction="right" delayMs={100}>
              <article id="restaurants" className="group flex h-full flex-col justify-between overflow-hidden rounded-md border border-line bg-page">
                <div className="aspect-[16/9] overflow-hidden border-b border-line bg-foreground">
                  <img
                    src="/images/restaurant-counter.jpg"
                    alt="Bakery and espresso counter running Retovix POS tablet billing"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="p-6 sm:p-7">
                  <div className="flex items-center gap-2.5">
                    <div className="flex size-9 items-center justify-center rounded-md bg-primary-subtle text-primary">
                      <UtensilsCrossed aria-hidden className="size-5" />
                    </div>
                    <h2 className="text-xl font-bold text-foreground">Restaurants, Bakeries &amp; Cafes</h2>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    Fast counter ordering, combo meals, pre-order deposits, blind shift closing, and clean daily register reconciliation across every outlet.
                  </p>
                  <ul className="mt-4 space-y-2 text-xs font-medium text-foreground">
                    <li className="flex items-center gap-2"><Check aria-hidden className="size-3.5 text-primary" /> Split payments across cash, UPI, and card</li>
                    <li className="flex items-center gap-2"><Check aria-hidden className="size-3.5 text-primary" /> Park and resume customer carts at busy counters</li>
                    <li className="flex items-center gap-2"><Check aria-hidden className="size-3.5 text-primary" /> Consolidated outlet performance for owners</li>
                  </ul>
                </div>
                <div className="border-t border-line bg-surface px-6 py-3.5">
                  <Link to={`${ROUTES.signup}?plan=standard&billing=yearly`} className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline">
                    Start cafe &amp; QSR trial <ArrowRight aria-hidden className="size-3.5" />
                  </Link>
                </div>
              </article>
            </ScrollReveal>
          </div>
        </section>

        {/* 4-Step onboarding flow strip */}
        <section id="features" className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6">
          <ScrollReveal>
            <div className="mx-auto max-w-2xl text-center">
              <Badge variant="neutral" size="md">From pricing to live billing</Badge>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                Go live in four guided steps
              </h2>
            </div>
          </ScrollReveal>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {JOURNEY_STEPS.map((item, idx) => (
              <ScrollReveal key={item.step} delayMs={idx * 90}>
                <div className="flex h-full flex-col justify-between rounded-md border border-line bg-surface p-5">
                  <div>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-primary">
                      <Layers aria-hidden className="size-3.5" /> STEP {item.step}
                    </span>
                    <h3 className="mt-2.5 text-base font-bold text-foreground">{item.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">{item.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* Full Pricing Section */}
        <div id="solutions" className="border-t border-line bg-surface">
          <ScrollReveal>
            <PricingSection />
          </ScrollReveal>
        </div>
      </main>

      <SiteFooter />

      {/* Interactive Workflow Demo Modal */}
      {demoOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Retovix POS Interactive Tour"
          className="fixed inset-0 z-(--z-modal) flex items-center justify-center bg-backdrop p-4"
        >
          <div className="w-full max-w-2xl rounded-md border border-line bg-surface p-6">
            <div className="flex items-start justify-between gap-4 border-b border-line pb-4">
              <div>
                <h2 className="text-lg font-bold text-foreground">Retovix POS Live Workflow Tour</h2>
                <p className="mt-0.5 text-xs text-muted">Walk through the full SaaS customer journey or open an existing shop login.</p>
              </div>
              <Button type="button" variant="ghost" size="sm" aria-label="Close modal" onClick={() => setDemoOpen(false)}>
                <X aria-hidden className="size-4" />
              </Button>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-md border border-line bg-page p-4">
                <ShieldCheck aria-hidden className="size-5 text-primary" />
                <p className="mt-2 text-sm font-semibold text-foreground">1. Launch a new trial shop</p>
                <p className="mt-1 text-xs text-muted">
                  Choose a plan, verify your email OTP, fill out your Business Profile, and receive your organization dashboard URL.
                </p>
                <div className="mt-4">
                  <Link to={`${ROUTES.signup}?plan=professional&billing=yearly`} onClick={() => setDemoOpen(false)}>
                    <Button size="sm" rightIcon={ArrowRight}>Try onboarding flow</Button>
                  </Link>
                </div>
              </div>

              <div className="rounded-md border border-line bg-page p-4">
                <Store aria-hidden className="size-5 text-foreground" />
                <p className="mt-2 text-sm font-semibold text-foreground">2. Open POS App directly</p>
                <p className="mt-1 text-xs text-muted">
                  Already have a workspace? Sign in straight to the Retovix POS web application.
                </p>
                <div className="mt-4">
                  <a href={`${env.appUrl}/login`}>
                    <Button size="sm" variant="outline" rightIcon={ArrowRight}>Go to Sign in</Button>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
